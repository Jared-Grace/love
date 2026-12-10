import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_object_property_key } from "./app_learn_js_lesson_object_property_key.mjs";
import { app_learn_js_lesson_function_map } from "./app_learn_js_lesson_function_map.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_map_property() {
  arguments_assert(arguments, 0);
  ('a function making a new array of one property from every object: function map_property(list, key) { let result = []; for (let i = 0; i < list.length; i++) { let item = list[i]; result.push(item[key]); } return result; } let towns = map_property(people, "town"); console.log(towns); writes out every town');
  ("2026-12-10, at the human's asking: right after our own filter. map_property is map with one change: item[key] is pushed in place of what f hands back. Reading p[k], a property whose name is kept in a name, is taught in A property's name in a variable, and a loop over a list of people in Writing out an array of people. It has its own loop, not .map: list.map handed a function reading key would read key from outside that function, a closure, which waits until after sort, when map_property can be rebuilt on .map. Not picked: people.map(name_of), with the property fixed in name_of; that is not map_property(list, key), and it waits on the step-by-step learning .map.");
  ("list[i] is kept in a let first, item, because one thing to a line is gentler than list[i][key]. The array outside is named for what it holds, towns or names.");
  ("A set is four questions, two reading town and two reading name, from two or three people, shuffled. Reading backwards, the wrong program pushes item.key, for a learner who mixes up p.key and p[key]; item.key reads a property named key, which no person has, so every item is undefined. The wrong output is the other property of every person.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let mary = ["Mary", "Nazareth"];
  let peter = ["Peter", "Capernaum"];
  let martha = ["Martha", "Bethany"];
  let paul = ["Paul", "Tarsus"];
  let lydia = ["Lydia", "Thyatira"];
  let inputs = [
    {
      people: [martha, paul],
      key: "town",
    },
    {
      people: [mary, peter, lydia],
      key: "name",
    },
    {
      people: [lydia, martha],
      key: "name",
    },
    {
      people: [peter, paul, mary],
      key: "town",
    },
  ];
  function outside_name(key) {
    "the array outside, named for what it holds";
    let name = equal(key, "town") ? "towns" : "names";
    return name;
  }
  function program_with(input, line_push) {
    "map_property declared, the people, then map_property, then the new array written out";
    let lines = [
      "function map_property(list, key) {",
      "  let result = [];",
      "  for (let i = 0; i < list.length; i++) {",
      "    let item = list[i];",
      line_push,
      "  }",
      "  return result;",
      "}",
      "let people = [",
    ];
    for (let person of input.people) {
      let line =
        "  { name: " +
        json_to(person[0]) +
        ", town: " +
        json_to(person[1]) +
        " },";
      lines.push(line);
    }
    let name = outside_name(input.key);
    lines.push("];");
    lines.push(
      "let " + name + " = map_property(people, " + json_to(input.key) + ");",
    );
    lines.push("console.log(" + name + ");");
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "    result.push(item[key]);");
    return code2;
  }
  function wrong_programs_of(input3) {
    "item.key, a property named key, so every item undefined";
    let v = program_with(input3, "    result.push(item.key);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the other property of every person";
    let other = equal(input4.key, "town") ? 0 : 1;
    let values = [];
    for (let person2 of input4.people) {
      values.push(person2[other]);
    }
    let text = js_value_console_text(values);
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
    "A property's name in a variable and map remembered, then map_property as map pushing item[key]";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_object_property_key,
      [
        "When ",
        "k",
        " holds ",
        '"town"',
        ", ",
        "p[k]",
        " reads the same as ",
        'p["town"]',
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
      "map_property",
      " goes through every item, like ",
      "map",
      ", and pushes ",
      "item[key]",
      ", the property named by ",
      "key",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      'map_property(people, "town")',
      " hands back a new array with every person's town",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of({
      people: [mary, peter],
      key: "town",
    });
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "One property from every object",
    "item[key]",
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
