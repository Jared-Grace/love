import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_largest_to_end } from "./app_learn_js_lesson_function_largest_to_end.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_largest_to_end_stop() {
  arguments_assert(arguments, 0);
  ("largest_to_end with a stop place: it walks only the items before stop, so what is from stop on is left where it is: function largest_to_end(list, stop) { for (let i = 0; i < stop - 1; i++) { if (list[i] > list[i + 1]) { swap(list, i, i + 1); } } } on [7, 2, 9, 4] with stop 3 leaves [2, 7, 9, 4]");
  ("2026-12-11, at the human's asking, after bubble sort: an improvement taught on its own, so bubble sort can stop each walk before the items already in place, and the hidden work is about half. The one new thing is the stop parameter in the loop's test, stop - 1 where list.length - 1 was; the function keeps its name, as it still moves the largest of what it walks to the end of that walk.");
  ("Not picked: a new name such as largest_to_place, which would read as a different function where it is the same one improved; and teaching the stop place inside the bubble sort lesson, which would be two new things in one.");
  ("A set is four arrays, shuffled, each with a stop before its end and an item from stop on that a full walk would move, so the output shows the stop was kept. Reading backwards, the wrong program tests i < list.length - 1, ignoring stop, so the walk goes to the end. The wrong output is the array unchanged, for a learner who thinks a stop place stops the walk before it starts.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    {
      items: [7, 2, 9, 4],
      stop: 3,
    },
    {
      items: [6, 8, 1, 5],
      stop: 3,
    },
    {
      items: [9, 3, 5, 2],
      stop: 3,
    },
    {
      items: [8, 5, 6, 3, 1],
      stop: 4,
    },
  ];
  let known = list_join_newline([
    "function swap(list, i, j) {",
    "  let temp = list[i];",
    "  list[i] = list[j];",
    "  list[j] = temp;",
    "}",
  ]);
  function program_with(input, line_for) {
    "largest_to_end with a stop, then numbers walked up to the stop and written out; swap is known, run but not shown";
    let joined = list_join_comma_space(input.items);
    let lines = [
      "function largest_to_end(list, stop) {",
      line_for,
      "    if (list[i] > list[i + 1]) {",
      "      swap(list, i, i + 1);",
      "    }",
      "  }",
      "}",
      "let numbers = [" + joined + "];",
      "largest_to_end(numbers, " + input.stop + ");",
      "console.log(numbers);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "  for (let i = 0; i < stop - 1; i++) {");
    return code2;
  }
  function wrong_programs_of(input3) {
    "stop ignored, so the walk goes to the end";
    let v = program_with(
      input3,
      "  for (let i = 0; i < list.length - 1; i++) {",
    );
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the array unchanged";
    let text = js_value_console_text(input4.items);
    let outputs = [text];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "largest_to_end remembered, then the stop place in its loop";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_largest_to_end,
      [
        "",
        "largest_to_end(list)",
        " swaps each pair of neighbours that are out of order, so the largest item ends up last",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "Now ",
      "largest_to_end",
      " is also handed ",
      "stop",
      ", and the loop asks ",
      "i < stop - 1",
      " in place of ",
      "i < list.length - 1",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So it walks only the items before ",
      "stop",
      ", and leaves the rest where they are",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "swap",
      " from an earlier lesson not shown:",
    ]);
    let code3 = program_of({
      items: [6, 9, 2, 5],
      stop: 3,
    });
    let lines2 = text_split_newline(code3);
    let value = app_learn_js_code_known_run(code3, known);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Stop the walk early",
    "i < stop - 1",
  );
  let lesson = app_learn_js_lesson_code_logged_wrong_programs_stepping(
    {
      name_id,
      known,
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
