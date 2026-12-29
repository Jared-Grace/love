import { fn_name } from "./fn_name.mjs";
import { list_copy_reverse } from "./list_copy_reverse.mjs";
import { app_learn_js_decoys_same_kind_fill } from "./app_learn_js_decoys_same_kind_fill.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { boolean_is } from "./boolean_is.mjs";
import { not } from "./not.mjs";
import { list_add } from "./list_add.mjs";
import { list_add_if_not_includes } from "./list_add_if_not_includes.mjs";
import { property_get } from "./property_get.mjs";
import { object_values } from "./object_values.mjs";
import { property_exists } from "./property_exists.mjs";
import { list_remove_if_exists } from "./list_remove_if_exists.mjs";
export function app_learn_js_program_step_name_decoys(name, value, state) {
  arguments_assert(arguments, 3);
  ("2026-10-15, at the human's asking: a name may hold a string or a number as well as true or false. Wrong choices for true are false and for false true, as before; for anything else they are the name written as a string, the mix-up of a name with its own spelling, and each value another name holds, the mix-up of one name with another. Not picked: made-up values, which no step of the program could have led to");
  let decoys = [];
  if (boolean_is(value)) {
    let n = not(value);
    list_add(decoys, n);
    return decoys;
  }
  list_add_if_not_includes(decoys, name);
  let held = property_get(state, "held");
  let held_values = object_values(held);
  for (let held_value of held_values) {
    list_add_if_not_includes(decoys, held_value);
  }
  ("2026-10-15, at the human's asking: a name given a new value is offered the value it held before as a wrong choice, the mix-up of reading only the line that declared it, which the lesson on giving a name a new value puts on its buttons on purpose");
  let before = property_get(state, "held_before");
  if (property_exists(before, name)) {
    let olds = property_get(before, name);
    ("2026-12-29: the most recent first, so that when the choices are cut down to a few, by ",
      fn_name("app_learn_js_decoys_closest"),
      ", a loop's counter keeps the value it held one step before rather than the value it started at");
    let olds_newest_first = list_copy_reverse(olds);
    for (let old_value of olds_newest_first) {
      list_add_if_not_includes(decoys, old_value);
    }
  }
  list_remove_if_exists(decoys, value);
  ("2026-10-29, at the human's asking: a number with too few wrong choices is offered one next to it as well. This replaces the earlier Not picked: made-up values, for that case only. 2026-12-24, at the human's asking: every kind of value is now kept to wrong choices of its own kind, made up to three with ones wrong in one place - so the name written as a string stays a wrong choice only for a name holding text");
  let filled = app_learn_js_decoys_same_kind_fill(decoys, value);
  return filled;
}
