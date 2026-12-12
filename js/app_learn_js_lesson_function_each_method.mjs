import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_last } from "./list_last.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_each } from "./app_learn_js_lesson_function_each.mjs";
import { app_learn_js_lesson_array_push } from "./app_learn_js_lesson_array_push.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_each_method() {
  arguments_assert(arguments, 0);
  ("JavaScript's own each: a.forEach(log); hands every item of a to log in turn, as each(a, log); did, so the program no longer declares each: function log(item) { console.log(item); } let a = [...]; a.forEach(log);");
  ("2026-12-12, at the human's asking that each built-in come right after the version the learner wrote: right after Each item, as JavaScript's own map comes right after A new array from each item. The name is forEach, not each, and that is the one new thing; the call shape is known from a.push(x).");
  ("log is declared and takes one input, item. Not picked: a.forEach(console.log), which hands console.log the place and the whole array too, so each line would read love 0 love,joy and not love alone.");
  ("A set is four arrays of 2 to 4 words, shuffled, the same as Each item. Reading backwards, the wrong program calls log(a), for a learner who thinks the whole array is handed over once, so it writes the array out on one line. The wrong output is the last item alone, as in Each item.");
  ("Not stepped through yet: the tracer allows only console.log among the functions JavaScript already has, so a.forEach(log) stopped the page; true again once the tracer can call forEach.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    ["love", "joy"],
    ["peace", "kindness", "goodness"],
    ["joy", "peace", "love", "hope"],
    ["faith", "hope", "love"],
  ];
  function program_with(items, line_call) {
    "log declared, then a, then the call given";
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = [
      "function log(item) {",
      "  console.log(item);",
      "}",
      "let a = [" + joined + "];",
      line_call,
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "a.forEach(log);");
    return code2;
  }
  function wrong_programs_of(items3) {
    "the whole array handed to log once";
    let v = program_with(items3, "log(a);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the last item alone";
    let last = list_last(items4);
    let outputs = [last];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the program's own each remembered, and a.push(x), then a.forEach(log)";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_each,
      [
        "",
        "each(a, log)",
        " calls ",
        "log",
        " once for every item of ",
        "a",
        ", in order",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_array_push,
      [
        "",
        "a.push(x);",
        " is a function JavaScript already has, called on ",
        "a",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "JavaScript already has ",
      "each",
      " too, called on the array, and named ",
      "forEach",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "a.forEach(log)",
      " does what ",
      "each(a, log)",
      " did",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["hope", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "JavaScript's own forEach",
    "a.forEach(log);",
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
    false,
  );
  return lesson;
}
