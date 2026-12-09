import { not_equal } from "./not_equal.mjs";
import { property_get } from "./property_get.mjs";
import { properties_get } from "./properties_get.mjs";
import { equal } from "./equal.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_program_trace_values_change(values, name, after) {
  "name now holds after, a changed copy of the array or object it held; every other name holding that same array or object holds the copy too, since in JavaScript they are one array under two names";
  '2026-12-09, asked through the session writing the function lessons, of fn_swap: "after swap(a, 0, 1), the walkthrough says a[1] is \\"love\\", but the program logs \\"joy\\"". The trace keeps each value it hands out unchanged, so a change makes a copy; a parameter given an array then got the copy and the name passed in kept the old one. Not picked: changing the array in place, which would also change every value the earlier steps already hold, and they draw from those.';
  let before = property_get(values, name);
  if (equal(typeof before, "object") && not_equal(before, null)) {
    for (let other of properties_get(values)) {
      let left = property_get(values, other);
      if (equal(left, before)) {
        property_set(values, other, after);
      }
    }
  }
  property_set(values, name, after);
}
