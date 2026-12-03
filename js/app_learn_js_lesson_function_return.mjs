import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_return() {
  arguments_assert(arguments, 0);
  ("the first return lesson: console.log(double(5)); writes out 10, since double(5) is called, its return gives 10 back, and 10 takes the place of the call");
  ("2026-12-02, at the human's asking, the design theirs: the learner solves what is after return, then returns it to the call, and sees the value go there in place of the call");
  ("A set is four questions, each number once, shuffled. No number is 2, since 2 + 2 and 2 * 2 are the same. Reading backwards, the wrong program returns n without doubling it. The wrong outputs are the number not doubled, and what is after return unsolved.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let inputs = [3, 4, 5, 6];
  function program_with(input, returned) {
    "double declared with the parameter n, returning what is written, then called inside console.log";
    let lines = [
      "function double(n) {",
      "  return " + returned + ";",
      "}",
      "console.log(double(" + input + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "n * 2");
    return code2;
  }
  function wrong_programs_of(input3) {
    "the number given back as it came in";
    let v = program_with(input3, "n");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the number not doubled; and what is after return, unsolved";
    let t = text_to(input4);
    let outputs = [t, t + " * 2"];
    return outputs;
  }
  function inputs_get() {
    "each number once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "return gives a value back, and the value takes the place of the call";
    "2026-12-03: the opening, down to Here's the double function, is the human's own words";
    let box_why = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_why, [
      "We used parameters to pass inputs into a function",
    ]);
    app_learn_js_div_cycle_code(box_why, [
      "How can we get values out of a function?",
    ]);
    app_learn_js_div_cycle_code(box_why, [
      "We use ",
      "return",
      " to get a value back from a function",
    ]);
    app_learn_js_div_cycle_code(box_why, [
      "After a function is called, the value that was returned is substituted where the function call was",
    ]);
    app_learn_js_div_cycle_code(box_why, [
      "Just like ",
      "3 * 2",
      " gets substituted as ",
      "6",
      ", ",
      "double(3)",
      " could get substituted as ",
      "6",
      " as well",
    ]);
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "Here's the ",
      "double",
      " function below step-by-step:",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "console.log(double(7));",
      " the call is ",
      "double(7)",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The parameter ",
      "n",
      " is given the value ",
      "7",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "return n * 2;",
      " solves ",
      "7 * 2",
      " and gives back ",
      "14",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "14",
      " takes the place of the call, so the line becomes ",
      "console.log(14);",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(7);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return a value",
    "return n * 2;",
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
