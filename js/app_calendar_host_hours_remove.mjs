import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { equal_not } from "./equal_not.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
export async function app_calendar_host_hours_remove(hours, from_day) {
  arguments_assert(arguments, 2);
  ("Takes away the host's set of hours starting on from_day, so those days follow the set before it again, then draws the list again whatever was told. hours is as ",
    fn_name("app_calendar_host_hours"),
    " builds it.");
  async function schedule_remove() {
    let removed = await calendar_api_call(
      "POST",
      "schedule_delete",
      {
        from_day,
      },
      hours.key,
    );
    if (not(removed.body.ok)) {
      let r = "Could not remove. Try again.";
      return r;
    }
    let settings = hours.settings;
    function other(s) {
      let r2 = equal_not(s.from_day, from_day);
      return r2;
    }
    settings.schedules = settings.schedules.filter(other);
    let r3 = "Removed.";
    return r3;
  }
  await app_shared_toast_saving(schedule_remove);
  hours.list_show();
}
