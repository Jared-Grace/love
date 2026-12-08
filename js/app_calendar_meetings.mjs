import { app_calendar_meetings_meeting } from "./app_calendar_meetings_meeting.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_clear } from "./html_clear.mjs";
import { not } from "./not.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_calendar_proofs_waiting } from "./app_calendar_proofs_waiting.mjs";
import { equal } from "./equal.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { html_centered } from "./html_centered.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
export async function app_calendar_meetings(
  box,
  key,
  link,
  on_change,
  empty_shown,
) {
  arguments_assert(arguments, 5);
  ("link is the host's booking link, for the reply to a guest whose code arrived, or null on a guest's page, which has no codes to confirm.");
  ('empty_shown says whether an empty list still draws, as "Your meetings" over "None yet.". The host\'s page passes true, because no bookings is news to a host. The guest\'s page passes false and draws nothing, because the list sits at the top of the guest\'s page, and an empty heading there is the first thing a returning guest would see while telling them nothing.');
  ("on_change runs after a cancel, so whatever else the page shows can catch up - the guest's open hours above, where the freed time must show again (a cancel left a weekday saying it was unavailable until the page was reloaded).");
  ("Draws, inside box, every upcoming meeting the session key belongs to - the ones it booked and the ones it hosts - soonest first, and draws them again after any change.");
  ("A meeting still waiting says so. The guest sees the code and a button that opens WhatsApp to the host with it typed, to send again. The host sees who booked and a place to type the number the code came from, then confirm. Both may cancel.");
  ("A Messenger meeting is confirmed with the link to the sender's profile instead of a number, and once confirmed the host can open that profile.");
  ("Everything a guest typed is drawn as plain text, never markup, because the host's page shows it.");
  ("The box is emptied only once the answer is in, so the meetings already drawn stay on screen through the wait instead of leaving a blank that reads as nothing happening.");
  let answer = await calendar_api_call("GET", "upcoming", {}, key);
  html_clear(box);
  if (not(answer.body.ok)) {
    html_div_text(box, "Could not load your meetings. Try again later.");
    return;
  }
  let meetings = answer.body.meetings;
  ("A host sees first the guests waiting for them to see a code arrive, since each is waiting on the host before they can pick a time. A guest's answer holds none.");
  async function redraw() {
    await app_calendar_meetings(box, key, link, on_change, empty_shown);
  }
  let proofs = property_get_or(answer.body, "proofs", []);
  app_calendar_proofs_waiting(box, proofs, key, link, redraw);
  let empty = equal(meetings.length, 0);
  if (empty && not(empty_shown)) {
    return;
  }
  let heading = app_shared_heading(box, "Your meetings");
  html_centered(heading);
  if (empty) {
    let none = html_div_text(box, "None yet.");
    app_shared_text_deemphasized(none);
    return;
  }
  app_calendar_meetings_meeting(
    meetings,
    box,
    key,
    link,
    on_change,
    empty_shown,
  );
}
