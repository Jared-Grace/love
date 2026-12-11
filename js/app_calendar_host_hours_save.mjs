import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { equal_not } from "./equal_not.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
export async function app_calendar_host_hours_save(hours, from_day, openings) {
  arguments_assert(arguments, 3);
  ("Saves openings as the host's whole set of weekly hours from from_day on, and on success puts it in hours.settings too, so the list and the step's summary show it without asking the server again; answers what to tell the host.");
  let saved = await calendar_api_call(
    "POST",
    "schedule_save",
    {
      from_day,
      openings,
    },
    hours.key,
  );
  if (saved.body.ok) {
    let settings = hours.settings;
    function other(s) {
      let r = equal_not(s.from_day, from_day);
      return r;
    }
    function by_start(a, b) {
      let r2 = less_than(a.from_day, b.from_day) ? -1 : 1;
      return r2;
    }
    let added = {
      from_day,
      openings,
    };
    settings.schedules = settings.schedules
      .filter(other)
      .concat([added])
      .sort(by_start);
  }
  let told = saved.body.ok
    ? "Saved."
    : equal(saved.body.reason, "no_host")
      ? "Save your booking link name in About you first."
      : "Could not save. Try again.";
  return told;
}
