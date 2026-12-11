import { app_shared_app_fn_set } from "./app_shared_app_fn_set.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_mobile_default_font_size } from "./app_shared_mobile_default_font_size.mjs";
import { html_hash_object_get } from "./html_hash_object_get.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
import { app_calendar_host_key } from "./app_calendar_host_key.mjs";
import { html_div } from "./html_div.mjs";
import { app_calendar_guest_draw_make } from "./app_calendar_guest_draw_make.mjs";
import { app_calendar_guest_rest_draw } from "./app_calendar_guest_rest_draw.mjs";
import { app_calendar_host_open_make } from "./app_calendar_host_open_make.mjs";
import { not } from "./not.mjs";
import { app_shared_footer } from "./app_shared_footer.mjs";
export async function app_calendar(context) {
  "the /calendar page. A guest opening a host's link (#host=<name>) sees that host's open hours and books one without signing in; a guest who has booked on this device, or opens their private link (#key=), sees their meetings. A host signs in at the bottom and sees their hours, their booking link and who is waiting for a code.";
  "Guests never sign in: a first booking hands back a private key, kept on this device. The host's key is kept apart from it, so the owner booking someone else's hours books as a guest.";
  app_shared_app_fn_set(context, app_calendar);
  let root = property_get(context, "root");
  app_shared_mobile_default_font_size(context);
  let hash = html_hash_object_get();
  let slug = hash.host ?? null;
  let guest_key = hash.key ?? storage_local_get(app_calendar, "guest_key");
  let host_key = app_calendar_host_key(hash);
  ("The guest's meetings sit above the booking screen, so a guest who has booked sees it first and cannot miss it (human: \"if booked, show the meetings at the top, not bottom? so they can't miss it?\").");
  let booked_area = html_div(root);
  let meetings_area = html_div(root);
  let guest_area = html_div(root);
  ('Sharing is one of the booking card\'s main choices, not a card of its own under it (human, 2026-11-25: "Share this website with someone else ... would be the main choices"), so the page has no share area.');
  ('A guest can delete everything the calendar keeps about them, from the device that holds their key (human, 2026-11-30, chose a delete button before the privacy page promises one, "but safe"). It sits in its own area under the booking screen, so redrawing the booking screen after a booking never takes it away.');
  let forget_area = html_div(root);
  let host_area = html_div(root);
  let guest = app_calendar_guest_draw_make({
    hash,
    slug,
    guest_key,
    booked_area,
    meetings_area,
    guest_area,
    forget_area,
  });
  await guest.guest_show();
  await guest.show_meetings();
  async function guest_back(host_open_given) {
    await guest.guest_show();
    await guest.show_meetings();
    let guest_key2 = guest.guest_key_get();
    app_calendar_guest_rest_draw(
      slug,
      guest_key2,
      guest_area,
      host_area,
      host_open_given,
    );
  }
  let host_open = app_calendar_host_open_make(
    host_area,
    [guest_area, meetings_area, booked_area, forget_area],
    host_key,
    guest_back,
  );
  if (host_key && not(slug)) {
    await host_open();
  } else {
    let guest_key3 = guest.guest_key_get();
    app_calendar_guest_rest_draw(
      slug,
      guest_key3,
      guest_area,
      host_area,
      host_open,
    );
  }
  app_shared_footer(root);
}
