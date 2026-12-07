import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_else_if_else } from "./app_learn_js_lesson_else_if_else.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sign() {
  arguments_assert(arguments, 0);
  ("a function with three returns: sign(n) returns 1 when n is above 0, -1 when it is below 0, and 0 otherwise - an if, an else if and an else, each with its own return");
  ("2026-12-07, at the human's asking: the function lessons had returns in an if and an else, never in three branches");
  ("A set is four inputs, shuffled: two above 0, one below, and 0 itself, so each branch is met. The wrong program moves each return one branch along, so it is wrong for every input, whichever branch runs. The wrong outputs are the other two of -1, 0 and 1.");
  ("The writing is a first draft by Claude 2026-12-07.");
  let inputs = [6, -4, 0, 9];
  function program_with(n, above_0, below_0, otherwise) {
    "sign declared with a return in each of its three branches, then called inside console.log";
    let lines = [
      "function sign(n) {",
      "  if (n > 0) {",
      "    return " + above_0 + ";",
      "  } else if (n < 0) {",
      "    return " + below_0 + ";",
      "  } else {",
      "    return " + otherwise + ";",
      "  }",
      "}",
      "console.log(sign(" + n + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, "1", "-1", "0");
    return code2;
  }
  function wrong_programs_of(n3) {
    "each return moved one branch along";
    let v = program_with(n3, "0", "1", "-1");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "the other two of -1, 0 and 1";
    let code4 = program_of(n4);
    let right = eval_console_log_lines(code4);
    let all = ["-1", "0", "1"];
    function not_right(output) {
      let neq = not_equal(output, right);
      return neq;
    }
    let outputs = all.filter(not_right);
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "else remembered, then each of the three returns met once";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_else_if_else,
      [
        "",
        "else { ... }",
        " runs when neither the ",
        "if",
        " nor the ",
        "else if",
        " condition is true",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "Each branch of a function can have its own return",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "sign(5)",
      " the condition ",
      "5 > 0",
      " is ",
      "true",
      ", so ",
      "return 1;",
      " runs and ",
      "1",
      " is returned",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "sign(-3)",
      " the condition ",
      "-3 > 0",
      " is ",
      "false",
      " and ",
      "-3 < 0",
      " is ",
      "true",
      ", so ",
      "return -1;",
      " runs and ",
      "-1",
      " is returned",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "sign(0)",
      " both ",
      "0 > 0",
      " and ",
      "0 < 0",
      " are ",
      "false",
      ", so ",
      "return 0;",
      " runs and ",
      "0",
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(-3);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Positive, negative or zero",
    "sign(n)",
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
