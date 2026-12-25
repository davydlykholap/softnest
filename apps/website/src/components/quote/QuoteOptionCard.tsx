"use client";

import Image from "@/components/ResponsiveImage";
import { memo } from "react";
import { businessQuantityQuestions, isPlusChoice } from "./quoteAnswers";
import type { QuickQuestion, ServiceOption } from "./quoteOptions";
import type { QuoteEntry } from "./quoteRequest";

type QuoteOptionCardProps = {
  disabled: boolean;
  option: ServiceOption;
  selected: boolean;
  onToggle: (id: string) => void;
};

export const QuoteOptionCard = memo(function QuoteOptionCard({ disabled, option, selected, onToggle }: QuoteOptionCardProps) {
  return (
    <button
      className={`quote-page-option${selected ? " is-selected" : ""}`}
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={() => onToggle(option.id)}
    >
      <span className="quote-page-options__visual" aria-hidden="true">
        <Image src={option.presentation.image} alt="" width={160} height={84} sizes="(max-width: 860px) 45vw, 104px" />
      </span>
      <span className="quote-page-options__label">{option.presentation.label}</span>
      <span className="quote-page-options__check" aria-hidden="true">{selected ? "✓" : ""}</span>
    </button>
  );
});

type AnswerHandler = (id: string, entryId: string, name: string, value: string) => void;

type QuoteItemDetailsProps = {
  option: ServiceOption;
  customerType: "Individual" | "Business";
  entries: QuoteEntry[];
  businessAmount: string;
  onAddEntry: (id: string) => void;
  onRemoveEntry: (id: string, entryId: string) => void;
  onAnswerChange: AnswerHandler;
  onExactQuantityChange: AnswerHandler;
  onAmountChange: (id: string, value: string) => void;
};

function isQuestionVisible(question: QuickQuestion, entry: QuoteEntry) {
  if (!question.showWhen) return true;
  return question.showWhen.values.includes(entry.answers[question.showWhen.name] ?? "");
}

type QuestionFieldProps = {
  optionId: string;
  entry: QuoteEntry;
  entryIndex: number;
  entryLabel: string;
  question: QuickQuestion;
  onAnswerChange: AnswerHandler;
  onExactQuantityChange: AnswerHandler;
};

function QuestionField({ optionId, entry, entryIndex, entryLabel, question, onAnswerChange, onExactQuantityChange }: QuestionFieldProps) {
  const value = entry.answers[question.name] ?? "";
  const entryName = `${entryLabel.toLowerCase()} ${entryIndex + 1}`;
  const label = `${question.label} for ${entryName}`;

  if (!isQuestionVisible(question, entry)) return null;
  if (question.type === "number" || question.type === "text") {
    return (
      <label className={`quote-page-question quote-page-question--${question.type}`}>
        <span>{question.label}</span>
        <input
          type="text"
          inputMode={question.type === "number" ? "decimal" : undefined}
          maxLength={question.type === "text" ? question.max : 8}
          value={value}
          data-quote-question={question.name}
          aria-label={label}
          placeholder={question.placeholder}
          onChange={(event) => {
            const nextValue = question.type === "number"
              ? event.target.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1")
              : event.target.value;
            onAnswerChange(optionId, entry.id, question.name, nextValue);
          }}
        />
      </label>
    );
  }

  return (
    <div className="quote-page-question" role="radiogroup" aria-label={label}>
      <span aria-hidden="true">{question.label}</span>
      <div className="quote-page-chips">
        {(question.choices ?? []).map((choice, index) => (
          <label key={choice}>
            <input
              type="radio"
              name={`${entry.id}-${question.name}`}
              value={choice}
              checked={value === choice}
              data-quote-question={index === 0 ? question.name : undefined}
              onChange={() => onAnswerChange(optionId, entry.id, question.name, choice)}
            />
            <span>{choice}</span>
          </label>
        ))}
        {isPlusChoice(value) && (
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            value={entry.exactQuantities[question.name] ?? ""}
            data-quote-exact={question.name}
            aria-label={`Exact number for ${entryName}`}
            placeholder="How many?"
            onChange={(event) => onExactQuantityChange(optionId, entry.id, question.name, event.target.value.replace(/\D/g, ""))}
          />
        )}
      </div>
    </div>
  );
}

export const QuoteItemDetails = memo(function QuoteItemDetails({
  option,
  customerType,
  entries,
  businessAmount,
  onAddEntry,
  onRemoveEntry,
  onAnswerChange,
  onExactQuantityChange,
  onAmountChange,
}: QuoteItemDetailsProps) {
  const questions = option.presentation.quickQuestions.filter(
    (question) => customerType !== "Business" || !businessQuantityQuestions.has(question.name),
  );
  const { entryLabel, label } = option.presentation;

  return (
    <section className="quote-page-details" id={`quote-item-details-${option.id}`} aria-label={`${label} details`}>
      {entries.map((entry, index) => (
        <div className="quote-page-details__entry" data-quote-entry={entry.id} key={entry.id}>
          <div className="quote-page-details__header">
            <strong>{entries.length > 1 ? `${entryLabel} ${index + 1}` : label}</strong>
            {entries.length > 1 && (
              <button
                type="button"
                className="quote-page-details__remove"
                aria-label={`Remove ${entryLabel.toLowerCase()} ${index + 1}`}
                onClick={() => onRemoveEntry(option.id, entry.id)}
              >
                Remove
              </button>
            )}
          </div>
          <div className="quote-page-details__questions">
            {questions.map((question) => (
              <QuestionField
                key={question.name}
                optionId={option.id}
                entry={entry}
                entryIndex={index}
                entryLabel={entryLabel}
                question={question}
                onAnswerChange={onAnswerChange}
                onExactQuantityChange={onExactQuantityChange}
              />
            ))}
          </div>
        </div>
      ))}
      {customerType === "Business" && option.id !== "quote-category-6" && (
        <label className="quote-page-question quote-page-question--amount">
          <span>Total number of pieces</span>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            placeholder="e.g. 30"
            value={businessAmount}
            onChange={(event) => onAmountChange(option.id, event.target.value.replace(/\D/g, ""))}
          />
        </label>
      )}
      <button type="button" className="quote-page-details__add" onClick={() => onAddEntry(option.id)}>
        + Add another {entryLabel.toLowerCase()}
      </button>
    </section>
  );
});
