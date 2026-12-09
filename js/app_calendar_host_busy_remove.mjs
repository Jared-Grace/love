import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
export async function app_calendar_host_busy_remove(
  item,
  key,
  settings,
  list_show,
) {
  arguments_assert(arguments, 4);
  ("item is one busy time as ",
    fn_name("app_calendar_host_busy_groups"),
    " reads it; every day's row of it is removed, each taken out of settings.dated as it goes, so one that fails leaves the list showing what is really still there.");
  async function busy_remove() {
    for (let row of item.rows) {
      let deleted = await calendar_api_call(
        "POST",
        "dated_delete",
        {
          day: row.day,
          start_minute: row.start_minute,
        },
        key,
      );
      if (not(deleted.body.ok)) {
        let r = "Could not remove. Try again.";
        return r;
      }
      function other(d) {
        let r6 = not(
          equal(d.day, row.day) && equal(d.start_minute, row.start_minute),
        );
        return r6;
      }
      settings.dated = settings.dated.filter(other);
    }
    let r9 = "Removed.";
    return r9;
  }
  ("Drawn again whatever was told: days removed before a failure are gone, and a delete of a row no longer there answers not ok, so a second Remove must see only the days that are left.");
  await app_shared_toast_saving(busy_remove);
  list_show();
}
