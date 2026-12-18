import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
const projects: {slug:string}[] = JSON.parse(readFileSync("src/content/generated/projects.json","utf8"));

// Keep synthetic browser checks independent of third-party analytics loading.
test.beforeEach(async ({ page }) => {
  await page.route("https://www.googletagmanager.com/**", (route) => route.fulfill({ status: 200, body: "" }));
});

const representativeRoutes = [
  ["home", "/"],
  ["services", "/services/"],
  ["sofa service", "/services/sofa-cleaning/"],
  ["locations", "/location/"],
  ["Mississauga location", "/location/mississauga/"],
  ["Toronto location", "/location/toronto/"],
  ["Oakville location", "/location/oakville/"],
  ["quote", "/quote/"],
  ["blog", "/blog/"],
  ["about", "/about/"],
  ["Our Work", "/our-work/"],
  ["Eco Cleaning", "/eco-cleaning/"],
  ["Our Products", "/eco-cleaning/our-products/"],
  ["Oakville work gallery", "/our-work/oakville/"],
  ["Milton work gallery", "/our-work/milton/"],
  ...projects.slice(0,1).map(project => ["Work project",`/our-work/projects/${project.slug}/`] as const),
  ["Card", "/card/"],
] as const;

for (const [name, route] of representativeRoutes) {
  test(`${name} has no serious automated accessibility violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const serious = results.violations.filter(
      (violation) => violation.impact === "critical" || violation.impact === "serious",
    );

    const summary = serious.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      targets: violation.nodes.map((node) => node.target.join(" ")),
    }));

    expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
  });
}

test("expanded quote controls have no serious automated accessibility violations", async ({ page }) => {
  // Check the final control colors rather than intermediate reveal-animation opacity.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/quote/");
  await page.getByRole("button", { name: "Carpet or rug" }).click();
  await page.getByRole("combobox", { name: "What type? for carpet / rug 1" }).click();
  await page.getByRole("option", { name: "Area rug", exact: true }).click();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === "critical" || violation.impact === "serious",
  );

  expect(serious.map((violation) => violation.id)).toEqual([]);
});
