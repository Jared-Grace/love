import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { list_add } from "./list_add.mjs";
import { property_exists } from "./property_exists.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { error } from "./error.mjs";
export function app_learn_js_program_trace_calls_inside(node, functions) {
  arguments_assert(arguments, 2);
  ("the calls written inside a line, as double(5) is in console.log(double(5)), of functions the program declares, in the order they run; none for a line calling none. functions holds each function declared so far, by its name");
  ("2026-12-02, at the human's asking, for return. Only a let line and an expression line are looked in so far. A name read before a call on the line stops, since the calls are run first here and JavaScript would read that name before them");
  let found = [];
  let type = property_get(node, "type");
  let looked =
    equal(type, "VariableDeclaration") || equal(type, "ExpressionStatement");
  if (not(looked)) {
    return found;
  }
  let names_read = [];
  function value_visit(part) {
    if (equal(part, null)) {
      return;
    }
    let part_type = property_get(part, "type");
    if (equal(part_type, "Identifier")) {
      list_add(names_read, part);
      return;
    }
    if (equal(part_type, "CallExpression")) {
      let callee = property_get(part, "callee");
      let left = property_get(callee, "type");
      let named = equal(left, "Identifier");
      if (named && property_exists(functions, property_get(callee, "name"))) {
        if (list_empty_not_is(names_read)) {
          error({
            message:
              "a name read before a call on the same line is not followed so far",
          });
        }
        list_add(found, part);
        return;
      }
      let left2 = property_get(callee, "type");
      if (equal(left2, "MemberExpression")) {
        let held = property_get(callee, "object");
        let left3 = property_get(held, "type");
        let console_is =
          equal(left3, "Identifier") &&
          equal(property_get(held, "name"), "console");
        if (not(console_is)) {
          value_visit(held);
        }
      }
      for (let arg of property_get(part, "arguments")) {
        value_visit(arg);
      }
      return;
    }
    if (
      equal(part_type, "BinaryExpression") ||
      equal(part_type, "LogicalExpression")
    ) {
      let value = property_get(part, "left");
      value_visit(value);
      let value2 = property_get(part, "right");
      value_visit(value2);
      return;
    }
    if (equal(part_type, "UnaryExpression")) {
      let value3 = property_get(part, "argument");
      value_visit(value3);
      return;
    }
    if (equal(part_type, "AssignmentExpression")) {
      let value4 = property_get(part, "right");
      value_visit(value4);
      return;
    }
    if (equal(part_type, "MemberExpression")) {
      let value5 = property_get(part, "object");
      value_visit(value5);
      if (property_get(part, "computed")) {
        let value6 = property_get(part, "property");
        value_visit(value6);
      }
      return;
    }
    if (equal(part_type, "ArrayExpression")) {
      for (let item of property_get(part, "elements")) {
        value_visit(item);
      }
    }
  }
  if (equal(type, "ExpressionStatement")) {
    let value7 = property_get(node, "expression");
    value_visit(value7);
    return found;
  }
  for (let declaration of property_get(node, "declarations")) {
    let value8 = property_get(declaration, "init");
    value_visit(value8);
  }
  return found;
}
