import { arguments_assert } from "./arguments_assert.mjs";
import { each } from "./each.mjs";
import { html_clear } from "./html_clear.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_calendar_host } from "./app_calendar_host.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { app_calendar_host_signed_in_key } from "./app_calendar_host_signed_in_key.mjs";
import { function_one_at_a_time } from "./function_one_at_a_time.mjs";
import { firebase_sign_out } from "./firebase_sign_out.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
export function app_calendar_host_open_make(
  host_area,
  guest_areas,
  host_key,
  guest_back,
) {
  arguments_assert(arguments, 4);
  ("Answers host_open, which draws the host page in host_area, signing in first when this device holds no working host key. host_key is the key read at load, or null; every writer and reader of it is in here. Signing out clears it, then guest_back(host_open) draws the guest page again.");
  ('ONE SIGN-IN OR SIGN-OUT AT A TIME (human, 2026-11-28: "just saw two host sign out (or maybe sign in) - not sure how"): each clears the host area, waits, then draws; a second tap during the wait drew a second copy, so it is ignored until the first is done.');
  async function open_run() {
    "Signing in as host clears the booking screen and the guest's meetings above (human: the button \"doesn't remove top\"), so the host page stands alone.";
    each([host_area, ...guest_areas], html_clear);
    ('2026-11-15: a line says it is loading while the host\'s settings and the sign-in are fetched; the page sat blank white meanwhile (human: "host sign in just blank white for a while - maybe should show loading?"). The host screen clears it once its settings arrive.');
    html_div_text(host_area, "Loading...");
    if (host_key) {
      let drawn = await app_calendar_host(host_area, host_key, host_sign_out);
      if (drawn) {
        return;
      }
      host_key = null;
      storage_local_set(app_calendar, "host_key", null);
    }
    host_key = await app_calendar_host_signed_in_key(host_area);
    if (host_key) {
      await app_calendar_host(host_area, host_key, host_sign_out);
    }
  }
  let host_open = function_one_at_a_time(open_run);
  async function sign_out_run() {
    "Signing out forgets the host key in this browser and signs it out of the site's account, then shows the sign-in button again. The session itself stays valid on the server until sessions can be ended there.";
    host_key = null;
    storage_local_set(app_calendar, "host_key", null);
    await firebase_sign_out();
    html_clear(host_area);
    ('Signing out draws the guest page again - booking screen, share link, meetings - as a fresh load would, since signing in had cleared it (human, 2026-11-25: "signing out of host just has the link for someone else at the top, but not the other content to book meeting").');
    await guest_back(host_open);
    app_shared_toast("Signed out.");
  }
  let host_sign_out = function_one_at_a_time(sign_out_run);
  return host_open;
}
