import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { less_than } from "./less_than.mjs";
import { list_get } from "./list_get.mjs";
import { subtract } from "./subtract.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_smallest_at } from "./app_learn_js_lesson_function_smallest_at.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_smallest_at_from() {
  arguments_assert(arguments, 0);
  ("smallest_at with one change: a second input, start, where the loop begins, so smallest_at_from(list, start) returns the index of the smallest item from start on; the index still counts from the front of the list");
  ("2026-12-11, at the human's asking, right after Where is the smallest item?, as the last piece sort needs: sort's one loop calls it with its own i as start, then swaps. The one change to the code is let i = start; in place of let i = 0;. let at = 0; is kept as it was, since small starts at 10 and the first item looked at always sets at, so changing it too would be a second change that changes no answer. Not picked: a name like index_of_smallest_from, since small and at come from the lesson it changes.");
  ("A set is four questions, each array once, shuffled. In every array the smallest item of the whole array comes before start, so the wrong program, which keeps let i = 0;, gives back its index instead. The other wrong outputs are the smallest number itself, from returning small, and the index counted from start rather than from the front. The right answer is never start itself, and the four answers all differ in each question.");
  ("The writing is a first draft by Claude 2026-12-11.");
  ("2026-12-12, at the human's asking - the time is short, so a walk through should not repeat itself: two arrays are one item shorter, four items from 1 and five from 2, so the step-by-step quiz, which takes the inputs with the fewest loop runs, walks three runs rather than four, while the other quizzes keep five from 1 and six from 2. The answers still all differ: for [1, 7, 3, 9] from 1 they are 2, 0, 3 and 1; for [5, 1, 9, 7, 3] from 2 they are 4, 1, 3 and 2.");
  let inputs = [
    {
      items: [1, 7, 3, 9],
      start: 1,
    },
    {
      items: [5, 1, 9, 7, 3],
      start: 2,
    },
    {
      items: [2, 8, 5, 9, 7],
      start: 1,
    },
    {
      items: [6, 1, 9, 8, 3, 7],
      start: 2,
    },
  ];
  function program_with(input, first) {
    "smallest_at_from declared, with the loop starting at first, then called with the array and start written out";
    let joined = list_join_comma_space(input.items);
    let lines = [
      "function smallest_at_from(list, start) {",
      "  let small = 10;",
      "  let at = 0;",
      "  for (let i = " + first + "; i < list.length; i++) {",
      "    if (list[i] < small) {",
      "      small = list[i];",
      "      at = i;",
      "    }",
      "  }",
      "  return at;",
      "}",
      "console.log(smallest_at_from([" + joined + "], " + input.start + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "start");
    return code2;
  }
  function wrong_programs_of(input3) {
    "the loop still starting at 0, so the smallest of the whole array";
    let v = program_with(input3, "0");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the smallest number from start on, rather than where it is; and its index counted from start";
    let items = input4.items;
    let small = 10;
    let at = 0;
    for (let i = input4.start; less_than(i, items.length); i++) {
      let item = list_get(items, i);
      if (less_than(item, small)) {
        small = item;
        at = i;
      }
    }
    let outputs = ["" + small, "" + subtract(at, input4.start)];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "smallest_at remembered, then the loop starting at start, and the index still counting from the front";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_smallest_at,
      ["", "smallest_at(list)", " gives back the index of the smallest item"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "let i = start;",
      " in place of ",
      "let i = 0;",
      " looks only at the items from ",
      "start",
      " on",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The index it gives back still counts from the front of the list",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of({
      items: [1, 8, 4, 6],
      start: 1,
    });
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Smallest from a starting place",
    "smallest_at_from(list, start)",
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
