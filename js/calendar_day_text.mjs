import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_day_text(day) {
  arguments_assert(arguments, 1);
  ("A date written 'YYYY-MM-DD' said the way the reader's browser says dates, with its weekday: 'Mon, Dec 8'. Read at noon, so no time zone can move it to the day before or after.");
  let text = new Date(day + "T12:00:00").toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  return text;
}
