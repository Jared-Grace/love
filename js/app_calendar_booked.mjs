import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
export async function app_calendar_booked(
  draw,
  booked_area,
  show_meetings,
  guest_show,
) {
  arguments_assert(arguments, 4);
  ('A booking goes back to the home screen - what was booked and the guest\'s link on top, then their meetings, then the hours - and scrolls to the top so the booked line is the first thing seen (human, 2026-11-24: "when booked meeting should take back to home screen that says your meetings but the info should be at the top").');
  html_clear(booked_area);
  draw(booked_area);
  await show_meetings();
  await guest_show();
  window.scrollTo(0, 0);
}
