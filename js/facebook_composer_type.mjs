import { sleep } from "./sleep.mjs";
import { facebook_keyboard_type_lines } from "./facebook_keyboard_type_lines.mjs";
export async function facebook_composer_type(page, text) {
  "$plain page";
  "$plain text";
  "Types text into the open box for a new post, keeping its line breaks.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let box = await page.waitForSelector(
    '[role=dialog][aria-label="Create post"] [role=textbox]',
  );
  await box.click();
  await sleep(1000);
  await facebook_keyboard_type_lines(page, text);
}
