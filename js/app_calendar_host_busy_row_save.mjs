import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
export async function app_calendar_host_busy_row_save(row, key, settings) {
  arguments_assert(arguments, 3);
  ("Saves one day's row of a busy time and keeps settings.dated in step; answers null when saved, else the words to show. Each row is kept in settings as it is saved, so a busy time cut short by a failure lists what really was saved.");
  let saved = await calendar_api_call(
    "POST",
    "dated_save",
    {
      day: row.day,
      start_minute: row.start_minute,
      end_minute: row.end_minute,
      open: false,
    },
    key,
  );
  if (not(saved.body.ok)) {
    let r = equal(saved.body.reason, "no_host")
      ? "Save your booking link name in About you first."
      : "Could not save. Try again.";
    return r;
  }
  function other(d) {
    let r2 = not(
      equal(d.day, row.day) && equal(d.start_minute, row.start_minute),
    );
    return r2;
  }
  settings.dated = settings.dated.filter(other).concat([
    {
      day: row.day,
      start_minute: row.start_minute,
      end_minute: row.end_minute,
      open: 0,
    },
  ]);
  return null;
}
