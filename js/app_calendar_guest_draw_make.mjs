import { arguments_assert } from "./arguments_assert.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { app_calendar_guest_show } from "./app_calendar_guest_show.mjs";
import { app_calendar_meetings } from "./app_calendar_meetings.mjs";
import { app_calendar_forget_draw } from "./app_calendar_forget_draw.mjs";
import { app_calendar_hash_key_drop } from "./app_calendar_hash_key_drop.mjs";
import { app_shared_data_delete_request_send } from "./app_shared_data_delete_request_send.mjs";
import { each } from "./each.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { app_calendar_booked } from "./app_calendar_booked.mjs";
export function app_calendar_guest_draw_make({
  hash,
  slug,
  guest_key,
  booked_area,
  meetings_area,
  guest_area,
  forget_area,
}) {
  arguments_assert(arguments, 1);
  ("The guest half of the calendar page: answers guest_show (the booking screen), show_meetings (the guest's meetings and the delete button) and guest_key_get. guest_key is the key read at load, or null; a first booking and a delete change it, and every writer of it is in here, so the page asks guest_key_get for it rather than keeping a copy.");
  function guest_key_keep(k) {
    guest_key = k;
    storage_local_set(app_calendar, "guest_key", k);
  }
  function guest_key_get() {
    return guest_key;
  }
  async function guest_show() {
    let r2 = await app_calendar_guest_show(
      slug,
      guest_area,
      guest_key,
      guest_key_keep,
      booked,
    );
    return r2;
  }
  async function show_meetings() {
    if (guest_key) {
      await app_calendar_meetings(
        meetings_area,
        guest_key,
        null,
        changed,
        false,
      );
    }
    app_calendar_forget_draw(forget_area, guest_key_get, forgotten);
  }
  async function forgotten() {
    "The key goes from this browser (the delete forgets it there) and from the address.";
    guest_key = null;
    app_calendar_hash_key_drop(hash, slug);
    ("Deleting your details also asks for everything else this device has sent to be deleted - its messages, its daily opens, its device reports - so one button covers it all, and a person who pressed it is not left with some of themselves still kept.");
    await app_shared_data_delete_request_send();
    each([booked_area, meetings_area, forget_area], html_clear);
    await guest_show();
    app_shared_toast("Your details are deleted.");
  }
  async function changed() {
    'A change to the meetings - a cancel - takes the "Booked" box off the top too, since it may name the meeting just cancelled (human, 2026-11-24: "if book meeting and cancel then \\"Booked\\" at the top should go away?").';
    html_clear(booked_area);
    await guest_show();
  }
  async function booked(draw) {
    let r = await app_calendar_booked(
      draw,
      booked_area,
      show_meetings,
      guest_show,
    );
    return r;
  }
  let r3 = {
    guest_show,
    show_meetings,
    guest_key_get,
  };
  return r3;
}
