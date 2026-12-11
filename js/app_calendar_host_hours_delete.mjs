import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { equal_not } from "./equal_not.mjs";
export async function app_calendar_host_hours_delete(hours, from_day) {
  arguments_assert(arguments, 2);
  ("Asks the server to take away the host's set of hours starting on from_day and, when it did, takes it out of hours.settings too; answers whether it did. hours is as ",
    fn_name("app_calendar_host_hours"),
    " builds it.");
  let removed = await calendar_api_call(
    "POST",
    "schedule_delete",
    {
      from_day,
    },
    hours.key,
  );
  let ok = removed.body.ok;
  if (ok) {
    let settings = hours.settings;
    function other(s) {
      let r = equal_not(s.from_day, from_day);
      return r;
    }
    settings.schedules = settings.schedules.filter(other);
  }
  return ok;
}
