import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { modulo } from "./modulo.mjs";
import { equal } from "./equal.mjs";
import { multiply } from "./multiply.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_lesson_if_halve_or_triple } from "./app_learn_js_lesson_if_halve_or_triple.mjs";
import { app_learn_js_lesson_function_halve_even } from "./app_learn_js_lesson_function_halve_even.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_next_step() {
  arguments_assert(arguments, 0);
  ("a function with an if and an else in its body that calls a function: next_step(n) halves n when is_even(n) is true, and otherwise triples it and adds 1, then returns n, the Halve or triple lesson written again as a function");
  ("2026-12-09, at the human's asking: the second of three if lessons written as functions, right after halve_even, whose body it is with an else added. The body is the if lesson's own if and else, with n % 2 === 0 asked through is_even.");
  ("A set is four inputs, two even and two odd, shuffled. The wrong program turns the test round, if (!is_even(n)), so it halves the odd numbers and triples the even ones, wrong for every input. The other wrong output is n unchanged for an even number, as if the if did nothing, and the two lines of the else the other way round for an odd one, n += 1; then n *= 3;, which the if lessons showed give a different number. Both differ from the answer and from the wrong program for every input.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let inputs = [7, 8, 6, 5];
  function program_with(n, test) {
    "is_even declared, then next_step with its if asking test, then called inside console.log";
    let lines = [
      "function is_even(n) {",
      "  return n % 2 === 0;",
      "}",
      "function next_step(n) {",
      "  if (" + test + ") {",
      "    n /= 2;",
      "  } else {",
      "    n *= 3;",
      "    n += 1;",
      "  }",
      "  return n;",
      "}",
      "console.log(next_step(" + n + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, "is_even(n)");
    return code2;
  }
  function wrong_programs_of(n3) {
    "the test turned round, so the odd numbers are halved and the even ones tripled";
    let v = program_with(n3, "!is_even(n)");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "n unchanged when even; the else's two lines the other way round when odd";
    let left = modulo(n4, 2);
    let even = equal(left, 0);
    let wrong = multiply(n4 + 1, 3);
    if (even) {
      wrong = n4;
    }
    let outputs = ["" + wrong];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the halve-or-triple if remembered, and halve_even, then the else added inside the function";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_if_halve_or_triple,
      ["an odd ", "n", " is tripled and then has ", "1", " added"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_halve_even,
      [
        "",
        "halve_even(n)",
        " halves ",
        "n",
        " when ",
        "is_even(n)",
        " is ",
        "true",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "This function is ",
      "halve_even",
      " with an ",
      "else",
      " added",
    ]);
    app_learn_js_div_cycle_code(box, [
      "When ",
      "n",
      " is odd, the ",
      "else",
      " runs: ",
      "n *= 3;",
      " then ",
      "n += 1;",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(3);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Halve or triple",
    "next_step(n)",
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
