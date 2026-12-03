import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_words_lines } from "./app_shared_bible_words_lines.mjs";
export function app_shared_bible_phrase_text(elements) {
  arguments_assert(arguments, 1);
  ("$plain elements");
  ("the elements are drawn Bible words in reading order; their text is only read.");
  ("The phrase a run of drawn Bible words makes, as the verse prints it, with the punctuation inside it kept and any at either end dropped.");
  function line_text(line) {
    function part_text(part) {
      let t = part.textContent;
      return t;
    }
    let joined = line.map(part_text).join("");
    return joined;
  }
  let lines = app_shared_bible_words_lines(elements);
  let text = lines.map(line_text).join(" ");
  let start_bare = text.replace(/^[^\p{L}\p{M}\p{N}]+/u, "");
  let phrase = start_bare.replace(/[^\p{L}\p{M}\p{N}]+$/u, "");
  return phrase;
}
