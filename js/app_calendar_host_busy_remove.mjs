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
  async function busy_remove() {
    let deleted = await calendar_api_call(
      "POST",
      "dated_delete",
      {
        day: item.day,
        start_minute: item.start_minute,
      },
      key,
    );
    if (not(deleted.body.ok)) {
      let r = "Could not remove. Try again.";
      return r;
    }
    function other(d) {
      let r6 = not(
        equal(d.day, item.day) && equal(d.start_minute, item.start_minute),
      );
      return r6;
    }
    settings.dated = settings.dated.filter(other);
    let r9 = "Removed.";
    return r9;
  }
  let told = await app_shared_toast_saving(busy_remove);
  if (equal(told, "Removed.")) {
    list_show();
  }
}
