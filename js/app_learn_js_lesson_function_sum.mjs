import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_lesson_array_for_total } from "./app_learn_js_lesson_array_for_total.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sum() {
  arguments_assert(arguments, 0);
  ("a function lesson with a loop in its body: sum(list) adds up the items of the array it is given and returns the total, the Add them up lesson written again as a function");
  ("2026-12-09, following the plan of 2026-12-08 toward sorting: a loop inside a function, the first step before index_of_smallest, a swap, and a sort whose one loop calls a function. No function is passed as an input.");
  ("A set is four questions, each array once, shuffled. Reading backwards, the wrong program has return total; inside the loop, so the function ends on the first run and gives back the first item, which the return lesson before showed: return ends the function. The other wrong outputs are the last item, from total = list[i];, and the total without the first item, from starting i at 1. In every array the first item, the last item, the total and the total without the first are all different.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let arrays = [
    [2, 5, 4],
    [6, 1, 3],
    [3, 7, 2],
    [5, 2, 8],
  ];
  function program_with(items, return_inside) {
    "sum declared, with return total; after the loop or inside it, then called with the array of items written out";
    let joined = list_join_comma_space(items);
    let lines_loop = [
      "  for (let i = 0; i < list.length; i++) {",
      "    total += list[i];",
    ];
    let lines_end = ["  }", "  return total;"];
    if (return_inside) {
      lines_end = ["    return total;", "  }"];
    }
    let lines = [
      "function sum(list) {",
      "  let total = 0;",
      ...lines_loop,
      ...lines_end,
      "}",
      "console.log(sum([" + joined + "]));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, false);
    return code2;
  }
  function wrong_programs_of(items3) {
    "return total; inside the loop, so only the first item is added before the function ends";
    let v = program_with(items3, true);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the last item alone; and the total without the first item";
    let last = items4[subtract(items4.length, 1)];
    let rest = 0;
    for (let i = 1; less_than(i, items4.length); i++) {
      rest += items4[i];
    }
    let outputs = ["" + last, "" + rest];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the loop that adds up the items now lives inside a function, and the total is returned after the loop";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_for_total,
      ["", "total += a[i];", " adds each item to ", "total"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The loop that adds up the items can go in the body of a function",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The loop goes over each item of the parameter ",
      "list",
    ]);
    app_learn_js_div_cycle_code(box, [
      "After the loop, ",
      "return total;",
      " gives the total back",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([1, 4, 3]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Add up the input",
    "sum(list)",
  );
  let lesson = app_learn_js_lesson_code_logged_wrong_programs_stepping(
    {
      name_id,
      above,
      inputs_get,
      program_of,
      wrong_programs_of,
      wrong_outputs_of,
    },
    true,
  );
  return lesson;
}
