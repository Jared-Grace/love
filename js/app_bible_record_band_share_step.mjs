import { round } from "./round.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { add } from "./add.mjs";
import { app_bible_record_band_share } from "./app_bible_record_band_share.mjs";
import { divide } from "./divide.mjs";
import { multiply } from "./multiply.mjs";
import { math_number_clamp } from "./math_number_clamp.mjs";
import { text_frozen } from "./text_frozen.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_bible_record } from "./app_bible_record.mjs";
export function app_bible_record_band_share_step(step) {
  "Makes the passage's band - and so its words - bigger by step of the video's height, or smaller when step is below zero, and keeps it for every passage after. Rounded to hundredths, so many presses never drift off 0.4. Never under a fifth of the height, where the words grow hard to read, nor over 0.7, where they leave little room for the face.";
  arguments_assert(arguments, 1);
  let left = app_bible_record_band_share();
  let moved = add(left, step);
  let n = multiply(moved, 100);
  let top = round(n);
  let rounded = divide(top, 100);
  let share = math_number_clamp(rounded, 0.2, 0.7);
  let key = text_frozen("band_share");
  storage_local_set(app_bible_record, key, share);
  return share;
}
