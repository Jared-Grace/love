import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_meetings } from "./app_calendar_meetings.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_calendar_proofs_waiting } from "./app_calendar_proofs_waiting.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_meetings_empty({
  box,
  key,
  link,
  on_change,
  empty_shown,
  answer,
  meetings,
}) {
  arguments_assert(arguments, 1);
  async function redraw() {
    await app_calendar_meetings(box, key, link, on_change, empty_shown);
  }
  let proofs = property_get_or(answer.body, "proofs", []);
  app_calendar_proofs_waiting(box, proofs, key, link, redraw);
  let empty = equal(meetings.length, 0);
  return empty;
}
