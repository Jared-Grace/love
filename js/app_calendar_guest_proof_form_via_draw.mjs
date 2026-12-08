import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { app_shared_choice_row } from "./app_shared_choice_row.mjs";
export function app_calendar_guest_proof_form_via_draw(
  via_area,
  host,
  via_fixed,
  via,
  choice_pick,
) {
  arguments_assert(arguments, 5);
  html_clear(via_area);
  if (not(host.messenger)) {
    return;
  }
  let b = equal(via_fixed, null);
  if (not(b)) {
    return;
  }
  ('MARKED THE SHARED WAY (human, 2026-11-21: "DRY with buttons that are like radio buttons?"): the host\'s invite card asks the same question, so both draw it with one row.');
  ("CONFIRMING, NOT YET CHOOSING A MEETING (human, 2026-11-24: \"they shouldn't choose how to meet yet they're just confirming\"): this row picks only which app the code is sent from, so it is asked that way. Read as words, not as dropping the row: the code still has to come from one app. The other reading - no row at all, both fields asked, a code per field filled - was not built.");
  let choices = [
    {
      key: "whatsapp",
      text: "WhatsApp",
    },
    {
      key: "messenger",
      text: "Facebook Messenger",
    },
  ];
  app_shared_choice_row(
    via_area,
    "Send your code from:",
    choices,
    via,
    choice_pick,
  );
}
