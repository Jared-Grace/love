import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { not_equal } from "./not_equal.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { functions_names } from "./functions_names.mjs";
import { list_includes } from "./list_includes.mjs";
import { js_array_expression_only_elements } from "./js_array_expression_only_elements.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { js_parse_expression } from "./js_parse_expression.mjs";
import { list_add } from "./list_add.mjs";
import { js_imports_missing_add_specified_single } from "./js_imports_missing_add_specified_single.mjs";
import { js_list_type_nodes } from "./js_list_type_nodes.mjs";
import { list_single } from "./list_single.mjs";
import { js_object_expression_properties } from "./js_object_expression_properties.mjs";
import { js_unparse } from "./js_unparse.mjs";
import { js_object_expression_key_names } from "./js_object_expression_key_names.mjs";
import { json_to } from "./json_to.mjs";
import { text_includes } from "./text_includes.mjs";
import { function_transform } from "./function_transform.mjs";
export async function app_learn_js_lessons_append(names_comma, ids_comma) {
  arguments_assert(arguments, 2);
  ("Puts lessons already written at the end of the code app's course, and writes down the id each is stored and linked under. names_comma are the lessons' function names, ids_comma their ids, in the same order, both joined by commas.");
  ("Both registers are edited by name as code, never imported: importing the course list reaches the functions that run a lesson's programs, which no command a person might allow could ever reach.");
  ("Refuses, before writing anything, a name the repo does not answer to, a lesson already in the course, an id already given to a lesson, and lists of different lengths - so it either adds every lesson or none.");
  ("2026-12-07, at the human's asking: every new lesson needed the human to run a save by hand, because the save that can write over any function can never be allowed. Not picked: allowing that save, which the grant check refuses, rightly.");
  let names = text_split_comma(names_comma);
  let ids = text_split_comma(ids_comma);
  if (not_equal(names.length, ids.length)) {
    throw new Error("names and ids differ in count");
  }
  let f_names = await functions_names();
  for (let name of names) {
    let b = list_includes(f_names, name);
    if (not(b)) {
      throw new Error("no function named " + name);
    }
  }
  let course = fn_name("app_learn_js_lessons_fns");
  let register = fn_name("app_learn_js_lesson_ids_short");
  async function course_add(ast) {
    let elements = js_array_expression_only_elements(ast);
    let listed = list_map_property(elements, "name");
    for (let name of names) {
      if (list_includes(listed, name)) {
        throw new Error("already in the course: " + name);
      }
    }
    for (let name of names) {
      let expression = js_parse_expression(name);
      list_add(elements, expression);
      await js_imports_missing_add_specified_single(ast, name);
    }
  }
  function register_add(ast) {
    let objects = js_list_type_nodes(ast, "ObjectExpression");
    let object = list_single(objects);
    let properties = js_object_expression_properties(object);
    let code = js_unparse(object);
    let keys = js_object_expression_key_names(object);
    for (let name of names) {
      if (list_includes(keys, name)) {
        throw new Error("already given an id: " + name);
      }
    }
    for (let index = 0; less_than(index, names.length); index++) {
      let name = names[index];
      let id = ids[index];
      let id_quoted = json_to(id);
      if (text_includes(code, id_quoted)) {
        throw new Error("id already given: " + id);
      }
      let property_code =
        "({" +
        name +
        text_combine_multiple([": ", fn_name("text_frozen"), "("]) +
        id_quoted +
        ")})";
      let parsed = js_parse_expression(property_code);
      let added = js_object_expression_properties(parsed);
      let item = list_single(added);
      list_add(properties, item);
    }
  }
  await function_transform(register, register_add);
  await function_transform(course, course_add);
  let r = {
    names,
    ids,
  };
  return r;
}
