import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { not_equal } from "./not_equal.mjs";
import { json_to } from "./json_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_lesson_for_fizz_buzz } from "./app_learn_js_lesson_for_fizz_buzz.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_fizz_buzz() {
  arguments_assert(arguments, 0);
  ('FizzBuzz for one number: fizz_buzz(n) returns "FizzBuzz" when n divides by 3 and by 5, else "Fizz" when it divides by 3, else "Buzz" when it divides by 5, else n - the FizzBuzz lesson written again as a function, with the loop left out');
  ("2026-12-09, at the human's asking: the loop lessons wait, so FizzBuzz comes in as a function with no loop, only the else if chain its lesson teaches. The test for both goes first, with &&, as in the lesson. The loop comes back later, calling this function.");
  ("A set is four inputs, shuffled: one that divides by 15, one by 3 only, one by 5 only, and one by neither. The wrong program moves each return one branch along, as sign's and digits' do, so it is wrong for every input whichever branch runs. Not picked: the test for both put last, the mistake the lesson is about, which only differs on a multiple of 15. The wrong outputs are the other three of FizzBuzz, Fizz, Buzz and the number.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let inputs = [15, 9, 10, 7];
  function program_with(n, both, three, five, otherwise) {
    "fizz_buzz declared with a return in each of its four branches, then called inside console.log";
    let lines = [
      "function fizz_buzz(n) {",
      "  if (n % 3 === 0 && n % 5 === 0) {",
      "    return " + both + ";",
      "  } else if (n % 3 === 0) {",
      "    return " + three + ";",
      "  } else if (n % 5 === 0) {",
      "    return " + five + ";",
      "  } else {",
      "    return " + otherwise + ";",
      "  }",
      "}",
      "console.log(fizz_buzz(" + n + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, '"FizzBuzz"', '"Fizz"', '"Buzz"', "n");
    return code2;
  }
  function wrong_programs_of(n3) {
    "each return moved one branch along";
    let v = program_with(n3, '"Fizz"', '"Buzz"', "n", '"FizzBuzz"');
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "the other three of FizzBuzz, Fizz, Buzz and the number";
    let code4 = program_of(n4);
    let right = eval_console_log_lines(code4);
    function lambda(output) {
      let neq = not_equal(output, right);
      return neq;
    }
    let json = json_to(n4);
    let outputs = ["FizzBuzz", "Fizz", "Buzz", json].filter(lambda);
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "FizzBuzz remembered, then the loop left out so the function answers for one number";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_for_fizz_buzz,
      [
        "the test for both goes first, so ",
        "15",
        " writes out ",
        "FizzBuzz",
        " and not ",
        "Fizz",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The loop is left out: ",
      "fizz_buzz(n)",
      " answers for one number, and ",
      "return",
      " gives back the word",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "fizz_buzz(7)",
      " is ",
      "7",
      ", because ",
      "7",
      " divides by neither ",
      "3",
      " nor ",
      "5",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(5);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Fizz or Buzz?",
    "fizz_buzz(n)",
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
