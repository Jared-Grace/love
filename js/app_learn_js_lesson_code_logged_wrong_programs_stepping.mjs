import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { not_equal } from "./not_equal.mjs";
import { app_learn_js_code_known_set } from "./app_learn_js_code_known_set.mjs";
import { app_learn_js_code_known_with } from "./app_learn_js_code_known_with.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_batch_question_answer_fns } from "./app_learn_js_batch_question_answer_fns.mjs";
import { assert } from "./assert.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_without } from "./list_without.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_unique } from "./list_unique.mjs";
import { app_learn_js_lesson_code_logged } from "./app_learn_js_lesson_code_logged.mjs";
import { html_text_set_code_dark_lines } from "./html_text_set_code_dark_lines.mjs";
import { app_learn_js_lesson_inputs_remembered_attach } from "./app_learn_js_lesson_inputs_remembered_attach.mjs";
import { list_first } from "./list_first.mjs";
import { list_second } from "./list_second.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_lesson_code_logged_wrong_programs_stepping(
  params,
  steps,
) {
  arguments_assert(arguments, 2);
  ("steps: whether the program can be stepped through line by line; false for a program the tracer cannot read, such as one holding an object");
  ("a lesson of multi-line programs that write out, whose wrong answers come from wrong programs: the forwards quiz offers what each wrong program writes out, and the backwards quiz offers each wrong program that writes out something other than the answer. Shared by the number lessons of 2026-11-21 (divisors, perfect numbers, primes, Fibonacci, digits, the digit total and Collatz), which differ only in their programs, their wrong programs and their screen above.");
  ("params: name_id and above, as every lesson has; inputs_get, handing back the list of inputs one set of questions is made from; program_of, the right program for one input; wrong_programs_of, the wrong programs for one input; wrong_outputs_of, more wrong answers for the forwards quiz that no single program writes out, often none.");
  ("Each program is remembered with the input it was made from, so the wrong programs are made from the same input rather than read back off the code.");
  let name_id = property_get(params, "name_id");
  let above = property_get(params, "above");
  let inputs_get = property_get(params, "inputs_get");
  let program_of = property_get(params, "program_of");
  let wrong_programs_of = property_get(params, "wrong_programs_of");
  let wrong_outputs_of = property_get(params, "wrong_outputs_of");
  ("2026-12-11, at the human's asking, for bubble sort: known, the functions taught before, as code, that each program calls without showing them; empty for a lesson whose programs show all they call. Every program made here is remembered with them, so wherever it is run they run first, and wherever it is shown they are not");
  let known_code = property_get_or(params, "known", "");
  function known_remember(code4) {
    if (not_equal(known_code, "")) {
      app_learn_js_code_known_set(code4, known_code);
    }
  }
  function wrong_programs_known_of(input5) {
    let wrong_programs = wrong_programs_of(input5);
    for (let wrong_program of wrong_programs) {
      known_remember(wrong_program);
    }
    return wrong_programs;
  }
  function run(code5) {
    let code6 = app_learn_js_code_known_with(code5);
    let output = eval_console_log_lines(code6);
    return output;
  }
  let input_by_code = new Map();
  function batch_get() {
    let inputs = inputs_get();
    function code_of(input) {
      let code = program_of(input);
      known_remember(code);
      wrong_programs_known_of(input);
      input_by_code.set(code, input);
      return code;
    }
    let codes = list_map(inputs, code_of);
    return codes;
  }
  let batch = app_learn_js_batch_question_answer_fns(batch_get, run);
  function input_of(code2) {
    let known = input_by_code.has(code2);
    assert(known);
    let input2 = input_by_code.get(code2);
    return input2;
  }
  function not_empty(text) {
    let ne = not_equal(text, "");
    return ne;
  }
  function decoys(question, answer) {
    "what each wrong program writes out, then the other wrong answers; each once, never the answer, never nothing";
    let input3 = input_of(question);
    let programs = wrong_programs_known_of(input3);
    let outputs = list_map(programs, run);
    let extra = wrong_outputs_of(input3);
    let candidates = list_concat(outputs, extra);
    let found = list_without(candidates, answer);
    let written = list_filter(found, not_empty);
    let once = list_unique(written);
    return once;
  }
  function backwards_decoys(question, answer) {
    "each wrong program that writes out something other than the answer";
    let input4 = input_of(answer);
    let programs2 = wrong_programs_known_of(input4);
    let out_answer = run(answer);
    function differs(code3) {
      let out = run(code3);
      let ne2 = not_equal(out, out_answer);
      return ne2;
    }
    let kept = list_filter(programs2, differs);
    let once2 = list_unique(kept);
    return once2;
  }
  let lesson = app_learn_js_lesson_code_logged({
    above,
    name_id,
    batch_get: batch,
    example_count: 2,
    on_question: html_text_set_code_dark_lines,
    unscramble: false,
    lines: true,
    steps,
    decoys,
    backwards_decoys,
    quiz_backwards_answer_count_override: null,
    forwards_answer_count_override: null,
  });
  ("2026-11-28, at the human's asking: a review rebuilds a question with a fresh copy of this lesson, which never made that program and so does not remember its input. So the review is handed the inputs of the programs it saves, and hands them back when it rebuilds - review 355 threw on a fizz buzz question before this");
  app_learn_js_lesson_inputs_remembered_attach(lesson, input_by_code);
  ("2026-12-11: a review's fresh copy never made its programs, so each program handed back, and its wrong programs, are remembered with the functions taught before as well");
  let inputs_restore_plain = property_get(lesson, "inputs_restore");
  function inputs_restore_known(pairs) {
    inputs_restore_plain(pairs);
    for (let pair of pairs) {
      let first = list_first(pair);
      known_remember(first);
      let second = list_second(pair);
      wrong_programs_known_of(second);
    }
  }
  property_set(lesson, "inputs_restore", inputs_restore_known);
  return lesson;
}
