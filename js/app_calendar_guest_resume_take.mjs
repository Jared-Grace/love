import { arguments_assert } from "./arguments_assert.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
export function app_calendar_guest_resume_take() {
  arguments_assert(arguments, 0);
  ("The app the guest page should open on after drawing itself again, or null; it is forgotten as it is read, so it opens there once.");
  let resume = storage_local_get(app_calendar, "guest_resume");
  storage_local_set(app_calendar, "guest_resume", null);
  return resume;
}
