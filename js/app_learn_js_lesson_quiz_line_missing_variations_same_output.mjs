import { js_code_loops_guarded } from "./js_code_loops_guarded.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_copy } from "./list_copy.mjs";
import { list_set } from "./list_set.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { catch_null } from "./catch_null.mjs";
import { list_get } from "./list_get.mjs";
import { null_is } from "./null_is.mjs";
import { app_learn_js_quiz_string_tokens_merge } from "./app_learn_js_quiz_string_tokens_merge.mjs";
import { js_tokens_to_code } from "./js_tokens_to_code.mjs";
import { list_filter } from "./list_filter.mjs";
import { json_to } from "./json_to.mjs";
import { equal } from "./equal.mjs";
export function app_learn_js_lesson_quiz_line_missing_variations_same_output(
  lines,
  index,
  variations,
) {
  arguments_assert(arguments, 3);
  ("the orderings of a missing line that, put back in its place, leave the whole program writing out exactly what it wrote with the line it was written with - the rest are dropped");
  ("2026-12-26, from the human's report on two arrays side by side: shown 9, 15 and 13 logged and b = [3, 7, 6], let a = [7, 8, 6] was accepted, which writes out 10, 15 and 12. The orderings handed in were made for the line on its own, where every order of an array's numbers says the same thing because nothing reads them. Inside a program something does, so the program is what is judged.");
  ("A program that cannot be run here writes nothing that can be compared, and then every ordering is kept, as it was before this was asked.");
  function output_of(line) {
    let lines_filled = list_copy(lines);
    list_set(lines_filled, index, line);
    let joined = list_join_newline(lines_filled);
    ("2026-12-28: the walk before a deploy froze for fourteen hours on a review, the page at a full core. An ordering of a line inside a loop can be a loop that never ends, n = 1 - n where the loop waits for n to reach 0, and every ordering is run here. The guard stops such a loop, the run then answers nothing, and the ordering is dropped as not writing out what the line did.");
    let program = js_code_loops_guarded(joined);
    function run() {
      let written = eval_console_log_lines(program);
      let json = json_to(written);
      return json;
    }
    let r = catch_null(run);
    return r;
  }
  let line_original = list_get(lines, index);
  let output_original = output_of(line_original);
  if (null_is(output_original)) {
    return variations;
  }
  function same_is(variation) {
    let merged = app_learn_js_quiz_string_tokens_merge(variation);
    let line = js_tokens_to_code(merged);
    let output = output_of(line);
    let same = equal(output, output_original);
    return same;
  }
  let kept = list_filter(variations, same_is);
  return kept;
}
