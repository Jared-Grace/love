import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { null_is } from "./null_is.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { list_size } from "./list_size.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
export function app_learn_js_program_step_group(trace, index) {
  arguments_assert(arguments, 2);
  ("all the steps of the line run at index, and how many of them come before that entry's own: a line calling a function that returns is run in parts, before the call and after it, and why a choice is not the step now is read off the whole line");
  let entry = list_get(trace, index);
  let group = property_get_or(entry, "group", null);
  if (null_is(group)) {
    let alone = {
      actions: property_get(entry, "actions"),
      before: 0,
    };
    return alone;
  }
  let actions = [];
  let before = 0;
  for (let other of trace) {
    let left = property_get_or(other, "group", null);
    if (equal(left, group)) {
      if (equal(other, entry)) {
        before = list_size(actions);
      }
      let items = property_get(other, "actions");
      list_add_multiple(actions, items);
    }
  }
  let r = {
    actions,
    before,
  };
  return r;
}
