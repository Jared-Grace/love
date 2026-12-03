import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { null_is } from "./null_is.mjs";
import { equal } from "./equal.mjs";
export function app_shared_bible_words_lines(elements) {
  arguments_assert(arguments, 1);
  ("$plain elements");
  ("the elements are drawn Bible words in reading order; they are only looked at.");
  ("Everything drawn from the first word of each verse to the last, verse by verse: the words themselves and the spaces and dashes drawn between them.");
  ("THE SPACES COME TOO, so a highlighted phrase is one unbroken band rather than a row of separate words.");
  let lines = [];
  let parent = null;
  let group = [];
  function finish() {
    if (null_is(parent)) {
      return;
    }
    let children = Array.from(parent.children);
    let v = group.at(0);
    let first = children.indexOf(v);
    let v2 = group.at(-1);
    let last = children.indexOf(v2);
    let v3 = children.slice(first, last + 1);
    lines.push(v3);
  }
  for (let element of elements) {
    let same = equal(element.parentElement, parent);
    if (not(same)) {
      finish();
      parent = element.parentElement;
      group = [];
    }
    group.push(element);
  }
  finish();
  return lines;
}
