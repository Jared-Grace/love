import { arguments_assert } from "./arguments_assert.mjs";
export async function app_sandbox_previews_picture_trial_load() {
  arguments_assert(arguments, 0);
  let m = await import("./bible_glyph_picture_trial_preview.mjs");
  let r = m.bible_glyph_picture_trial_preview;
  return r;
}
