import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sign } from "./app_learn_js_lesson_function_sign.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_program_complete_hidden_write } from "./app_learn_js_program_complete_hidden_write.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sign_named() {
  arguments_assert(arguments, 0);
  ("sign written again with is_positive and is_negative as its conditions, so it reads: if n is positive, else if it is negative, otherwise. The one new piece is a function called inside an if's condition");
  ("2026-12-07, at the human's asking: code more like English and less like code. Not picked: changing the sign lesson itself, which would teach the three branches and the calls in conditions at once.");
  ("A set is four inputs, shuffled: two above 0, one below, and 0 itself. The wrong program moves each return one branch along, so it is wrong for every input. The wrong outputs are the other two of -1, 0 and 1.");
  ("The writing is a first draft by Claude 2026-12-07.");
  let inputs = [8, -6, 0, 2];
  function program_with(n, above_0, below_0, otherwise) {
    "is_positive and is_negative declared, then sign calling them in its conditions, then sign called inside console.log";
    let lines = [
      "function is_positive(n) {",
      "  return n > 0;",
      "}",
      "function is_negative(n) {",
      "  return n < 0;",
      "}",
      "function sign(n) {",
      "  if (is_positive(n)) {",
      "    return " + above_0 + ";",
      "  } else if (is_negative(n)) {",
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
    "sign remembered, then its conditions read as calls";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_function_sign,
      ["", "sign(n)", " returns ", "1", ", ", "-1", " or ", "0"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A condition can be a function call that returns ",
      "true",
      " or ",
      "false",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "if (is_positive(n))",
      " reads like English: if n is positive",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "sign(-3)",
      " the call ",
      "is_positive(-3)",
      " is ",
      "false",
      " and ",
      "is_negative(-3)",
      " is ",
      "true",
      ", so ",
      "return -1;",
      " runs and ",
      "-1",
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(-3);
    ("2026-12-08, at the human's asking: is_positive and is_negative are taught before, so they are left out of the complete program, as in the other lessons whose functions call earlier ones");
    app_learn_js_program_complete_hidden_write(box_program, code3);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Positive, negative or zero, in words",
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
