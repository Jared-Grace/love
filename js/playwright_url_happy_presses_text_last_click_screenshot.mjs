import { arguments_assert } from "./arguments_assert.mjs";
import { url_opened_unasked_assert } from "./url_opened_unasked_assert.mjs";
import { picture_saved_unasked_assert } from "./picture_saved_unasked_assert.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { playwright_happy_answer_selector } from "./playwright_happy_answer_selector.mjs";
import { less_than } from "./less_than.mjs";
import { playwright_happy_answer_wait } from "./playwright_happy_answer_wait.mjs";
import { playwright_happy_step } from "./playwright_happy_step.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function playwright_url_happy_presses_text_last_click_screenshot(
  url,
  presses,
  text,
  f_path,
) {
  arguments_assert(arguments, 4);
  ("$plain url");
  ("$plain presses");
  ("$plain text");
  ("$plain f_path");
  ("Opens a quiz page at a phone's width, makes this many presses along the way the page marks as right, then presses the last thing on the page whose whole text is this one, and saves a picture - so the answer to a wrong press can be seen");
  url_opened_unasked_assert(url);
  picture_saved_unasked_assert(f_path);
  let wait_ms = 2000;
  let count = number_from_text(presses);
  async function on_page(page) {
    await page.setViewportSize({
      width: 400,
      height: 1150,
    });
    await page.goto(url);
    await page.waitForLoadState("networkidle");
    let selector = playwright_happy_answer_selector();
    for (let k = 0; less_than(k, count); k++) {
      await playwright_happy_answer_wait(page, wait_ms);
      await playwright_happy_step(page, selector);
      await page.waitForTimeout(wait_ms);
    }
    let showing = page
      .getByText(text, {
        exact: true,
      })
      .locator("visible=true");
    await showing.last().click();
    await page.waitForTimeout(wait_ms);
    await page.screenshot({
      path: f_path,
      fullPage: true,
    });
  }
  await playwright_test_blank(on_page);
}
