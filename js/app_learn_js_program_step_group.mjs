import { subtract } from "./subtract.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { null_is } from "./null_is.mjs";
import { property_get } from "./property_get.mjs";
import { property_equals } from "./property_equals.mjs";
import { not } from "./not.mjs";
import { object_copy_property_set } from "./object_copy_property_set.mjs";
import { equal } from "./equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_size } from "./list_size.mjs";
import { list_map } from "./list_map.mjs";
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
  ("2026-12-03: a line whose calls are pressed as it is solved is solved in one step, however many parts it runs in, so the steps asked straight on are not steps of their own here");
  function chosen_is(action) {
    let continues =
      property_get_or(action, "continues", false) &&
      (property_get_or(action, "calls", false) ||
        property_equals(action, "kind", "call_function"));
    let r2 = not(continues);
    return r2;
  }
  function whole_value_set(action) {
    if (property_get_or(action, "calls", false)) {
      let value = property_get(action, "whole_value");
      let solved = object_copy_property_set(action, "value", value);
      return solved;
    }
    return action;
  }
  for (let other of trace) {
    let left = property_get_or(other, "group", null);
    if (equal(left, group)) {
      let all = property_get(other, "actions");
      let chosen = list_filter(all, chosen_is);
      if (equal(other, entry)) {
        let resumed = property_get_or(entry, "resumed", false);
        let left2 = list_size(all);
        let right = list_size(chosen);
        let skipped = resumed ? subtract(left2, right) : 0;
        let left3 = list_size(actions);
        before = subtract(left3, skipped);
      }
      let items = list_map(chosen, whole_value_set);
      list_add_multiple(actions, items);
    }
  }
  let r = {
    actions,
    before,
  };
  return r;
}
