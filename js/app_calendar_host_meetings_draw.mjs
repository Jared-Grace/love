import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_host_link } from "./calendar_host_link.mjs";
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
  await app_calendar_meetings(area, key, link, cancelled, true);
  ('Sign out sits at the foot of home (human, 2026-11-22: "Sign out"); signed_out is the page\'s, since the host key is kept by the page.');
  app_shared_button_uncolored(area, "Sign out", signed_out);
}
