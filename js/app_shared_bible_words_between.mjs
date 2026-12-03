import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { null_is } from "./null_is.mjs";
import { html_body_marked_all } from "./html_body_marked_all.mjs";
export function app_shared_bible_words_between(a, b) {
  arguments_assert(arguments, 2);
  ("$plain a");
  ("$plain b");
  ("a and b are two drawn Bible words; they are only looked at.");
  ("Every drawn word from one to the other, both included, in reading order whichever was tapped first; or an empty list when the two cannot make a phrase.");
  ("A PHRASE MAY RUN FROM ONE VERSE INTO THE NEXT, but only inside one chapter of one translation. Each translation is drawn in its own language and colour, so the words of another drawn between the verses are left out.");
  ("Where the chapter is not known - a quoted passage - both words must stand in the same quotation.");
  ("the colour is set on the verse's line, two boxes out from the word");
  function line_color(element) {
    let color = element.parentElement.parentElement.style.color;
    return color;
  }
  function together(element) {
    let left = a.bible_word;
    let right = element.bible_word;
    if (equal(left.words, right.words)) {
      return true;
    }
    if (null_is(left.chapter_code)) {
      return false;
    }
    let chapter = equal(left.chapter_code, right.chapter_code);
    let language = equal(left.language_code, right.language_code);
    let color_a = line_color(a);
    let color_b = line_color(element);
    let r = chapter && language && equal(color_a, color_b);
    return r;
  }
  let b2 = together(b);
  if (not(b2)) {
    let none = [];
    return none;
  }
  let drawn = html_body_marked_all("data-bible-word");
  let all = drawn.filter(together);
  let v = all.indexOf(a);
  let v2 = all.indexOf(b);
  let ends = [v, v2];
  let first = Math.min(...ends);
  let last = Math.max(...ends);
  let between = all.slice(first, last + 1);
  return between;
}
