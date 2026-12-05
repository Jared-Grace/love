import { arguments_assert } from "./arguments_assert.mjs";
import { list_first } from "./list_first.mjs";
import { js_operator_percent_symbol } from "./js_operator_percent_symbol.mjs";
import { js_operator_division_symbol } from "./js_operator_division_symbol.mjs";
import { js_code_binary_spaced_nb } from "./js_code_binary_spaced_nb.mjs";
import { js_code_math_floor_name } from "./js_code_math_floor_name.mjs";
import { js_code_call_args } from "./js_code_call_args.mjs";
import { js_code_let_statement } from "./js_code_let_statement.mjs";
import { app_learn_js_lesson_statement_name_swap_program } from "./app_learn_js_lesson_statement_name_swap_program.mjs";
import { list_shuffle_take } from "./list_shuffle_take.mjs";
import { app_learn_js_lesson_statement_formula } from "./app_learn_js_lesson_statement_formula.mjs";
import { app_learn_js_lesson_statement_name_digit_rest } from "./app_learn_js_lesson_statement_name_digit_rest.mjs";
import { app_learn_js_explain_container_next } from "./app_learn_js_explain_container_next.mjs";
export function app_learn_js_lesson_statement_name_digit_second_last() {
  arguments_assert(arguments, 0);
  ("a number's second-last digit: let rest = Math.floor(n / 10); let second_last = rest % 10; - the two digit lessons before it, used one after the other");
  ("2026-12-05, at the human's asking: put straight after All but the last digit, so the function lessons that later find the second-last digit and add the last two digits have an earlier lesson to point back to.");
  ("It reminds All but the last digit, whose line is its first line; its second line is the last-digit lesson's line used on rest. The writing starts from 123, the numbers the two lessons before it use.");
  ("No answer is 0, and the five answers differ.");
  ("The writing is a first draft by Claude 2026-12-05.");
  let names = ["n"];
  let n = list_first(names);
  let ten = "10";
  let rest = "rest";
  let second_last = "second_last";
  let percent = js_operator_percent_symbol();
  let slash = js_operator_division_symbol();
  let divided = js_code_binary_spaced_nb(n, slash, ten);
  let floor_name = js_code_math_floor_name();
  let rounded = js_code_call_args(floor_name, [divided]);
  let line_rest = js_code_let_statement(rest, rounded);
  let left_over = js_code_binary_spaced_nb(rest, percent, ten);
  let line_second = js_code_let_statement(second_last, left_over);
  let step = {
    middle: [line_rest, line_second],
    logged: [second_last],
  };
  let remember_lines = app_learn_js_lesson_statement_name_swap_program(
    [[n, 123]],
    [line_rest],
    [rest],
  );
  function values_get() {
    "four of the five, in a fresh order each screen";
    let candidates = [[472], [935], [281], [3614], [757]];
    let taken = list_shuffle_take(candidates, 4);
    return taken;
  }
  let rest_value = js_code_binary_spaced_nb("12", percent, ten);
  let lesson = app_learn_js_lesson_statement_formula({
    words: "The second-last digit",
    title_code: line_second,
    names,
    values_get,
    example_values: [123],
    step,
    remember_lesson: app_learn_js_lesson_statement_name_digit_rest,
    remember_parts: ["we can get all but the last digit:"],
    remember_lines,
    explain: [
      ["Suppose we want the second-last digit of ", "123", ", which is ", "2"],
      ["First, all but the last digit: ", line_rest],
      ["For ", "123", " that gives ", "rest", " the value ", "12"],
      app_learn_js_explain_container_next,
      ["Now the ", "2", " is the last digit of ", "12"],
      ["So we take the last digit of ", "rest", ": ", line_second],
      ["", rest_value, " is ", "2"],
    ],
    decoys: null,
    example_pointers: null,
    steps: true,
  });
  return lesson;
}
