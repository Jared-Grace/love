import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { app_calendar_guest_draw_done } from "./app_calendar_guest_draw_done.mjs";
export function app_calendar_guest_booked_draw_done_of(
  booked,
  host,
  proof,
  weekly_booked,
  slug,
  key,
) {
  arguments_assert(arguments, 6);
  ("Answers the drawing of the Booked box for this booking, to hand to on_booked.");
  let app_name = equal(proof.via, "messenger") ? "Messenger" : "WhatsApp";
  function draw_done(box) {
    let r = app_calendar_guest_draw_done({
      box,
      booked,
      host,
      app_name,
      weekly_booked,
      slug,
      key,
    });
    return r;
  }
  return draw_done;
}
