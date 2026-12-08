import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_is_between } from "./app_learn_js_lesson_function_is_between.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_program_complete_hidden_write } from "./app_learn_js_program_complete_hidden_write.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_age_group() {
  arguments_assert(arguments, 0);
  ("age_group(age) returns child, teen or adult, with is_between as the condition of its if and its else if: a function call with three inputs inside an if, so the code reads: if age is between 0 and 12, else if it is between 13 and 19, otherwise");
  ("2026-12-08, at the human's asking: a call inside an if again, after even_or_odd, this time one with three inputs. Not picked: size_word(n) returning small, medium or large, whose limits would be the lesson's own choice rather than something the learner already knows, as they know when a teen is.");
  ("A set is four ages, shuffled: one child, two teens - one on the edge, 13 - and one adult. The wrong program moves each return one branch along, so it is wrong for every age. The wrong outputs are the other two words.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let ages = [7, 13, 17, 40];
  let words = ["child", "teen", "adult"];
  function program_with(age, returned) {
    "is_between declared, then age_group calling it in its conditions, then age_group called inside console.log";
    let lines = [
      "function is_between(n, low, high) {",
      "  return low <= n && n <= high;",
      "}",
      "function age_group(age) {",
      "  if (is_between(age, 0, 12)) {",
      "    return " + json_to(returned[0]) + ";",
      "  } else if (is_between(age, 13, 19)) {",
      "    return " + json_to(returned[1]) + ";",
      "  } else {",
      "    return " + json_to(returned[2]) + ";",
      "  }",
      "}",
      "console.log(age_group(" + age + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(age2) {
    let code2 = program_with(age2, words);
    return code2;
  }
  function wrong_programs_of(age3) {
    "each return moved one branch along";
    let v2 = words.slice(0, 1);
    let rotated = words.slice(1).concat(v2);
    let v = program_with(age3, rotated);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(age4) {
    "the other two words";
    let code4 = program_of(age4);
    let right = eval_console_log_lines(code4);
    function not_right(word) {
      let neq = not_equal(word, right);
      return neq;
    }
    let outputs = words.filter(not_right);
    return outputs;
  }
  function inputs_get() {
    "each age once, shuffled";
    let order = ages.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "is_between remembered, then read as a condition";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_function_is_between,
      ["", "is_between(n, low, high)", " returns ", "low <= n && n <= high"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "if (is_between(age, 13, 19))",
      " reads like English: if age is between 13 and 19",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "age_group(15)",
      " the call ",
      "is_between(15, 0, 12)",
      " is ",
      "false",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "is_between(15, 13, 19)",
      " is ",
      "true",
      ", so ",
      'return "teen";',
      " runs and ",
      '"teen"',
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(15);
    app_learn_js_program_complete_hidden_write(box_program, code3);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Child, teen or adult",
    "age_group(age)",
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
