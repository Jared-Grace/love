import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { bible_verse_trim_right } from "./bible_verse_trim_right.mjs";
export function bible_verse_last_word_and_before(text) {
  "$plain text";
  "A verse's last word with the marks after it taken off, beside everything that stands before that word.";
  "The marks are taken off so that the same word reads the same whether a bible prints it bare or follows it with a full stop - Selah is written both ways, sometimes in one bible.";
  arguments_assert(arguments, 1);
  let trimmed = bible_verse_trim_right(text);
  let match = trimmed.match(/^([\s\S]*?)(\S+)$/u);
  if (equal(match, null)) {
    let r = {
      word: "",
      before: "",
    };
    return r;
  }
  let before = match[1];
  let word = match[2].replace(/[.?!;:,]+$/u, "");
  let r2 = {
    word,
    before,
  };
  return r2;
}
