import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { multiply } from "./multiply.mjs";
export function app_calendar_host_busy_minute_read(value) {
  arguments_assert(arguments, 1);
  ("A time box's 'HH:MM' as minutes of the day, or null when it is empty.");
  if (not(value)) {
    return null;
  }
  let parts = value.split(":");
  let left = Number(parts[0]);
  let r = multiply(left, 60) + Number(parts[1]);
  return r;
}
