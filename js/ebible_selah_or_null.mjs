import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { ebible_chapter_codes } from "./ebible_chapter_codes.mjs";
import { ebible_verses } from "./ebible_verses.mjs";
import { bible_verses_selah_or_null } from "./bible_verses_selah_or_null.mjs";
export async function ebible_selah_or_null(bible_folder) {
  "$plain bible_folder";
  "The word one bible spells Selah with, or null when it has no Psalm 3 or its Psalm 3 does not show one.";
  "A bible without the Psalms - most here carry the New Testament only - has nothing to read it from, and null is the true answer: none of its chapters can end on Selah.";
  arguments_assert(arguments, 1);
  let chapter_code = "PSA003";
  let codes = await ebible_chapter_codes(bible_folder);
  let b = codes.includes(chapter_code);
  if (not(b)) {
    return null;
  }
  let verses = await ebible_verses(bible_folder, chapter_code);
  let r = bible_verses_selah_or_null(verses);
  return r;
}
