import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_pop_value } from "./app_learn_js_lesson_array_pop_value.mjs";
import { app_learn_js_lesson_function_pop } from "./app_learn_js_lesson_function_pop.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_pop_value() {
  arguments_assert(arguments, 0);
  ('pop giving back the item it takes off, as a.pop() does: function pop(list) { let item = list[list.length - 1]; list.length = list.length - 1; return item; } let words = ["joy", "peace", "hope"]; let last = pop(words); console.log(last); writes out hope');
  ("2026-12-12, at the human's asking (should pop return the last item?): right after Take one off the end, the same function with one change, it keeps the last item in item before the length line and hands it back, as What pop gives back did with a.pop(). The pair of Give back the one taken off, which does the same for shift. item is read before the length line because afterwards that place is gone.");
  ("Inside the item is item; outside it is last, a different name, so neither hides the other.");
  ("A set is four arrays of 3 words, shuffled. Reading backwards, the wrong program hands back list[list.length - 1] after the length line, for a learner who thinks the shortening can come first, and so writes out the second-to-last word. The wrong output is the first word, for a learner who mixes up pop and shift.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    ["joy", "peace", "hope"],
    ["kind", "good", "true"],
    ["grace", "mercy", "faith"],
    ["rest", "light", "love"],
  ];
  function program_with(words, body) {
    "pop declared, the words, pop called and kept in last, then last written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = ["function pop(list) {"]
      .concat(body)
      .concat([
        "}",
        "let words = [" + joined + "];",
        "let last = pop(words);",
        "console.log(last);",
      ]);
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(words2, [
      "  let item = list[list.length - 1];",
      "  list.length = list.length - 1;",
      "  return item;",
    ]);
    return code2;
  }
  function wrong_programs_of(words3) {
    "the last place read after the length line, so the second-to-last word";
    let v = program_with(words3, [
      "  list.length = list.length - 1;",
      "  return list[list.length - 1];",
    ]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(words4) {
    "the first word";
    let first = words4[0];
    let text = js_value_console_text(first);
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
    "What pop gives back and Take one off the end remembered, then pop keeping the last item and handing it back";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_pop_value,
      ["", "a.pop()", " gives back the item it takes off the end"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_pop,
      ["", "pop(list)", " takes the last item off ", "list"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "let item = list[list.length - 1];",
      " keeps the last item before ",
      "list.length = list.length - 1;",
      " drops it; then ",
      "return item;",
      " hands it back",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["love", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Give back the one taken off the end",
    "return item;",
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
