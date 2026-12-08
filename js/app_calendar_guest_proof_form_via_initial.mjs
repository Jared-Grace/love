import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
import { app_calendar } from "./app_calendar.mjs";
export function app_calendar_guest_proof_form_via_initial(host, via_fixed) {
  arguments_assert(arguments, 2);
  ("The app the code form starts on: via_fixed when the guest has chosen already; else, for a host with Messenger, the app picked last time on this device (null when none, so the guest picks); else WhatsApp, the only one.");
  let b = equal(via_fixed, null);
  if (not(b)) {
    return via_fixed;
  }
  if (not(host.messenger)) {
    let r = "whatsapp";
    return r;
  }
  let last = storage_local_get(app_calendar, "guest_details");
  if (last) {
    let r2 = last.via;
    return r2;
  }
  return null;
}
