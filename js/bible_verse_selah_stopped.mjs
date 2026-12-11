import { bible_verse_piece_stops } from "./bible_verse_piece_stops.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { bible_verse_last_word_and_before } from "./bible_verse_last_word_and_before.mjs";
import { bible_verse_trim_right } from "./bible_verse_trim_right.mjs";
import { text_ends_with_any } from "./text_ends_with_any.mjs";
export function bible_verse_selah_stopped(text, selah_or_null) {
  "$plain text";
  "$plain selah_or_null";
  "Whether a verse ends on Selah with a stopping mark standing right before it, so that the sentence finished before the musicians were told to pause.";
  "★ THIS CAN ONLY ADD A STOPPING PLACE, NEVER TAKE ONE AWAY. A verse written '... in the dust. Selah' finished its sentence and then paused, yet ends on a letter, so the reader was carried into the next verse. Where Selah stands after a comma or a dash the sentence runs on, and this answers no - but a verse that already ends on a full stop after Selah keeps ending there, because the asker checks that first. Should the Selah word of some language be an ordinary word too, the most this costs is a piece ending one verse early.";
  arguments_assert(arguments, 2);
  if (equal(selah_or_null, null)) {
    return false;
  }
  let r = bible_verse_last_word_and_before(text);
  let before = property_get(r, "before");
  let word = property_get(r, "word");
  if (not_equal(word, selah_or_null)) {
    return false;
  }
  let stops = bible_verse_piece_stops();
  let ended = bible_verse_trim_right(before);
  let any = text_ends_with_any(ended, stops);
  return any;
}
