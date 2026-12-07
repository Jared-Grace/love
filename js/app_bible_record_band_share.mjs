import { arguments_assert } from "./arguments_assert.mjs";
import { text_frozen } from "./text_frozen.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
import { app_bible_record } from "./app_bible_record.mjs";
import { null_is } from "./null_is.mjs";
export function app_bible_record_band_share() {
  "How much of the video's height the passage's band takes, 0.4 until it is changed. Its letters grow to fill the band, so this is the size of the words. Kept on this phone for every passage, not for one (asked 2026-12-07: a button pair to make the size larger or smaller - maybe this would adjust the global size so future passages would occupy the same space).";
  arguments_assert(arguments, 0);
  let key = text_frozen("band_share");
  let share = storage_local_get(app_bible_record, key);
  if (null_is(share)) {
    let r = 0.4;
    return r;
  }
  return share;
}
