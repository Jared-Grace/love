import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_map } from "./list_map.mjs";
import { list_includes_not } from "./list_includes_not.mjs";
import { list_random_item } from "./list_random_item.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { list_without } from "./list_without.mjs";
import { boolean_random } from "./boolean_random.mjs";
export function app_learn_js_array_runs_inputs(
  values,
  program_of,
  wrong_programs_of,
) {
  arguments_assert(arguments, 3);
  ("six arrays of sizes 3, 3, 5, 5, 6 and 6 from values, each next item the same as the one before half the time, each tried again until every wrong program writes out something other than the right one - the inputs of the lessons about runs");
  function every_wrong_differs(items) {
    let code = program_of(items);
    let answer = eval_console_log_lines(code);
    let list = wrong_programs_of(items);
    function output_of(wrong) {
      let out = eval_console_log_lines(wrong);
      return out;
    }
    let outputs = list_map(list, output_of);
    let n = list_includes_not(outputs, answer);
    return n;
  }
  function one_run_one_change(items3) {
    "true when, of three items, one neighbour is the same as the one before and one is not: x, x, y or x, y, y";
    let same_first = equal(items3[0], items3[1]);
    let same_last = equal(items3[1], items3[2]);
    let neq = not_equal(same_first, same_last);
    return neq;
  }
  function array_of(size) {
    while (true) {
      let first = list_random_item(values);
      let items2 = [first];
      while (less_than(items2.length, size)) {
        let before = items2[subtract(items2.length, 1)];
        let others = list_without(values, before);
        let next = boolean_random() ? before : list_random_item(others);
        items2.push(next);
      }
      let shown = greater_than(size, 3) || one_run_one_change(items2);
      if (shown && every_wrong_differs(items2)) {
        return items2;
      }
    }
  }
  ("2026-12-12, at the human's asking - the time is short, so a walk through should not repeat itself: sizes 3, 3, 5, 5, 6 and 6, so the step-by-step quiz, which takes the inputs with the fewest loop runs, walks three runs rather than four, while the other quizzes keep the longer arrays. Every lesson using these still has a three item array whose every wrong program differs, so the redraw ends: Each run once needs two runs, as x, x, y; Next is different needs one change, as x, y, y; Last of each run and Runs into one need a first run one item long, as x, y, y, since for x, x, y the program with === writes out the same two items.");
  ("2026-12-12, later: a three item array is also drawn again until it holds one run of two beside one change, x, x, y or x, y, y, because those two are all the step-by-step quiz walks, and drawn freely both were sometimes x, y, z, so the walk never showed two items alike - the one thing a lesson about runs is for. Every shape named above is one of the two, so the redraw still ends.");
  let sizes = [3, 3, 5, 5, 6, 6];
  let arrays = list_map(sizes, array_of);
  return arrays;
}
