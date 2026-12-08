import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { text_slice } from "./text_slice.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { list_size_subtract } from "./list_size_subtract.mjs";
export function app_learn_js_program_trace_line_last(node, code) {
  arguments_assert(arguments, 2);
  ("which line of the program a node ends on, counting from 0, as the ]; closing an array written over several lines");
  let end = property_get(node, "end");
  let before = text_slice(code, 0, end);
  let lines = text_split_newline(before);
  let index = list_size_subtract(lines, 1);
  return index;
}
