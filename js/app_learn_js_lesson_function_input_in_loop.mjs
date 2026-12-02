import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_get } from "./list_get.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_in_loop() {
  arguments_assert(arguments, 0);
  ("the fifteenth inputs lesson: greet is called in a loop over names, and each item is the input of one call");
  ("2026-12-02, agreed by the human as practice before return: a call inside a loop, with an item of an array as the input");
  ("A set is four questions, each array once, shuffled. Reading backwards, the wrong program has the names the other way round. The wrong output is the first greeting alone, as if the loop made one call.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let arrays = [
    ["Mary", "John"],
    ["Peter", "Ruth"],
    ["John", "Ruth", "Mary"],
    ["Paul", "Peter"],
  ];
  function program_of(items) {
    "greet and names declared, then greet called with each item of names";
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = [
      "function greet(name) {",
      '  console.log("Hello " + name);',
      "}",
      "let names = [" + joined + "];",
      "for (let i = 0; i < names.length; i++) {",
      "  greet(names[i]);",
      "}",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function wrong_programs_of(items2) {
    "the names the other way round";
    let turned = items2.slice();
    turned.reverse();
    let v = program_of(turned);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items3) {
    "the first greeting alone, as if the loop made one call";
    let first = list_get(items3, 0);
    let outputs = ["Hello " + first];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "a loop can call the function once for each item";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The loop calls ",
      "greet",
      " one time for each item of ",
      "names",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In the call ",
      "greet(names[i]);",
      " the input is the item ",
      "names[i]",
    ]);
    app_learn_js_div_cycle_code(box, [
      "When ",
      "i",
      " is ",
      "0",
      " the input is ",
      '"Ruth"',
    ]);
    app_learn_js_div_cycle_code(box, [
      "When ",
      "i",
      " is ",
      "1",
      " the input is ",
      '"Mary"',
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code2 = program_of(["Ruth", "Mary"]);
    let lines2 = text_split_newline(code2);
    let value = eval_console_log_lines(code2);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Call a function in a loop",
    "greet(names[i]);",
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
