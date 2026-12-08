import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { url_opened_unasked_assert } from "./url_opened_unasked_assert.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { picture_saved_unasked_assert } from "./picture_saved_unasked_assert.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function playwright_url_texts_click_last_frames(
  url,
  texts,
  f_path,
  width,
  height,
  count,
  gap_ms,
) {
  "$plain url";
  "$plain texts";
  "$plain f_path";
  "$plain width";
  "$plain height";
  "$plain count";
  "$plain gap_ms";
  "Opens a page at a window of the size asked for, presses the last thing showing each of the texts in turn - texts is one comma-joined word - waiting a second between presses, then from the moment of the last press saves count pictures of the window, gap_ms apart, each named after f_path with its number put before the ending (shot.png gives shot_0.png, shot_1.png ...), so a moving thing can be seen at each point of its move.";
  "2026-12-08, made because one picture after a press caught a learn_js step-through move at one moment only, and the human saw something wrong partway through that one picture could not show.";
  url_opened_unasked_assert(url);
  let frames = number_from_text(count);
  let gap = number_from_text(gap_ms);
  let dot = f_path.lastIndexOf(".");
  let ending = f_path.slice(dot);
  let stem = f_path.slice(0, dot);
  let paths = [];
  for (let i = 0; less_than(i, frames); i = i + 1) {
    let frame_path = stem + "_" + i + ending;
    picture_saved_unasked_assert(frame_path);
    paths.push(frame_path);
  }
  async function on_page(page) {
    let viewport = {
      width: number_from_text(width),
      height: number_from_text(height),
    };
    await page.setViewportSize(viewport);
    await page.goto(url);
    await page.waitForLoadState("networkidle");
    let list = text_split_comma(texts);
    let last_index = subtract(list.length, 1);
    for (let i = 0; less_than(i, list.length); i = i + 1) {
      await page.getByText(list[i]).last().click();
      if (less_than(i, last_index)) {
        await page.waitForTimeout(1000);
      }
    }
    for (let frame_path of paths) {
      await page.screenshot({
        path: frame_path,
      });
      await page.waitForTimeout(gap);
    }
  }
  await playwright_test_blank(on_page);
  return paths;
}
