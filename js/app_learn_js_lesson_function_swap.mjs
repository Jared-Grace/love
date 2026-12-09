import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { add } from "./add.mjs";
import { subtract } from "./subtract.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_lesson_array_swap } from "./app_learn_js_lesson_array_swap.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_swap() {
  arguments_assert(arguments, 0);
  ("a function that changes the array it is given: swap(list, i, j) swaps the items at i and j with temp, and gives nothing back; after swap(a, 0, 1), a[1] is the item that was at 0 - the Swapping two items lesson written again as a function");
  ("2026-12-09, at the human's asking: the array lessons with no loop written as functions, in course order, while the loop lessons wait. swap is a step on the road to sorting, whose one loop will call it. The one new fact is that the array inside the function is the same array as outside, so the swap is seen after the call though nothing is returned.");
  ("A set is four inputs, shuffled: arrays of three different words, swapping 0 and 1, 1 and 2, 0 and 2, and 1 and 2. The program writes out a[j], so the right answer is the item that was at i. The wrong program leaves out temp, list[i] = list[j]; list[j] = list[i];, the mistake the lesson is about, which writes the item that was at j into both. The other wrong output is the item not swapped. Writing out a[i] was not picked: there the program without temp gives the right answer too.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let inputs = [
    [["love", "joy", "peace"], 0, 1],
    [["joy", "peace", "kindness"], 1, 2],
    [["peace", "love", "joy"], 0, 2],
    [["kindness", "joy", "love"], 1, 2],
  ];
  function program_with(input, lines_swap) {
    "swap declared with its body, then an array, the call, and a[j] written out";
    let items = list_get(input, 0);
    let i = list_get(input, 1);
    let j = list_get(input, 2);
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = [
      "function swap(list, i, j) {",
      ...lines_swap,
      "}",
      "let a = [" + joined + "];",
      "swap(a, " + i + ", " + j + ");",
      "console.log(a[" + j + "]);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, [
      "  let temp = list[i];",
      "  list[i] = list[j];",
      "  list[j] = temp;",
    ]);
    return code2;
  }
  function wrong_programs_of(input3) {
    "temp left out, so the item that was at j is written into both";
    let v = program_with(input3, [
      "  list[i] = list[j];",
      "  list[j] = list[i];",
    ]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the item not swapped";
    let items2 = list_get(input4, 0);
    let i2 = list_get(input4, 1);
    let j2 = list_get(input4, 2);
    let right = add(i2, j2);
    let k = subtract(3, right);
    let item = list_get(items2, k);
    let outputs = [item];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the swap remembered, then the same array inside and outside the function";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_swap,
      [
        "",
        "let temp = a[0];",
        " keeps the first item, so after ",
        "a[0] = a[1];",
        ", the line ",
        "a[1] = temp;",
        " can put it back",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "swap(a, 0, 1)",
      " hands the array ",
      "a",
      " to the function, where it is called ",
      "list",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "list",
      " and ",
      "a",
      " are the same array, so the swap is still there after the call, though ",
      "swap",
      " gives nothing back",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([["joy", "love", "peace"], 0, 1]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Swap two items",
    "swap(list, i, j)",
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
