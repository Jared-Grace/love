import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { less_than } from "./less_than.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_small_at } from "./app_learn_js_lesson_array_for_small_at.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_smallest_at() {
  arguments_assert(arguments, 0);
  ("a function lesson with a loop in its body: smallest_at(list) returns the index of the smallest item of the array it is given, the Where is the smallest? lesson written again as a function");
  ("2026-12-09, following the plan of 2026-12-08 toward sorting: after sum(list), the function a sort's one loop will call, before it takes a second input saying where to start looking. small starts at 10, as in the lesson it rewrites, since the items are 1 to 9. No function is passed as an input.");
  ("2026-12-11, at the human's asking: back in the course right after Give back the one taken off, as the next step toward sort; the function track already has loops inside functions (range, map, filter), so sum(list) is not needed before it. Not picked: renaming to index_of_smallest, small and at are the names of Where is the smallest?, which it rewrites.");
  ("A set is four questions, each array once, shuffled. Reading backwards, the wrong program has at = i; after the if rather than inside it, so at is set every run and the last index comes back. The other wrong outputs are the smallest number itself, from returning small rather than at, and 0, as if at were never changed. In every array the smallest item is neither first nor last and differs from its own index and from the last index, so none of these is the answer by luck.");
  ("The writing is a first draft by Claude 2026-12-09.");
  ("2026-12-12, at the human's asking - the time is short, so a walk through should not repeat itself: two arrays are three items, so the step-by-step quiz, which takes the inputs with the fewest loop runs, walks three runs rather than four, while the other quizzes keep four and five. Three is the fewest where the smallest is neither first nor last; it is then at index 1, so its number is 3 or more and the four answers 1, 2, the number and 0 still all differ.");
  let arrays = [
    [6, 4, 8],
    [9, 3, 7],
    [7, 4, 9, 5],
    [9, 5, 6, 1, 8],
  ];
  function program_with(items, at_after_if) {
    "smallest_at declared, with at = i; inside the if or after it, then called with the array of items written out";
    let joined = list_join_comma_space(items);
    let lines_if = [
      "    if (list[i] < small) {",
      "      small = list[i];",
      "      at = i;",
      "    }",
    ];
    if (at_after_if) {
      lines_if = [
        "    if (list[i] < small) {",
        "      small = list[i];",
        "    }",
        "    at = i;",
      ];
    }
    let lines = [
      "function smallest_at(list) {",
      "  let small = 10;",
      "  let at = 0;",
      "  for (let i = 0; i < list.length; i++) {",
      ...lines_if,
      "  }",
      "  return at;",
      "}",
      "console.log(smallest_at([" + joined + "]));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, false);
    return code2;
  }
  function wrong_programs_of(items3) {
    "at = i; after the if, so at ends as the last index";
    let v = program_with(items3, true);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the smallest number itself, rather than where it is; and 0, as if at were never changed";
    let small = 10;
    for (let i = 0; less_than(i, items4.length); i++) {
      if (less_than(items4[i], small)) {
        small = items4[i];
      }
    }
    let outputs = ["" + small, "0"];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the loop that finds where the smallest item is now lives inside a function, and at is returned after the loop";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_for_small_at,
      [
        "",
        "at = i;",
        " inside the ",
        "if",
        " keeps where the smallest number is",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The loop that finds where the smallest number is can go in the body of a function",
    ]);
    app_learn_js_div_cycle_code(box, [
      "After the loop, ",
      "return at;",
      " gives back the index of the smallest number",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([8, 3, 5]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Where is the smallest item?",
    "smallest_at(list)",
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
