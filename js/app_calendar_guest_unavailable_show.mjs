import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_unavailable_box } from "./app_shared_unavailable_box.mjs";
export function app_calendar_guest_unavailable_show(list, words, tail) {
  arguments_assert(arguments, 3);
  ("A weekday, month or date with no open hour - closed, or fully booked - shows as text saying it is unavailable, never as a button (human: \"Instead of a button, text should say 'x is unavailable'\").");
  let line = app_shared_unavailable_box(list, words + " unavailable" + tail);
  return line;
}
