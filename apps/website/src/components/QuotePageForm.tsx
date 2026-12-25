"use client";

import { siteConfig } from "@/lib/site";
import {
  FormEvent,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cityServiceProfiles } from "@/content/cityServiceConfig";
import { trackEvent, trackQuoteConversion } from "@/lib/analytics";
import { integrations } from "@/lib/integrations";
import { useHydrated } from "@/lib/useHydrated";
import { submitQuote } from "@/domain/quote";
import { attributionStorageKey } from "@/lib/marketingAttribution";
import { QuoteItemDetails, QuoteOptionCard } from "@/components/quote/QuoteOptionCard";
import { QuoteContactFields } from "@/components/quote/QuoteContactFields";
import type { QuoteCity } from "@/components/quote/QuoteLocationField";
import { serviceOptions } from "@/components/quote/quoteOptions";
import {
  buildQuoteSubmission,
  validateQuoteItems,
  type QuoteEntry,
} from "@/components/quote/quoteRequest";

const lastQuoteStorageKey = "softnest_last_quote_submission";
function growNotes(textarea: HTMLTextAreaElement) {
  textarea.style.height = "auto";
  const maxHeight = 360;
  textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  textarea.style.overflowY = textarea.scrollHeight > maxHeight ? "auto" : "hidden";
}

export default function QuotePageForm({ cities }: { cities: QuoteCity[] }) {
  return <Suspense fallback={<QuoteForm cities={cities} />}>
    <QuoteFormWithContext cities={cities} />
  </Suspense>;
}

function QuoteFormWithContext({ cities }: { cities: QuoteCity[] }) {
  const params = useSearchParams();
  const requestedService = params.get("service") ?? "";
  const service = Object.hasOwn(cityServiceProfiles, requestedService) ? requestedService : "";
  return <QuoteForm key={service} cities={cities} initialService={service} />;
}

