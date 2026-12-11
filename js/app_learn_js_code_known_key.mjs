import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { list_map } from "./list_map.mjs";
import { text_trim } from "./text_trim.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
export function app_learn_js_code_known_key(code) {
  arguments_assert(arguments, 1);
  ("2026-12-11: the program code with every line trimmed, so the functions taught before are still found when a quiz hands over the same program with its indents taken away, as the lines-order quiz does. Not picked: carrying the known code over at each place that reshapes a program, which every new quiz would have to remember");
  let lines = text_split_newline(code);
  let trimmed = list_map(lines, text_trim);
  let key = list_join_newline(trimmed);
  return key;
}
