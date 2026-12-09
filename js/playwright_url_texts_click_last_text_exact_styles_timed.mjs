import { round } from "./round.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { url_opened_unasked_assert } from "./url_opened_unasked_assert.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function playwright_url_texts_click_last_text_exact_styles_timed(
  url,
  texts,
  text,
  count,
  gap_ms,
) {
  "$plain url";
  "$plain texts";
  "$plain text";
  "$plain count";
  "$plain gap_ms";
  "open a page, press the last thing showing each of the texts in turn - texts is one comma-joined word - a second apart, then count times, gap_ms apart, say how every element whose own words are exactly text is drawn: its opacity and its parent's, its letter colour, its place and size, and whether it is in the page - so a word that blinks out partway through a move can be caught at the moment it is gone, which pictures too small to read cannot show";
  "2026-12-09, made because a value flown onto a blue block in learn_js vanished for a moment after landing, and pictures of the window showed only that the block was empty, not why";
  url_opened_unasked_assert(url);
  let frames = number_from_text(count);
  let gap = number_from_text(gap_ms);
  let readings = [];
  async function on_page(page) {
    await page.setViewportSize({
      width: 400,
      height: 800,
    });
    await page.goto(url);
    await page.waitForLoadState("networkidle");
    let list = text_split_comma(texts);
    for (let i = 0; less_than(i, list.length); i = i + 1) {
      await page.getByText(list[i]).last().click();
      let b = subtract(list.length, 1);
      if (less_than(i, b)) {
        await page.waitForTimeout(1000);
      }
    }
    function read(elements) {
      let rows = [];
      for (let e of elements) {
        let view = e.ownerDocument.defaultView;
        let s = view.getComputedStyle(e);
        let p = e.parentElement;
        let r = e.getBoundingClientRect();
        rows.push({
          tag: e.tagName,
          opacity: s.opacity,
          parent_opacity: p ? view.getComputedStyle(p).opacity : null,
          color: s.color,
          visibility: s.visibility,
          left: round(r.left),
          top: round(r.top),
          width: round(r.width),
          inline: e.getAttribute("style"),
          parent_inline: p ? p.getAttribute("style") : null,
        });
      }
      return rows;
    }
    for (let k = 0; less_than(k, frames); k = k + 1) {
      let rows = await page
        .getByText(text, {
          exact: true,
        })
        .evaluateAll(read);
      readings.push({
        k,
        rows,
      });
      await page.waitForTimeout(gap);
    }
  }
  await playwright_test_blank(on_page);
  return readings;
}
