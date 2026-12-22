import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_host_link } from "./calendar_host_link.mjs";
import { html_div } from "./html_div.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_host_reminders } from "./app_calendar_host_reminders.mjs";
import { app_calendar_meetings } from "./app_calendar_meetings.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export async function app_calendar_host_meetings_draw(
  area,
  settings,
  key,
  cancelled,
  signed_out,
) {
  arguments_assert(arguments, 5);
  let host_now = settings.host;
  let link = host_now ? calendar_host_link(host_now.slug) : null;
  ("Reminders due today sit above the meetings, each in its own box, since the meetings list empties its box whenever it redraws. A cancel redraws the reminders too, so a cancelled guest is never reminded.");
  let reminders_box = html_div(area);
  let meetings_box = html_div(area);
  async function changed() {
    await cancelled();
    html_clear(reminders_box);
    await app_calendar_host_reminders(reminders_box, key);
  }
  await app_calendar_meetings(meetings_box, key, link, changed, true);
  await app_calendar_host_reminders(reminders_box, key);
  ('Sign out sits at the foot of home (human, 2026-11-22: "Sign out"); signed_out is the page\'s, since the host key is kept by the page.');
  app_shared_button_uncolored(area, "Sign out", signed_out);
}
