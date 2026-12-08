import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_form_problem(chosen, pick_field) {
  arguments_assert(arguments, 2);
  if (equal(chosen, null)) {
    let r = {
      field: pick_field,
      words: "Pick a time first.",
    };
    return r;
  }
  return null;
}
