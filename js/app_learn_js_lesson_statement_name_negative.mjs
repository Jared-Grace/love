import { arguments_assert } from "./arguments_assert.mjs";
import { js_operator_minus_symbol } from "./js_operator_minus_symbol.mjs";
import { app_learn_js_lesson_statement_name_value_name } from "./app_learn_js_lesson_statement_name_value_name.mjs";
import { js_code_negation } from "./js_code_negation.mjs";
import { app_learn_js_lesson_statement_names_binary_answer_lines } from "./app_learn_js_lesson_statement_names_binary_answer_lines.mjs";
import { list_first } from "./list_first.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { js_code_let_statement } from "./js_code_let_statement.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle_take_map } from "./list_shuffle_take_map.mjs";
import { app_learn_js_batch_question_answer_fns } from "./app_learn_js_batch_question_answer_fns.mjs";
import { eval_console_log_to_list } from "./eval_console_log_to_list.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_operators_minus } from "./app_learn_js_lesson_operators_minus.mjs";
import { js_code_console_log_statement } from "./js_code_console_log_statement.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_lesson_code_logged } from "./app_learn_js_lesson_code_logged.mjs";
import { html_text_set_code_dark_lines } from "./html_text_set_code_dark_lines.mjs";
export function app_learn_js_lesson_statement_name_negative() {
  arguments_assert(arguments, 0);
  ("minus before a name: let a = 4; let opposite = -a; console.log(opposite); writes out -4, and when a holds a negative number it writes out a positive one");
  ("2026-12-04, at the human's asking, so that abs(n) can return -n rather than 0 - n. The minus lesson already says a minus can make a number negative and that then there is only a number on its right side, so that lesson is the reminder and the one new idea is a name standing where the number stood.");
  ("The same screen as The opposite of a name, with - in place of !. Two of the four numbers are negative, because minus before a negative number giving a positive one is exactly what abs needs, and it is said in a sentence of its own rather than left for the learner to find. The four numbers have different sizes, so no two answers are the same and no answer is another program's number.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let symbol = js_operator_minus_symbol();
  let name = app_learn_js_lesson_statement_name_value_name();
  let asked = js_code_negation(name);
  let answer_lines = app_learn_js_lesson_statement_names_binary_answer_lines(
    asked,
    "opposite",
  );
  let title_line = list_first(answer_lines);
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Minus before a name",
    title_line,
  );
  function program_of(value) {
    "the lines that give a number the name, give minus that name a name, and write that out";
    let held = js_code_let_statement(name, value);
    let lines = list_concat([held], answer_lines);
    let code = list_join_newline(lines);
    return code;
  }
  function programs_get() {
    "two positive and two negative numbers, all of different sizes, in a fresh order each screen";
    let codes = list_shuffle_take_map([4, 7, -2, -9], 4, program_of);
    return codes;
  }
  let batch = app_learn_js_batch_question_answer_fns(
    programs_get,
    eval_console_log_to_list,
  );
  function above(root, context) {
    "minus before a number remembered, then minus before a name, then minus before a name holding a negative number";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_operators_minus,
      ["", symbol, " before a number makes it negative:"],
    );
    let code2 = js_code_negation("5");
    let logged_value = js_code_console_log_statement(code2);
    app_learn_js_code_lines_writes_out(box_remember, [logged_value], "-5");
    let box_name = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_name, [
      "We can also use ",
      symbol,
      " before a name (like ",
      asked,
      "):",
    ]);
    let held = js_code_let_statement(name, 5);
    let lines_name = list_concat([held], answer_lines);
    app_learn_js_code_lines_writes_out(box_name, lines_name, "-5");
    let box_negative = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_negative, [
      "If the name holds a negative number, ",
      symbol,
      " before it gives a positive number:",
    ]);
    let held_negative = js_code_let_statement(name, -5);
    let lines_negative = list_concat([held_negative], answer_lines);
    app_learn_js_code_lines_writes_out(box_negative, lines_negative, "5");
  }
  let lesson = app_learn_js_lesson_code_logged({
    steps: true,
    above,
    name_id,
    batch_get: batch,
    example_count: 1,
    on_question: html_text_set_code_dark_lines,
    unscramble: false,
    lines: true,
    quiz_backwards_answer_count_override: null,
    forwards_answer_count_override: null,
  });
  return lesson;
}
