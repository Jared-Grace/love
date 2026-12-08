import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_calendar_meetings } from "./app_calendar_meetings.mjs";
import { app_shared_confirm_over_red } from "./app_shared_confirm_over_red.mjs";
import { app_shared_button_red } from "./app_shared_button_red.mjs";
export function app_calendar_meeting_cancel_draw({
  card,
  meeting,
  status,
  key,
  box,
  link,
  on_change,
  empty_shown,
}) {
  arguments_assert(arguments, 1);
  async function cancel() {
    let cancelled = await calendar_api_call(
      "POST",
      "cancel",
      {
        id: meeting.id,
      },
      key,
    );
    if (not(cancelled.body.ok)) {
      html_text_content_set(status, "Could not cancel. Try again.");
      return;
    }
    await app_calendar_meetings(box, key, link, on_change, empty_shown);
    await on_change();
  }
  ('Cancel asks first, in a box over the page (human, 2026-11-24: "cancel meeting button should confirm dialog"): a cancel frees the time for anyone, so a slip of the finger could lose it.');
  function cancel_ask() {
    app_shared_confirm_over_red(
      "Cancel this meeting? Its time is then open for anyone to book.",
      "Yes, cancel the meeting",
      "Keep your meeting",
      cancel,
    );
  }
  ('ONE VOICE: "your" (human, 2026-11-26, chose it after asking "Should first/second person be consistent?" of "Your meetings" over "Cancel my meeting"): the page is the host speaking to the guest, buttons included.');
  app_shared_button_red(card, "Cancel your meeting", cancel_ask);
}
