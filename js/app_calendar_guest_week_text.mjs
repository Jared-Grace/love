import { arguments_assert } from "./arguments_assert.mjs";
import { subtract } from "./subtract.mjs";
import { divide } from "./divide.mjs";
import { multiply } from "./multiply.mjs";
export function app_calendar_guest_week_text(d, chosen) {
  arguments_assert(arguments, 2);
  let left = Date.parse(d);
  let right = Date.parse(chosen.day);
  let top = subtract(left, right);
  let days = divide(top, 86400000);
  let at = new Date(Date.parse(chosen.start_utc) + multiply(days, 86400000));
  let r = at.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
  return r;
}
