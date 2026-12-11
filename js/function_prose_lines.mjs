import { text_split_newline } from "./text_split_newline.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { equal } from "./equal.mjs";
import { list_add } from "./list_add.mjs";
export function function_prose_lines(code) {
  "Every line of a function's own account of itself, read out of its source.";
  "Prose here is a real statement rather than a stripped comment, which is what makes this possible at all - a bare string standing alone on a line is a node the auto pass keeps, so what a function says it is for survives in the file and can be indexed. In a repo where nothing else records purpose, this is the only written answer to what a function is for.";
  "Both spellings are taken, because the auto pass renders a lone string one way and a string it had to protect another, and a reader looking for meaning does not care which. Nothing is parsed: a line is prose when the whole line is one quoted string and nothing else, which is exactly the shape prose has and no expression does.";
  "Either quote mark is taken too. The formatter writes a sentence holding a double quote between single quotes, and that is exactly the sentence that quotes the human - so reading double quotes alone passed over the most carefully sourced prose in the repo and called its function silent (measured 2026-12-11: three of fifteen functions a gate named as saying nothing had said it this way). Inside single quotes a single quote arrives escaped, and the escape is taken back off.";
  let lines = text_split_newline(code);
  let found = [];
  for (let line of lines) {
    let trimmed = line.trim();
    for (let mark of ['"', "'"]) {
      let plain = text_starts_with(trimmed, mark);
      let plain_ends = text_ends_with(trimmed, mark + ";");
      let held = text_starts_with(trimmed, "(" + mark);
      let held_ends = text_ends_with(trimmed, mark + ");");
      let inner = null;
      if (plain && plain_ends) {
        inner = trimmed.slice(1, -2);
      } else if (held && held_ends) {
        inner = trimmed.slice(2, -3);
      }
      if (equal(inner, null)) {
        continue;
      }
      if (equal(mark, "'")) {
        inner = inner.replaceAll("\\'", "'");
      }
      list_add(found, inner);
      break;
    }
  }
  return found;
}
