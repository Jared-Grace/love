import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { greater_than } from "./greater_than.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { not } from "./not.mjs";
import { app_calendar_guest_proof_for } from "./app_calendar_guest_proof_for.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_calendar_share_link_draw } from "./app_calendar_share_link_draw.mjs";
export function app_calendar_guest_apps_show(
  step,
  free,
  booking_window,
  host,
  via_proven,
  meet_on_show,
  guest_proofs,
  app_label,
  app_show,
  form_show,
  back_button,
  slug,
) {
  arguments_assert(arguments, 12);
  html_clear(step);
  ('THE MAIN CHOICES ARE ACTIONS (human, 2026-11-25: "Book meeting on WhatsApp / Confirm your Messenger / Change your WA# / Share this website with someone else ... would be the main choices"): each app says what can be done on it now - book, send the code already asked for, or confirm first - then a change for each app already confirmed, then sharing. Host sign in stays its own section under the card.');
  ('A host with no open time says so at the top of the first screen (human, 2026-11-25: "on the main page, it should say if completely booked/no dates available"), so nobody presses Book only to learn it there. Confirming an app still works: the guest is ready when times open.');
  if (equal(free.body.slots.length, 0)) {
    let none_line = html_div_text(
      step,
      "No times are open in the next " +
        booking_window.days_ahead +
        " days - all booked or closed. Please check back later.",
    );
    html_style_assign(none_line, {
      "font-weight": "bold",
      "margin-bottom": "0.6em",
    });
  }
  let vias = host.messenger ? ["whatsapp", "messenger"] : ["whatsapp"];
  ('BOTH APPS CONFIRMED ⇒ ONE BOOK BUTTON (human, 2026-11-25: "if both are confirmed then it has book meeting button and then they choose which later?"); which app is then its own screen. With one app confirmed, its Book button names it and that screen is skipped.');
  let proven_vias = vias.filter(via_proven);
  let both = greater_than(proven_vias.length, 1);
  if (both) {
    app_shared_button_green(step, "Book a meeting", meet_on_show);
  }
  ('A CONFIRMED APP COMES FIRST (human, 2026-11-28: "if FB confirmed, then it should appear first before confirm WA#"): its Book button is the step the guest can take now, so it stands above a Confirm still to do.');
  function via_unproven(v) {
    let b = via_proven(v);
    let unproven = not(b);
    return unproven;
  }
  let v2 = vias.filter(via_unproven);
  let vias_ordered = proven_vias.concat(v2);
  for (let v of vias_ordered) {
    let p = app_calendar_guest_proof_for(v, guest_proofs);
    if (both && p && p.proven) {
      continue;
    }
    let label = app_label(v);
    ('MESSENGER NAMES WHAT IS CONFIRMED (human, 2026-11-25: "Confirm your Facebook profile to meet on Messenger" ... "instead of \\"Send your FB MSG code\\""): before the guest is proven, code sent or not, the button says it is the profile being checked and what for. WhatsApp keeps its words.');
    ('WHATSAPP NAMES THE NUMBER (human, 2026-11-26: "button should be Confirm your WhatsApp phone number"), code sent or not, as Messenger names the profile. Read as this first-screen button; the form\'s Get your code button was the other reading, and kept its words.');
    let unproven_words = equal(v, "messenger")
      ? "Confirm your Facebook profile to meet on Messenger"
      : "Confirm your WhatsApp phone number";
    let words = p && p.proven ? "Book a meeting on " + label : unproven_words;
    async function pick() {
      await app_show(v);
    }
    ('NOTHING CONFIRMED ⇒ EVERY CONFIRM BUTTON GREEN (human, 2026-11-28: "what about if nothing is confirmed then make both confirm buttons green?"): confirming is then the only next step, whichever app. Once one app is confirmed, its Book button is the green one and the other app\'s Confirm goes plain, as booking is then the next step.');
    let none_proven = equal(proven_vias.length, 0);
    if ((p && p.proven) || none_proven) {
      app_shared_button_green(step, words, pick);
    } else {
      app_shared_button_uncolored(step, words, pick);
    }
  }
  for (let v of vias) {
    let p = app_calendar_guest_proof_for(v, guest_proofs);
    if (not(p && p.proven)) {
      continue;
    }
    async function change() {
      await form_show(v);
    }
    app_shared_button_uncolored(
      step,
      equal(v, "messenger")
        ? "Change your Facebook profile"
        : "Change your WhatsApp number",
      change,
    );
  }
  function share_show() {
    html_clear(step);
    back_button(step);
    app_calendar_share_link_draw(step, slug);
  }
  app_shared_button_uncolored(
    step,
    "Share this page with someone else",
    share_show,
  );
}
