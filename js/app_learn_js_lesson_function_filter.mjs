import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_push_if_e } from "./app_learn_js_lesson_array_for_push_if_e.mjs";
import { app_learn_js_lesson_function_map } from "./app_learn_js_lesson_function_map.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_filter() {
  arguments_assert(arguments, 0);
  ("a function making a new array of only the items a test keeps: function filter(list, test) { let result = []; for (let i = 0; i < list.length; i++) { let keep = test(list[i]); if (keep) { result.push(list[i]); } } return result; } let with_e = filter(words, has_e); console.log(with_e); writes out the words with e");
  ("2026-12-10, at the human's asking: right after Give back true or false, which taught has_e alone so that this lesson has one new thing. filter is map with one change: the push sits inside an if, so only the items the test keeps go into result, and they go in as they were. It is the function version of Which have e?, b.push(a[i]) inside if (a[i].includes(\"e\")). It is named filter, as JavaScript's own a.filter is, which the next lesson can then call. Not picked: unshift and shift built on splice first; they have no loop, but they change the array handed to them and give nothing back, which no function so far does, so they are not simpler, only new in another way, and filter keeps map and filter together while map is fresh.");
  ("What test hands back is kept in a let first, keep, as map keeps value, because one thing to a line is gentler and the step-by-step cannot yet step into a call inside another line. The array outside is with_e, named for what it holds; inside it is result, a different name. Not picked: if (test(list[i])), a call inside the if.");
  ("A set is four arrays of 3 or 4 words, shuffled, each with words with e and without, so result is never empty and never everything. Reading backwards, the wrong program pushes keep and not list[i], for a learner who carries over map's push of what f hands back; inside the if keep is always true, so with_e is all true. The wrong output is the words without e, for a learner who thinks the test throws out what it finds.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [
    ["love", "joy", "peace"],
    ["kind", "grace", "good"],
    ["mercy", "faith", "obey", "joy"],
    ["good", "love", "kind"],
  ];
  function program_with(words, line_push) {
    "has_e declared, filter declared, then filter, then the new array written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function has_e(word) {",
      '  return word.includes("e");',
      "}",
      "function filter(list, test) {",
      "  let result = [];",
      "  for (let i = 0; i < list.length; i++) {",
      "    let keep = test(list[i]);",
      "    if (keep) {",
      line_push,
      "    }",
      "  }",
      "  return result;",
      "}",
      "let words = [" + joined + "];",
      "let with_e = filter(words, has_e);",
      "console.log(with_e);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(words2, "      result.push(list[i]);");
    return code2;
  }
  function wrong_programs_of(words3) {
    "what test handed back pushed, so all true";
    let v = program_with(words3, "      result.push(keep);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(words4) {
    "the words without e";
    let without = [];
    for (let word of words4) {
      let b = word.includes("e");
      if (not(b)) {
        without.push(word);
      }
    }
    let text = js_value_console_text(without);
    let outputs = [text];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "Which have e? and map remembered, then filter as map with the push inside an if";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_for_push_if_e,
      [
        "",
        "b.push(a[i]);",
        " inside ",
        'if (a[i].includes("e"))',
        " puts only the words with ",
        "e",
        " into ",
        "b",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_map,
      [
        "",
        "map",
        " calls ",
        "f",
        " for every item and pushes what it hands back into ",
        "result",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "filter",
      " calls ",
      "test",
      " for every item, like ",
      "map",
      ", but pushes the item itself, and only when ",
      "test",
      " hands back ",
      "true",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      "filter(words, has_e)",
      " hands back a new array with only the words that have an ",
      "e",
    ]);
    ("2026-12-23, at the human's asking: the name called is read before its inputs, said again here as it was in map, with this lesson's own names");
    let box_order = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_order, [
      "As with ",
      "f",
      " in ",
      "map",
      ", JavaScript reads ",
      "test",
      " first in ",
      "test(list[i])",
      ". ",
      "test",
      " holds ",
      "has_e",
      ", so the line reads ",
      "has_e(list[i])",
      ". Then it works out ",
      "list[i]",
      ", and then it calls ",
      "has_e",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["peace", "kind", "obey"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Keep only some items",
    "filter(words, has_e)",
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
