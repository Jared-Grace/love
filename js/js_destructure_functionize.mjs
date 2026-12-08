import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { js_return_identifier_name } from "./js_return_identifier_name.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { property_get } from "./property_get.mjs";
import { list_get_end_1 } from "./list_get_end_1.mjs";
import { list_is } from "./list_is.mjs";
import { js_node_type_is } from "./js_node_type_is.mjs";
import { js_node_type_is_assert_json } from "./js_node_type_is_assert_json.mjs";
import { list_get_end } from "./list_get_end.mjs";
import { js_declare_init_get } from "./js_declare_init_get.mjs";
import { js_identifier_is } from "./js_identifier_is.mjs";
import { js_identifier_name } from "./js_identifier_name.mjs";
import { js_identifier_unique_ast } from "./js_identifier_unique_ast.mjs";
import { js_assign_object_property_get } from "./js_assign_object_property_get.mjs";
import { each } from "./each.mjs";
import { list_remove } from "./list_remove.mjs";
import { js_parse_expression } from "./js_parse_expression.mjs";
import { property_set } from "./property_set.mjs";
import { js_visit_type } from "./js_visit_type.mjs";
import { js_imports_missing_add_all } from "./js_imports_missing_add_all.mjs";
export async function js_destructure_functionize(ast) {
  "Writes out the shorthand that takes several names out of one object in a single line, as the plain reading it stands for: the object under a name of its own, then one line for each name asking that object for that property.";
  "Whether the object needs a name depends on whether it already has one. If what it was set to is itself just a name, that name is used and the shorthand line goes away altogether; otherwise an unused name is made up, the shorthand is replaced by it, and what it was set to stays where it was.";
  "The same shorthand in a parameter list is left alone, and so is one being assigned to rather than declared. Neither of those is a declaration standing in a list of statements, so there is nowhere to put the lines that would replace it.";
  "What it writes in place of the shorthand is a call, so the missing imports are asked for once at the end. Without that the file would end up naming something it never brought in.";
  let variable_name = js_return_identifier_name();
  function lambda(v) {
    let properties = property_path_get_2(v, "node", "properties");
    let stack = property_get(v, "stack");
    let e = list_get_end_1(stack);
    let l = list_is(e);
    if (l) {
      return;
    }
    let type_is = js_node_type_is(e, "AssignmentExpression");
    if (type_is) {
      return;
    }
    js_node_type_is_assert_json(e, "VariableDeclarator", {
      hint: "the destructure target should be a variable declarator",
    });
    ("★ A DECLARATION IN A LOOP HEAD - for (let { a, b } of list) - IS LEFT ALONE TOO, for the same reason as a parameter list: it does not stand in a list of statements, so there is nowhere to put the lines. Measured 2026-12-08: ",
      fn_name("bible_glyph_verse_marks_sibling_misplaced"),
      " held one, and every canonicalize of it threw here instead, so it could never be canonicalized at all.");
    let block_body = list_get_end(stack, 4);
    let in_statements = list_is(block_body);
    if (not(in_statements)) {
      return;
    }
    let init = js_declare_init_get(e);
    let ii = js_identifier_is(init);
    let result = null;
    if (ii) {
      let on_true = js_identifier_name(init);
      result = on_true;
    } else {
      let on_false = js_identifier_unique_ast(ast, variable_name);
      result = on_false;
    }
    let name = result;
    let block_body_item = list_get_end(stack, 3);
    function lambda2(p) {
      let key = property_get(p, "key");
      let name3 = js_identifier_name(key);
      let value = property_get(p, "value");
      let name2 = js_identifier_name(value);
      js_assign_object_property_get(
        name3,
        name,
        block_body,
        block_body_item,
        name2,
      );
    }
    each(properties, lambda2);
    if (ii) {
      list_remove(block_body, block_body_item);
    } else {
      let expression = js_parse_expression(name);
      property_set(e, "id", expression);
    }
  }
  js_visit_type(ast, "ObjectPattern", lambda);
  await js_imports_missing_add_all(ast);
}
