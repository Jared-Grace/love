import { arguments_assert } from "./arguments_assert.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
export function app_calendar_guest_via_choose(v) {
  arguments_assert(arguments, 1);
  ("Keeps v as the app the guest chose last on this device, beside the details already kept.");
  let kept = storage_local_get(app_calendar, "guest_details") || {
    name: "",
    whatsapp: "",
    profile: "",
  };
  storage_local_set(app_calendar, "guest_details", {
    ...kept,
    via: v,
  });
}
