import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { json_to } from "./json_to.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_map_property } from "./app_learn_js_lesson_function_map_property.mjs";
import { app_learn_js_lesson_function_map_each } from "./app_learn_js_lesson_function_map_each.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_map_property_map() {
  arguments_assert(arguments, 0);
  ('map_property built on map, with a function declared inside it reading key: function map_property(list, key) { function get(item) { return item[key]; } let values = map(list, get); return values; } let towns = map_property(people, "town"); console.log(towns); writes out every town');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: right after map built on each. One property from every object wrote its own loop, a copy of map's with one line changed; here map_property hands map a function, get, declared inside it, so the loop is written once. The one new thing is get reading key, a name map_property was handed, where add read names its function made with let. 2026-12-12, at the human's asking: map is passed as known, run but not shown, as in the sorting lessons.");
  ("A set is four questions, two reading town and two reading name, from two or three people, shuffled, the same as One property from every object. Reading backwards, the wrong program hands back key itself, for a learner who mixes up the name of a property with what it holds, so every item is the word town or name. The wrong output is the other property of every person.");
  ("The writing is a first draft by Claude 2026-12-11.");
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
  let known = list_join_newline([
    "function map(list, f) {",
    "  let result = [];",
    "  for (let i = 0; i < list.length; i++) {",
    "    let value = f(list[i]);",
    "    result.push(value);",
    "  }",
    "  return result;",
    "}",
  ]);
  function program_with(input, line_return) {
    "map_property declared with get inside it, the people, then map_property, then the new array written out; map is known, run but not shown";
    let lines = [
      "function map_property(list, key) {",
      "  function get(item) {",
      line_return,
      "  }",
      "  let values = map(list, get);",
      "  return values;",
      "}",
      "let people = [",
    ];
    for (let person of input.people) {
      let line =
        "{ name: " +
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
    let code2 = program_with(input2, "    return item[key];");
    return code2;
  }
  function wrong_programs_of(input3) {
    "key handed back itself, so every item is the word town or name";
    let v = program_with(input3, "    return key;");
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
    "One property from every object and map built on each remembered, then get reading key";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_map_property,
      [
        "",
        'map_property(people, "town")',
        " hands back a new array with every person's town",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_map_each,
      ["", "add", " declared inside ", "map", " can use ", "map", "'s names"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "get",
      " is declared inside ",
      "map_property",
      ", so it can read ",
      "key",
      ", which ",
      "map_property",
      " was handed",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "map(list, get)",
      " calls ",
      "get",
      " for every person, so the loop is written only once, in ",
      "map",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "map",
      " from an earlier lesson not shown:",
    ]);
    let code3 = program_of({
      people: [mary, peter],
      key: "town",
    });
    let lines2 = text_split_newline(code3);
    let value = app_learn_js_code_known_run(code3, known);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "map_property built on map",
    "let values = map(list, get);",
  );
  let lesson = app_learn_js_lesson_code_logged_wrong_programs_stepping(
    {
      name_id,
      known,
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
