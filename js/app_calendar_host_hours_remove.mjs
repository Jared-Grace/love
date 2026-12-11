import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_calendar_host_hours_delete } from "./app_calendar_host_hours_delete.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
export async function app_calendar_host_hours_remove(hours, from_day) {
  arguments_assert(arguments, 2);
  ("Takes away the host's set of hours starting on from_day, so those days follow the set before it again, then draws the list again whatever was told. hours is as ",
    fn_name("app_calendar_host_hours"),
    " builds it.");
  async function schedule_remove() {
    let ok = await app_calendar_host_hours_delete(hours, from_day);
    let r = ok ? "Removed." : "Could not remove. Try again.";
    return r;
  }
  await app_shared_toast_saving(schedule_remove);
  hours.list_show();
}
