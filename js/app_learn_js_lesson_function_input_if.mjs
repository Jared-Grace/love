import { arguments_assert } from "./arguments_assert.mjs";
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
export function app_learn_js_lesson_function_input_if() {
  arguments_assert(arguments, 0);
  ("the sixth inputs lesson: an if inside the function checks the parameter, so size(7); size(20); writes out small and then big");
  ("2026-12-02, at the human's asking: the if lessons and the inputs lessons put together, as practice with inputs before return. Called twice, so the learner sees one body take both branches");
  ("A set is four questions, each pair once, shuffled; in two the first input is the small one. Reading backwards, the wrong program makes the two calls the other way round. The wrong outputs are each word written twice, for a learner who thinks n keeps the value of one call.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [7, 20],
    [15, 4],
    [3, 12],
    [30, 8],
  ];
  function program_with(first, second) {
    "size declared with the parameter n, then called with first and then with second";
    let lines = [
      "function size(n) {",
      "  if (n < 10) {",
      '    console.log("small");',
      "  } else {",
      '    console.log("big");',
      "  }",
      "}",
      "size(" + first + ");",
      "size(" + second + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair) {
    let first2 = list_get(pair, 0);
    let second2 = list_get(pair, 1);
    let code2 = program_with(first2, second2);
    return code2;
  }
  function wrong_programs_of(pair2) {
    "the two calls the other way round";
    let first3 = list_get(pair2, 0);
    let second3 = list_get(pair2, 1);
    let v = program_with(second3, first3);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair3) {
    "each word twice, as if n kept the value of one call";
    let small = list_join_newline(["small", "small"]);
    let big = list_join_newline(["big", "big"]);
    let outputs = [small, big];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "an if in the body can check the parameter, so each call can take a different branch";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The body of function ",
      "size",
      " has an ",
      "if",
      " that checks the parameter ",
      "n",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "size(5);",
      " the condition ",
      "n < 10",
      " is ",
      "true",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "size(14);",
      " the condition ",
      "n < 10",
      " is ",
      "false",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_with(5, 14);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "An if checks the input",
    "if (n < 10)",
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
