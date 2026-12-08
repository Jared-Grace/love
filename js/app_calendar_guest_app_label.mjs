import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_app_label(v) {
  arguments_assert(arguments, 1);
  let r = equal(v, "messenger") ? "Facebook Messenger" : "WhatsApp";
  return r;
}
