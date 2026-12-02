import { arguments_assert } from "./arguments_assert.mjs";
import { fruits_of_the_spirit } from "./fruits_of_the_spirit.mjs";
import { list_first } from "./list_first.mjs";
import { app_learn_js_word_console_log_statement } from "./app_learn_js_word_console_log_statement.mjs";
import { js_code_if_lines } from "./js_code_if_lines.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_shuffle_take_map } from "./list_shuffle_take_map.mjs";
import { app_learn_js_batch_question_answer_fns } from "./app_learn_js_batch_question_answer_fns.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_string_code } from "./app_learn_js_string_code.mjs";
import { text_replace } from "./text_replace.mjs";
import { text_includes } from "./text_includes.mjs";
import { not } from "./not.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_functions_console_log_string } from "./app_learn_js_lesson_functions_console_log_string.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { js_keyword_if } from "./js_keyword_if.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { js_code_parenthesis_left } from "./js_code_parenthesis_left.mjs";
import { js_code_parenthesis_right } from "./js_code_parenthesis_right.mjs";
import { js_code_brace_left } from "./js_code_brace_left.mjs";
import { js_code_brace_right } from "./js_code_brace_right.mjs";
import { app_learn_js_definition_term } from "./app_learn_js_definition_term.mjs";
import { app_learn_js_cycle_code } from "./app_learn_js_cycle_code.mjs";
import { app_learn_js_lesson_statement_title_name_id_dots } from "./app_learn_js_lesson_statement_title_name_id_dots.mjs";
import { app_learn_js_lesson_code_logged } from "./app_learn_js_lesson_code_logged.mjs";
import { html_text_set_code_dark_lines } from "./html_text_set_code_dark_lines.mjs";
export function app_learn_js_lesson_if_true() {
  arguments_assert(arguments, 0);
  ('the first if: if (true) { console.log("joy"); } writes out joy, the same as the line inside it would alone');
  ("The first lesson of the if stage, in the roadmap the human gave on 2026-10-07: expressions, statements, if then else, looping, functions, each as easy as it can be made. The human's plan is three lessons - if (true) writes out, if (false) writes out nothing, then if with a name that may hold either - and this is the first. Between the second and the name, a comparison inside the parentheses, if (2 < 3), was added on the human's word, because it is one line and the learner has already worked 2 < 3 out inside console.log.");
  ("The only new thing is the if around a line. The line inside is console.log of a string, which the learner already has, and true is a value they have already written by hand. So the whole screen is the shape if (...) { ... } and the fact that, given true, the line inside runs.");
  ("A string is written out rather than a number. Strings and writing them out are both already taught, and a written-out word cannot be mistaken for the answer to a sum. The words are the fruits of the Spirit, the source the strings lessons drew from.");
  ("The program is not unscrambled whole, for the reason the two-line lessons give: the tokens a program is taken apart into carry no line breaks, so a program on three lines would be built back as one. It is built a line at a time instead, as those lessons do: the lines put in order, and the missing line built. The first draft left both off, copying only half of that rule; a learner asked to code it, 2026-10-07.");
  ("Filed under Statements, because in JavaScript an if is a statement. Not picked: a category of its own named for branching, a word the learner has not met; a category can be added when there is more than one kind of if to file.");
  ("The writing is a first draft by Claude 2026-10-07.");
  let fruits = fruits_of_the_spirit();
  let shown = list_first(fruits);
  function program_lines(word) {
    "the if around the line that writes the word out";
    let statement = app_learn_js_word_console_log_statement(word);
    let lines = js_code_if_lines("true", statement);
    return lines;
  }
  function program_of(word) {
    "the if program as one piece of code, its lines joined";
    let lines = program_lines(word);
    let code = list_join_newline(lines);
    return code;
  }
  function batch_get() {
    "four programs, each writing out a different word, none of them the word the boxes above show";
    function other(word) {
      let o = not_equal(word, shown);
      return o;
    }
    let rest = list_filter(fruits, other);
    let codes = list_shuffle_take_map(rest, 4, program_of);
    return codes;
  }
  let batch = app_learn_js_batch_question_answer_fns(
    batch_get,
    eval_console_log_lines,
  );
  function decoys(question, answer) {
    "true, as if the if wrote out the value inside its parentheses: it stands in the code beside the word written out, so the right answer can no longer be picked as the one word on the screen";
    "2026-11-01, when the step-by-step quiz joined this lesson and the gate over quizzes passable by reading found this one: every right answer was the only word in the code. Not picked: if (true) written whole, which no line writes out; and nothing at all, which is the next lesson's answer and is not yet shown here.";
    "2026-11-03: the other two wrong answers hold the word on the screen too. One is the word with its quote marks kept, the mistake the strings lesson is about. The other is true and then the word, as if the if wrote out its value and then ran the line. Filled from the other questions they held other words, so the one button with the word on the screen was still the answer, whenever true was turned down.";
    let quoted = app_learn_js_string_code(answer);
    let both = list_join_newline(["true", answer]);
    let found = ["true", quoted, both];
    return found;
  }
  function backwards_decoys(question, answer) {
    "the same program with false in place of true: it holds the very word the screen shows, so it can only be turned down by reading the value inside the parentheses";
    "Asked for by the human 2026-10-26, after the programs borrowed from the other questions were found to write out other words, so the right one could be picked by spotting the word. False is not taught until the next lesson, but the screen above says the lines inside run when the value is true, so turning it down is one step from what is shown. Not picked: the word written without quotes, which asks about strings rather than about the if; and no decoy at all, which left a choice that gives itself away.";
    let swapped = text_replace(answer, "(true)", "(false)");
    let found = [swapped];
    return found;
  }
  function backwards_wrong_say(question, answer, choice) {
    "said when the learner picks the program with false in it: why it writes out nothing, in the words the screen above already uses for the if. Asked for by the human 2026-10-26";
    let b = text_includes(choice, "(false)");
    if (not(b)) {
      return null;
    }
    let r = [
      "Remember: the value inside ",
      "( )",
      " is false, so the lines inside ",
      "{ }",
      " do not run",
    ];
    return r;
  }
  function above(root, context) {
    "the line the learner knows, then the same line inside an if, writing out the same word";
    let statement = app_learn_js_word_console_log_statement(shown);
    let box_one = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_one,
      context,
      app_learn_js_lesson_functions_console_log_string,
      ["a line can write out a string:"],
    );
    app_learn_js_code_lines_writes_out(box_one, [statement], shown);
    let box_two = app_learn_js_container_light_blue(root);
    let keyword = js_keyword_if();
    app_learn_js_div_cycle_code(box_two, [
      "We can put ",
      statement,
      " inside an ",
      keyword,
      ":",
    ]);
    let lines = program_lines(shown);
    app_learn_js_code_lines_writes_out(box_two, lines, shown);
    let left = js_code_parenthesis_left();
    let right = js_code_parenthesis_right();
    let brace_left = js_code_brace_left();
    let brace_right = js_code_brace_right();
    app_learn_js_div_cycle_code(box_two, [
      "If the value inside ",
      left,
      " and ",
      right,
      " is ",
      "true",
      ", then the lines inside ",
      brace_left,
      " and ",
      brace_right,
      " run",
    ]);
    let condition_line = app_learn_js_div_cycle_code(box_two, [
      "The value inside ",
      left,
      " and ",
      right,
      " is called the ",
    ]);
    app_learn_js_definition_term(condition_line, "condition");
    app_learn_js_cycle_code(condition_line, [" of the ", keyword]);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id_dots(
    "If true",
    "if (true) { ... }",
  );
  let lesson = app_learn_js_lesson_code_logged({
    above,
    name_id,
    batch_get: batch,
    example_count: 1,
    on_question: html_text_set_code_dark_lines,
    unscramble: false,
    lines: true,
    steps: true,
    decoys,
    backwards_decoys,
    backwards_wrong_say,
    quiz_backwards_answer_count_override: null,
    forwards_answer_count_override: null,
  });
  return lesson;
}
