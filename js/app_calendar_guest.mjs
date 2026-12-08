import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_container } from "./app_shared_container.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { calendar_host_window } from "./calendar_host_window.mjs";
import { app_shared_heading_big } from "./app_shared_heading_big.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_calendar_guest_proof_chosen } from "./app_calendar_guest_proof_chosen.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { app_calendar_guest_app_where_text } from "./app_calendar_guest_app_where_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_div } from "./html_div.mjs";
import { app_calendar_guest_steps } from "./app_calendar_guest_steps.mjs";
export async function app_calendar_guest(parent, slug, key, on_key, on_booked) {
  arguments_assert(arguments, 5);
  ("on_booked(draw) runs once a booking is written; draw(box) draws what was booked and the guest's link into box. The page draws it at its top and goes back to its home screen, the guest's meetings with the hours under them (human, 2026-11-24: \"when booked meeting should take back to home screen that says your meetings but the info should be at the top\").");
  ("The booking screen a guest reaches from a host's link (#host=<slug>): first how to reach them and a code to send the host, then - once the host has seen the code arrive - the host's open hours in the guest's own clock and a Book that is final at once.");
  ("key is the guest's session key, or null. The first code answers a new key, handed to on_key so the page keeps it; the guest never signs in.");
  ("A host who has set a Messenger name lets the guest pick WhatsApp or Messenger; a Messenger guest gives no number, and sends the code from Messenger instead.");
  ("Hours are drawn in the guest's own time zone, read from the browser; the booking sends that zone so the host's page can say it.");
  let card = app_shared_container(parent);
  let free = await calendar_api_call(
    "GET",
    "free",
    {
      host: slug,
    },
    key,
  );
  if (not(free.body.ok)) {
    let words = equal(free.body.reason, "no_host")
      ? "This booking link is not in use."
      : "Could not load the open hours. Try again later.";
    html_div_text(card, words);
    return;
  }
  let host = free.body.host;
  let booking_window = calendar_host_window(host);
  ('The card\'s name is its biggest line, above the meeting length (human, 2026-11-25: "top main card has book a meeting be more prominent").');
  app_shared_heading_big(card, "Book a meeting with " + host.name);
  let zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  ('The length stands out on its own line, as big as a heading (human: "What about making the 25 minutes stand out more visually?").');
  app_shared_heading(card, host.meeting_minutes + " minutes (or less)");
  ('★ A GUEST MAY BE PROVEN ON BOTH APPS (human, 2026-11-24: "it should allow multiple communications as confirmed"). The page meets on the app they chose last on this device, when they have asked to be proven on it; otherwise on the one they asked for last. A server from before the list existed answers only proof, the newest.');
  let guest_proofs = property_get_or(
    free.body,
    "guest_proofs",
    free.body.proof ? [free.body.proof] : [],
  );
  let proof = app_calendar_guest_proof_chosen(guest_proofs);
  let zone_line = html_div_text_content(
    card,
    app_calendar_guest_app_where_text(proof, host) +
      " Times are in your time zone: " +
      zone,
  );
  app_shared_text_deemphasized(zone_line);
  ('A guest already holding the most meetings this host allows sees no hours, only how to free one: their meetings are drawn above, each with a Cancel, and a cancel draws this screen again (human: "so that you only see existing meeting, and you can cancel to schedule a new one").');
  let guest = free.body.guest;
  if (guest && guest.full) {
    html_div_text(
      card,
      "You have " +
        guest.held +
        (equal(guest.held, 1) ? " upcoming meeting" : " upcoming meetings") +
        " with " +
        host.name +
        ", the most allowed. To book another time, cancel one first.",
    );
    return;
  }
  let step = html_div(card);
  await app_calendar_guest_steps({
    parent,
    step,
    slug,
    key,
    on_key,
    on_booked,
    free,
    host,
    booking_window,
    zone,
    guest_proofs,
    proof,
  });
}