function QuoteForm({ cities, initialService = "" }: { cities: QuoteCity[]; initialService?: string }) {
  const initialProfile = cityServiceProfiles[initialService];
  const initialCategory = serviceOptions.find((option) => option.id === initialProfile?.category)?.id;
  const isInteractive = useHydrated();
  const router = useRouter();
  const [customerType, setCustomerType] = useState<"Individual" | "Business">("Individual");
  const [selected, setSelected] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [quoteItems, setQuoteItems] = useState<Record<string, QuoteEntry[]>>(() => initialCategory ? {
    [initialCategory]: [{ id: "quote-entry-1", answers: { ...initialProfile?.answers }, exactQuantities: {} }],
  } : {});
  const [businessAmounts, setBusinessAmounts] = useState<Record<string, string>>({});
  const nextEntryNumber = useRef(initialCategory ? 2 : 1);
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setErrorState] = useState({ message: "", place: "form" as "form" | "items" });
  const setError = useCallback((message: string, place: "form" | "items" = "form") => setErrorState({ message, place }), []);
  const itemsRef = useRef<HTMLFieldSetElement>(null);
  const openedAt = useRef(0);
  const submissionInFlight = useRef(false);
  const quoteStarted = useRef(false);
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const selectedOptions = useMemo(
    () => serviceOptions.filter((option) => selectedSet.has(option.id)),
    [selectedSet],
  );
  const createEntry = useCallback((): QuoteEntry => ({
    id: `quote-entry-${nextEntryNumber.current++}`,
    answers: {},
    exactQuantities: {},
  }), []);

  // Answers stay in memory, so an item tapped off by accident comes back filled in.
  const toggleOption = useCallback((id: string) => {
    setError("");
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setQuoteItems((current) => current[id]?.length ? current : { ...current, [id]: [createEntry()] });
  }, [createEntry, setError]);

  const askForItem = useCallback(() => {
    setError("Please pick at least one thing to clean.", "items");
    itemsRef.current?.scrollIntoView({ block: "start" });
    itemsRef.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
  }, [setError]);

  const addEntry = useCallback((id: string) => {
    setQuoteItems((current) => ({
      ...current,
      [id]: [...(current[id] ?? []), createEntry()],
    }));
  }, [createEntry]);

  const removeEntry = useCallback((id: string, entryId: string) => {
    setQuoteItems((current) => ({
      ...current,
      [id]: (current[id] ?? []).filter((entry) => entry.id !== entryId),
    }));
  }, []);

  const updateEntryAnswer = useCallback((id: string, entryId: string, name: string, value: string) => {
    setQuoteItems((current) => ({
      ...current,
      [id]: (current[id] ?? []).map((entry) => entry.id === entryId
        ? { ...entry, answers: { ...entry.answers, [name]: value } }
        : entry),
    }));
  }, []);

  const updateEntryExactQuantity = useCallback((id: string, entryId: string, name: string, value: string) => {
    setQuoteItems((current) => ({
      ...current,
      [id]: (current[id] ?? []).map((entry) => entry.id === entryId
        ? { ...entry, exactQuantities: { ...entry.exactQuantities, [name]: value } }
        : entry),
    }));
  }, []);

  const updateBusinessAmount = useCallback((id: string, value: string) => {
    setBusinessAmounts((current) => ({ ...current, [id]: value }));
  }, []);

  const changeCustomerType = useCallback((nextType: "Individual" | "Business") => {
    setCustomerType(nextType);
    setSelected([]);
    setQuoteItems({});
    setBusinessAmounts({});
    setError("");
  }, [setError]);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionInFlight.current) return;
    if (!selected.length) {
      askForItem();
      return;
    }

    const formData = new FormData(event.currentTarget);
    const formElement = event.currentTarget;
    const website = String(formData.get("website") ?? "");
    if (website) return;
    // Bots submit instantly. Hold a very early request for a moment instead of losing a real one.
    const early = 800 - (Date.now() - openedAt.current);
    if (early > 0) {
      window.setTimeout(() => formElement.requestSubmit(), early);
      return;
    }

    try {
      const lastSubmission = Number(window.sessionStorage.getItem(lastQuoteStorageKey) ?? "0");
      if (lastSubmission && Date.now() - lastSubmission < 30_000) {
        setError("Your request was already sent. Please wait a moment before submitting again.");
        return;
      }
    } catch {
      // Storage restrictions should never prevent a legitimate quote request.
    }

    const name = String(formData.get("name") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    const localPhoneDigits =
      phoneDigits.length === 11 && phoneDigits.startsWith("1")
        ? phoneDigits.slice(1)
        : phoneDigits;
    if (name.length < 2 || name.length > 80) {
      setError("Please enter your first name.");
      return;
    }
    if (localPhoneDigits.length !== 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    const serviceLocation = String(formData.get("service_location") ?? "").trim();
    if (serviceLocation.length < 2 || serviceLocation.length > 120) {
      setError(customerType === "Individual" ? "Please enter your city." : "Please enter your city or postal code.");
      return;
    }
    formData.set("service_location", serviceLocation);
    const sourceCity = cities.find((city) => city.slug === formData.get("source_city"))?.slug;
    if (!sourceCity) formData.delete("source_city");
    if (customerType === "Business") {
      const organization = String(formData.get("organization") ?? "").trim();
      const email = String(formData.get("email") ?? "").trim();
      const emailInput = event.currentTarget.elements.namedItem("email");
      if (organization.length < 2 || organization.length > 100) {
        setError("Please enter your organization name.");
        return;
      }
      if (!email || !(emailInput instanceof HTMLInputElement) || !emailInput.checkValidity()) {
        setError("Please enter a valid work email address.");
        return;
      }
      formData.set("organization", organization);
      formData.set("email", email);
      formData.set("service_location", serviceLocation);
    }
    if (notes.length > 1500) {
      setError("Please keep the additional details under 1,500 characters.");
      return;
    }
    const itemError = validateQuoteItems(selectedOptions, customerType, {
      items: quoteItems,
      businessAmounts,
    });
    if (itemError) {
      setError(itemError.message, "items");
      window.setTimeout(() => {
        const selector = itemError.kind === "amount"
          ? `#quote-item-details-${itemError.itemId} .quote-page-question--amount input`
          : itemError.entryId && itemError.name
            ? `[data-quote-entry="${itemError.entryId}"] ${itemError.kind === "exact"
              ? `[data-quote-exact="${itemError.name}"]`
              : `[data-quote-question="${itemError.name}"]`}`
            : "";
        if (selector) formElement.querySelector<HTMLElement>(selector)?.focus();
      }, 0);
      return;
    }
    if (customerType === "Business" && !String(formData.get("service_frequency") ?? "")) {
      setError("Please select a service frequency.");
      formElement.querySelector<HTMLElement>('[data-quote-select-name="service_frequency"]')?.focus();
      return;
    }

    let attribution: unknown;
    try {
      const stored = window.sessionStorage.getItem(attributionStorageKey);
      attribution = stored ? JSON.parse(stored) : undefined;
    } catch {
      // Attribution is optional and must never block a quote request.
    }

    const submission = buildQuoteSubmission({
      formData,
      customerType,
      selectedOptions,
      items: quoteItems,
      businessAmounts,
      name,
      phone,
      notes,
      accessKey: integrations.web3formsAccessKey,
      sourcePage: window.location.pathname,
      referrer: document.referrer,
      origin: window.location.origin,
      attribution,
    });

    submissionInFlight.current = true;
    setSubmitting(true);
    setError("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12_000);

    try {
      await submitQuote(submission, controller.signal);

      try {
        window.sessionStorage.setItem(lastQuoteStorageKey, String(Date.now()));
      } catch {
        // Storage restrictions should never affect a successful submission.
      }

      setSent(true);
      trackQuoteConversion(() => router.push("/quote/thank-you/"), sourceCity);
    } catch {
      setError(
        "We couldn’t send the form. Please text us at " + siteConfig.displayPhone + " or message us on WhatsApp.",
      );
    } finally {
      window.clearTimeout(timeout);
      submissionInFlight.current = false;
      setSubmitting(false);
    }
  };

  const errorMessage = (
    <p className="quote-page-error" id="quote-page-error" role="alert">{error.message}</p>
  );

  if (sent) {
    return (
      <div className="quote-page-success" role="status" aria-live="polite">
        <span className="quote-page-success__icon" aria-hidden="true">✓</span>
        <h1>Thank you.<br />We’ll be in touch soon.</h1>
        <p>
          We received your cleaning details. A SoftNest specialist will contact
          you to discuss the right treatment and next steps.
        </p>
        <a href={siteConfig.smsHref}>Need us sooner? Text us</a>
      </div>
    );
  }

  return (
    <form className="quote-page-form" onSubmit={submit} onChange={(event) => {
      if (quoteStarted.current) return;
      quoteStarted.current = true;
      const value = new FormData(event.currentTarget).get("source_city");
      const sourceCity = cities.find((city) => city.slug === value)?.slug;
      trackEvent("quote_start", { ...(sourceCity ? { source_city: sourceCity } : {}) });
    }}>
      {initialService ? <input type="hidden" name="requested_service" value={initialService} /> : null}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
      <label className="quote-page-honeypot" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <fieldset className="quote-page-customer-type">
        <legend>Who is this quote for?</legend>
        <label>
          <input
            type="radio"
            name="customer_type"
            value="Individual"
            disabled={!isInteractive}
            checked={customerType === "Individual"}
            onChange={() => changeCustomerType("Individual")}
          />
          <span>Individual</span>
        </label>
        <label>
          <input
            type="radio"
            name="customer_type"
            value="Business"
            disabled={!isInteractive}
            checked={customerType === "Business"}
            onChange={() => changeCustomerType("Business")}
          />
          <span>Business</span>
        </label>
      </fieldset>

      <div className="quote-page-form__heading">
        <h1>Let’s refresh your space.</h1>
        <p>
          {customerType === "Business"
            ? "Two easy steps, and we’ll write back with a cleaning plan and your price, tax included."
            : "Two easy steps, and we’ll write back with your price, tax included."}
        </p>
      </div>

      <fieldset className="quote-page-options" ref={itemsRef}>
        <legend className="quote-page-step"><span aria-hidden="true">1</span>What would you like cleaned?</legend>
        <p className="quote-page-options__hint">Tap everything you need. You can pick more than one.</p>
        <div className="quote-page-options__grid">
          {serviceOptions.map((option) => (
            <QuoteOptionCard
              disabled={!isInteractive}
              key={option.id}
              option={option}
              selected={selectedSet.has(option.id)}
              onToggle={toggleOption}
            />
          ))}
        </div>
        {error.message && error.place === "items" ? errorMessage : null}
        {selectedOptions.length ? <div className="quote-page-details-list">
          {customerType === "Individual" ? <p className="quote-page-options__hint">Not sure about something? Just skip it.</p> : null}
          {selectedOptions.map((option) => (
            <QuoteItemDetails
              key={option.id}
              option={option}
              customerType={customerType}
              entries={quoteItems[option.id] ?? []}
              businessAmount={businessAmounts[option.id] ?? ""}
              onAddEntry={addEntry}
              onRemoveEntry={removeEntry}
              onAnswerChange={updateEntryAnswer}
              onExactQuantityChange={updateEntryExactQuantity}
              onAmountChange={updateBusinessAmount}
            />
          ))}
        </div> : null}
      </fieldset>

      <h2 className="quote-page-step"><span aria-hidden="true">2</span>Who should we send the price to?</h2>
      <QuoteContactFields
        disabled={!isInteractive}
        key={customerType}
        customerType={customerType}
        phone={phone}
        onPhoneChange={setPhone}
        cities={cities}
      />

      <label className="quote-page-field quote-page-field--notes">
        <span>Anything else we should know? (optional)</span>
        <textarea
          disabled={!isInteractive}
          name="notes"
          rows={3}
          maxLength={1500}
          placeholder={customerType === "Business"
            ? "For example: parking, the best time to come, stains"
            : "For example: a coffee stain, a cat, the best day for you"}
          onInput={(event) => growNotes(event.currentTarget)}
        />
      </label>

      {error.message && error.place === "form" ? errorMessage : null}
      <div className="quote-page-form__footer">
        <button
          className="quote-cta quote-cta--pulse"
          type="submit"
          disabled={submitting || !isInteractive}
          onClick={(event) => {
            // Step 1 first: otherwise the browser would point at the empty name field.
            if (selected.length) return;
            event.preventDefault();
            askForItem();
          }}
        >
          {submitting ? "Sending…" : "Get my free quote"}
        </button>
        <ul className="quote-page-promises">
          <li>Written total before you book</li>
          <li>Pay after the cleaning</li>
          <li>Photos are optional</li>
        </ul>
        <p className="quote-page-stars"><span aria-hidden="true">★★★★★</span> Every Google review so far is five stars</p>
        <p>
          By submitting, you agree that SoftNest may contact you about this
          request. See our <Link href="/privacy/">Privacy Policy</Link> and{" "}
          <Link href="/blog/upholstery-cleaning-prices-toronto/">how our quotes work</Link>.
        </p>
      </div>
    </form>
  );
}
