import { list_add } from "./list_add.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { list_size_assert } from "./list_size_assert.mjs";
import { list_get } from "./list_get.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_program_trace_declare(
  node,
  actions,
  code,
  values,
) {
  arguments_assert(arguments, 4);
  ("a let line run: what is right of the = worked out, and its name declared holding that value, each added to actions, and the name given the value in values");
  let declarations = property_get(node, "declarations");
  list_size_assert(declarations, 1);
  let declaration = list_get(declarations, 0);
  let id = property_get(declaration, "id");
  let name = property_get(id, "name");
  let init = property_get(declaration, "init");
  ("2026-12-05, at the asking of the human: what is right of the = is worked out first, and then the name is declared already holding that value, one step, since a let name never holds undefined before its first value - reading it before its let line finishes is an error in JavaScript, not undefined. This replaces the order of 2026-10-23: declare, then solve, then assign. A name given a new value on a later line, and a parameter given the value written in its call, still assign. The declare says where its name is written and where what is right of the = is written, as an evaluate says where its name is, so a stepper can send a copy of either into the note it writes");
  let value = app_learn_js_program_trace_value(init, actions, code, values);
  list_add(actions, {
    kind: "declare",
    name,
    from: property_get(id, "start"),
    to: property_get(id, "end"),
    value,
    value_from: property_get(init, "start"),
    value_to: property_get(init, "end"),
  });
  property_set(values, name, value);
}
