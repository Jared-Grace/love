import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { modulo } from "./modulo.mjs";
import { subtract } from "./subtract.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sign } from "./app_learn_js_lesson_function_sign.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_grade() {
  arguments_assert(arguments, 0);
  ("grade(score) returns a letter from a chain of else ifs: A from 90, B from 80, C from 70, D from 60, otherwise F. The conditions are checked from the top and the first true one returns, so a lower test can be written as just score >= 80, with no upper end");
  ("2026-12-08, at the human's asking: after sign's three branches, more branches, returning words.");
  ("A set is five scores, one for each letter, shuffled. The first wrong program moves each return one branch along, so it is wrong for every score. The second checks score >= 60 first, the mistake of putting the conditions in the wrong order; it is offered only for a score of 70 or more, the scores it gets wrong. The wrong outputs come from those programs, and the letter before the right one when they give only one.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let scores = [95, 83, 71, 64, 40];
  let letters = ["A", "B", "C", "D", "F"];
  let limits = [90, 80, 70, 60];
  function program_with(score, limits_order, returned) {
    "grade declared with one condition per limit, in the order given, each returning its letter, then an else returning the last letter, then grade called inside console.log";
    let lines = ["function grade(score) {"];
    for (let index = 0; less_than(index, limits_order.length); index++) {
      let start = equal(index, 0) ? "  if (" : "  } else if (";
      lines.push(start + "score >= " + limits_order[index] + ") {");
      lines.push("    return " + json_to(returned[index]) + ";");
    }
    lines.push("  } else {");
    lines.push("    return " + json_to(returned[limits_order.length]) + ";");
    lines.push("  }");
    lines.push("}");
    lines.push("console.log(grade(" + score + "));");
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(score2) {
    let code2 = program_with(score2, limits, letters);
    return code2;
  }
  function program_rotated(score3) {
    "each return moved one branch along";
    let v = letters.slice(0, 1);
    let rotated = letters.slice(1).concat(v);
    let code3 = program_with(score3, limits, rotated);
    return code3;
  }
  function program_reversed(score4) {
    "the conditions checked from the lowest up, each still returning its own letter";
    let limits_reversed = limits.slice().reverse();
    let returned = letters.slice(0, 4).reverse().concat(["F"]);
    let code4 = program_with(score4, limits_reversed, returned);
    return code4;
  }
  function wrong_programs_of(score5) {
    let v2 = program_rotated(score5);
    let programs = [v2];
    if (greater_than_equal(score5, 70)) {
      let v3 = program_reversed(score5);
      programs.push(v3);
    }
    return programs;
  }
  function wrong_outputs_of(score6) {
    "what the wrong programs write out, and the letter before the right one, two of them, none the right letter";
    let code6 = program_of(score6);
    let right = eval_console_log_lines(code6);
    let index_right = letters.indexOf(right);
    let left = subtract(index_right + letters.length, 1);
    let before = letters[modulo(left, letters.length)];
    let code7 = program_rotated(score6);
    let text = eval_console_log_lines(code7);
    let code8 = program_reversed(score6);
    let text2 = eval_console_log_lines(code8);
    let candidates = [text, text2, before];
    let outputs = [];
    for (let candidate of candidates) {
      if (not_equal(candidate, right) && not(outputs.includes(candidate))) {
        outputs.push(candidate);
      }
    }
    let r = outputs.slice(0, 2);
    return r;
  }
  function inputs_get() {
    "each score once, shuffled";
    let order = scores.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "sign's own returns remembered, then the chain read from the top";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_function_sign,
      ["each branch of a function can have its own ", "return"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The conditions are checked from the top, and the first ",
      "true",
      " one returns",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "grade(85)",
      " the condition ",
      "85 >= 90",
      " is ",
      "false",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "85 >= 80",
      " is ",
      "true",
      ", so ",
      'return "B";',
      " runs and ",
      '"B"',
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code5 = program_of(85);
    let lines2 = text_split_newline(code5);
    let value = eval_console_log_lines(code5);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Letter grade",
    "grade(score)",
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
