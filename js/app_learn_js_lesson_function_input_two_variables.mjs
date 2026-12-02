import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_two_variables() {
  arguments_assert(arguments, 0);
  ("the tenth inputs lesson: greet(who, place); has two variables as its inputs, each solved first, then given to the parameters in order");
  ("2026-12-02, at the human's asking for enough function practice before a new function idea: A variable as the input and Two inputs put together");
  ("A set is four questions, each pair once, shuffled. Reading backwards, the wrong program gives the two variables the other way round. The wrong output greets the names of the variables themselves.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    ["Lydia", "Thyatira"],
    ["Amos", "Tekoa"],
    ["Philip", "Bethsaida"],
    ["Jason", "Thessalonica"],
  ];
  function program_with(pair, inputs) {
    "greet declared with two parameters, the pair kept in who and place, then greet called with inputs written in the call";
    let first = list_get(pair, 0);
    let second = list_get(pair, 1);
    let lines = [
      "function greet(name, town) {",
      '  console.log("Greetings, " + name + " of " + town + "!");',
      "}",
      "let who = " + json_to(first) + ";",
      "let place = " + json_to(second) + ";",
      "greet(" + inputs + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "who, place");
    return code2;
  }
  function wrong_programs_of(pair3) {
    "the two variables the other way round";
    let v = program_with(pair3, "place, who");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "the names of the variables greeted, as if the names themselves went in";
    let outputs = ["Greetings, who of place!"];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "two variables can be the inputs, each solved first, then given to the parameters in order";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "greet(who, place);",
      " the inputs are the variables ",
      "who",
      " and ",
      "place",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "who",
      " is solved first, to ",
      '"Ruth"',
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "place",
      " is solved, to ",
      '"Moab"',
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then the parameter ",
      "name",
      " is given ",
      '"Ruth"',
      " and the parameter ",
      "town",
      " is given ",
      '"Moab"',
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["Ruth", "Moab"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Two variables as the inputs",
    "greet(who, place);",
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
