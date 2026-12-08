import { arguments_assert } from "./arguments_assert.mjs";
export function app_calendar_guest_clash_text(c) {
  arguments_assert(arguments, 1);
  let when = new Date(c.start_utc).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  let r = c.weekly ? "every week from " + when : when;
  return r;
}
