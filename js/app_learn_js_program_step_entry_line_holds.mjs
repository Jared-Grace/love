import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
export function app_learn_js_program_step_entry_line_holds(entry, line_index) {
  arguments_assert(arguments, 2);
  ("whether pressing line line_index chooses entry, one line of a program's trace: its own line, or any line of the statement it begins, as every line from let people = [ down to its ]; is one statement");
  ("2026-12-08, at the human's asking, whose words were: choosing the first line should it also choose until the ]; ? Not picked: lighting every line of the statement but taking only the first as right, which would light a whole statement as chosen and still call the middle of it wrong");
  let line = property_get(entry, "line");
  let line_last = property_get_or(entry, "line_last", line);
  let r =
    less_than_equal(line, line_index) && less_than_equal(line_index, line_last);
  return r;
}
