import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://www.googletagmanager.com/**", (route) => route.fulfill({ status: 200, body: "" }));
});

for (const width of [402, 1440]) {
  test(`home shows the Brampton sofa clip, then the carpet demo, then Oakville at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 827 });
    await page.goto("/");
    const results = page.locator("#results");
    const videos = results.locator("video");
    await expect(videos).toHaveCount(3);
    await expect(videos.nth(0).locator("source")).toHaveAttribute("src", /brampton-cream-sofa-everyone-thought-white\.mp4$/);
    await expect(videos.nth(1).locator("source")).toHaveAttribute("src", /cf58fee29bb26110c67a4b1b2e1082c9ea86a41f.mp4$/);
    await expect(videos.nth(2).locator("source")).toHaveAttribute("src", /softnest-clip-2\.mp4$/);
    for (const video of await videos.all()) {
      await expect(video).toHaveAttribute("preload", "none");
      await expect(video).toHaveAttribute("controls", "");
    }
    await expect(results.getByRole("link", { name: /View more results/ })).toHaveAttribute("href", "/our-work/");
  });
}
test("mobile final CTA image starts at the top of the card", async ({ page }) => {
  await page.setViewportSize({ width: 402, height: 827 });
  await page.goto("/");
  const card = page.locator(".site-final-cta");
  await card.scrollIntoViewIfNeeded();
  // Measured in one step: the page may still be scrolling smoothly.
  const { cardBox, imageBox } = await card.evaluate((element) => {
    const box = (target: Element) => {
      const { y, width, height } = target.getBoundingClientRect();
      return { y, width, height };
    };
    return { cardBox: box(element), imageBox: box(element.querySelector(".locations-final-cta__image")!) };
  });
  expect(imageBox.height).toBeGreaterThan(0);
  expect(imageBox.y).toBeCloseTo(cardBox.y, 0);
  expect(imageBox.width).toBeCloseTo(cardBox.width, 0);
});
