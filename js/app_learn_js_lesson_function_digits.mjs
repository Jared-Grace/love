import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_lesson_else_if_order } from "./app_learn_js_lesson_else_if_order.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_digits() {
  arguments_assert(arguments, 0);
  ("a function with three returns asked in order: digits(n) returns 1 when n < 10, else 2 when n < 100, else 3 - how many digits a number below 1000 has, the Checks in order lesson written again as a function");
  ("2026-12-09, at the human's asking: the third of three if lessons written as functions, in course order. The checks are the lesson's own n < 10 then n < 100, and the first one that is true wins, so 5 gives 1 though 5 < 100 is true too.");
  ("A set is four inputs, shuffled: one below 10, one from 10 to 99, one from 100 to 999, and one more below 10, none at a boundary, as the lesson's are. Only numbers below 1000 are asked, since the function says 3 for every number from 100 up. The wrong program moves each return one branch along, as sign's does, so it is wrong for every input whichever branch runs. Not picked: the two checks the other way round, the mistake the lesson is about, which only differs below 10. The wrong outputs are the other two of 1, 2 and 3.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let inputs = [7, 42, 365, 3];
  function program_with(n, below_, below_100, otherwise) {
    "digits declared with a return in each of its three branches, then called inside console.log";
    let lines = [
      "function digits(n) {",
      "  if (n < 10) {",
      "    return " + below_ + ";",
      "  } else if (n < 100) {",
      "    return " + below_100 + ";",
      "  } else {",
      "    return " + otherwise + ";",
      "  }",
      "}",
      "console.log(digits(" + n + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, "1", "2", "3");
    return code2;
  }
  function wrong_programs_of(n3) {
    "each return moved one branch along";
    let v = program_with(n3, "3", "1", "2");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "the other two of 1, 2 and 3";
    let code4 = program_of(n4);
    let right = eval_console_log_lines(code4);
    function lambda(output) {
      let neq = not_equal(output, right);
      return neq;
    }
    let outputs = ["1", "2", "3"].filter(lambda);
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "checks in order remembered, then each check returning its count of digits";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_else_if_order,
      [
        "the checks are asked in order, and the first one that is ",
        "true",
        " wins",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A number below ",
      "10",
      " has ",
      "1",
      " digit, and a number below ",
      "100",
      " has ",
      "2",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "5 < 100",
      " is ",
      "true",
      ", but ",
      "5 < 10",
      " is asked first, so ",
      "digits(5)",
      " is ",
      "1",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(58);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "How many digits?",
    "digits(n)",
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
