import { floor } from "./floor.mjs";
import { divide } from "./divide.mjs";
import { modulo } from "./modulo.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_minute_text(minute) {
  arguments_assert(arguments, 1);
  ("A minute of the day, 0 to 1440, said as a clock time the way the reader's browser says one: '2:30 PM'. 1440 is the end of the day and reads as midnight.");
  let p = divide(minute, 60);
  let floored = floor(p);
  let remainder = modulo(minute, 60);
  let d = new Date(2000, 0, 1, floored, remainder);
  let text = d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
  return text;
}
