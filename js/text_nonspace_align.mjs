import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
export function text_nonspace_align(from_text, to_text) {
  "for each letter of from_text, where the same letter stands in to_text, or -1: the two are walked together over every letter but spaces and line breaks, and a letter of from_text that is not next in to_text is passed over, as the comma after an array's last item is when written over several lines. 2026-12-08, for a value written over several lines going up into its note, where it is written on one: the human, \"there's a line difference because of formatting and where the first char is on the first line\"";
  let aligned = [];
  let j = 0;
  for (let i = 0; less_than(i, from_text.length); i++) {
    let letter = from_text[i];
    if (/\s/.test(letter)) {
      aligned.push(-1);
      continue;
    }
    while (less_than(j, to_text.length) && /\s/.test(to_text[j])) {
      j = j + 1;
    }
    if (less_than(j, to_text.length) && equal(to_text[j], letter)) {
      aligned.push(j);
      j = j + 1;
      continue;
    }
    aligned.push(-1);
  }
  return aligned;
}
