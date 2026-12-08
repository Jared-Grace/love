import { arguments_assert } from "./arguments_assert.mjs";
import { list_without } from "./list_without.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle_take } from "./list_shuffle_take.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_batch_question_answer_fns } from "./app_learn_js_batch_question_answer_fns.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_unique } from "./list_unique.mjs";
import { list_filter } from "./list_filter.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_object_property_key } from "./app_learn_js_lesson_object_property_key.mjs";
import { app_learn_js_lesson_object_property_bracket_set } from "./app_learn_js_lesson_object_property_bracket_set.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_div_cycle_output } from "./app_learn_js_div_cycle_output.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged } from "./app_learn_js_lesson_code_logged.mjs";
import { html_text_set_code_dark_lines } from "./html_text_set_code_dark_lines.mjs";
export function app_learn_js_lesson_object_property_key_set() {
  arguments_assert(arguments, 0);
  ('setting a property whose name is kept in a variable: let counts = { joy: 2 }; let w = "love"; counts[w] = 5; console.log(counts); writes out { joy: 2, love: 5 }');
  ('2026-12-08, at the human\'s asking: p[k] = ... alone, between Setting a property only if it is missing and Counting words from an empty object, which is the first lesson to set counts[w] = 0. Reading p[k] and setting p["name"] = ... were each taught; this joins them before the counting loop needs it.');
  ("The variable is w, as the counting loop after this names it. Not picked: k, as Reading a property whose name is in a variable names it, since the next lesson is the one this prepares for.");
  ("A set is four questions: joy set to a number from 1 to 9 twice and love twice; half name the property already there in w, which is changed, and half the other, which is added. The number set is never the starting number, so changing and leaving alone write out differently. Shuffled.");
  ('Reading forwards, the wrong answers are the object as it starts, a property named w itself, and the number put on the other property; each once, never the answer. Reading backwards, the wrong programs set counts["w"], set counts.w, and set the other word; each kept only if it writes out something other than the answer.');
  ("The writing is a first draft by Claude 2026-12-08.");
  let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  function other_of(word) {
    let other = list_without(["love", "joy"], word)[0];
    return other;
  }
  function program_with(word, n, named, set_line) {
    let lines = [
      "let counts = { " + word + ": " + n + " };",
      'let w = "' + named + '";',
      set_line,
      "console.log(counts);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(word, n, named, m) {
    let code = program_with(word, n, named, "counts[w] = " + m + ";");
    return code;
  }
  function batch_get() {
    "four programs, joy starting twice and love twice, w naming once the property there and once the other, shuffled";
    let codes = [];
    for (let word of ["love", "joy"]) {
      for (let named of ["love", "joy"]) {
        let two = list_shuffle_take(numbers, 2);
        let v = program_of(word, two[0], named, two[1]);
        codes.push(v);
      }
    }
    list_shuffle(codes);
    return codes;
  }
  let batch = app_learn_js_batch_question_answer_fns(
    batch_get,
    eval_console_log_lines,
  );
  function parts_of(code) {
    "the starting word and its number off the first line, the word in w off the second, the number set off the third";
    let lines = text_split_newline(code);
    let start = lines[0].match(/\{ (\w+): (\d+) \}/);
    let named = lines[1].match(/"(\w+)"/);
    let set = lines[2].match(/= (\d+);/);
    let parts = {
      word: start[1],
      n: Number(start[2]),
      named: named[1],
      m: Number(set[1]),
    };
    return parts;
  }
  function decoys(question, answer) {
    "the object as it starts, a property named w itself, and the number put on the other property; each once, never the answer";
    let p = parts_of(question);
    let other = other_of(p.word);
    let v1 = "{ " + p.word + ": " + p.n + " }";
    let v2 = "{ " + p.word + ": " + p.n + ", w: " + p.m + " }";
    let v3 = not_equal(p.named, p.word)
      ? "{ " + p.word + ": " + p.m + " }"
      : "{ " + p.word + ": " + p.n + ", " + other + ": " + p.m + " }";
    let candidates = [v1, v2, v3];
    let found = list_without(candidates, answer);
    let once = list_unique(found);
    return once;
  }
  function backwards_decoys(question, answer) {
    'counts["w"], counts.w, and the other word in w; kept only when they write out something else';
    let p = parts_of(answer);
    let v1 = program_with(p.word, p.n, p.named, 'counts["w"] = ' + p.m + ";");
    let v2 = program_with(p.word, p.n, p.named, "counts.w = " + p.m + ";");
    let other_named = other_of(p.named);
    let v3 = program_of(p.word, p.n, other_named, p.m);
    let programs = [v1, v2, v3];
    let out_answer = eval_console_log_lines(answer);
    function differs(code) {
      let out = eval_console_log_lines(code);
      let ne = not_equal(out, out_answer);
      return ne;
    }
    let kept = list_filter(programs, differs);
    return kept;
  }
  function above(root, context) {
    "reading through a variable and setting with brackets remembered, then setting through a variable";
    let box_one = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_one,
      context,
      app_learn_js_lesson_object_property_key,
      ["", "p[k]", " reads the property ", "k", " names"],
    );
    let box_two = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_two,
      context,
      app_learn_js_lesson_object_property_bracket_set,
      ["", 'p["name"] = "Abraham";', " sets the property named ", "name"],
    );
    let box_three = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_three, [
      "So ",
      "counts[w] = 5;",
      " sets the property ",
      "w",
      " names:",
    ]);
    let code = program_of("joy", 2, "love", 5);
    let lines2 = text_split_newline(code);
    let value = eval_console_log_lines(code);
    app_learn_js_code_lines_writes_out(box_three, lines2, value);
    app_learn_js_div_cycle_code(box_three, [
      "",
      "w",
      " holds ",
      '"love"',
      ", so ",
      "love",
      " is set to ",
      "5",
    ]);
    app_learn_js_div_cycle_output(box_three, [
      "So ",
      "{ joy: 2, love: 5 }",
      " is written out",
    ]);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Setting a property whose name is in a variable",
    "counts[w] = 5;",
  );
  let lesson = app_learn_js_lesson_code_logged({
    above,
    name_id,
    batch_get: batch,
    example_count: 2,
    on_question: html_text_set_code_dark_lines,
    unscramble: false,
    lines: true,
    steps: true,
    decoys,
    backwards_decoys,
    quiz_backwards_answer_count_override: null,
    forwards_answer_count_override: null,
  });
  return lesson;
}
