import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { bible_verse_last_word_and_before } from "./bible_verse_last_word_and_before.mjs";
export function bible_verses_selah_or_null(verses) {
  "$plain verses";
  "The word one bible spells Selah with, read off the verses of its Psalm 3, or null when they do not show it.";
  "★ THE WORD IS READ OFF EACH BIBLE, NOT LISTED. Selah is spelled differently from language to language, and a written list would only grow each time somebody met a bible it lacked.";
  "★ IT MUST END AT LEAST THREE VERSES, AND BE THE ONLY WORD THAT DOES. Psalm 3 closes three verses on Selah, and no other word there ends three. The count is asked rather than verse numbers 2, 4 and 8, because a bible that numbers the title as verse 1 moves every Selah along by one. A bible that leaves Selah out, or words those verses another way, finds no such word and so answers null - which leaves its reading exactly as it was.";
  arguments_assert(arguments, 1);
  let counts = new Map();
  for (let verse of verses) {
    let r2 = bible_verse_last_word_and_before(verse.text);
    let word = property_get(r2, "word");
    if (equal(word, "")) {
      continue;
    }
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  let found = [];
  for (let [word, count] of counts) {
    if (greater_than_equal(count, 3)) {
      found.push(word);
    }
  }
  if (not_equal(found.length, 1)) {
    return null;
  }
  let r = found[0];
  return r;
}
