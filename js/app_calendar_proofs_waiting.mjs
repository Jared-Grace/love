import { app_calendar_proofs_waiting_proof } from "./app_calendar_proofs_waiting_proof.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { html_centered } from "./html_centered.mjs";
export function app_calendar_proofs_waiting(
  box,
  proofs,
  key,
  link,
  on_confirmed,
) {
  arguments_assert(arguments, 5);
  ("link is the host's booking link, put in the reply so the guest can open it and pick a time (human, 2026-11-27: \"After receiving code, could I just send them the URL to schedule a meeting? and next time they refresh the url they'll have a choice to schedule a meeting?\"). It opens the guest's own page because their key stays on their device. null where no link is known; the reply then says to open the page again.");
  ("Draws, inside box, the guests waiting for the host to see their code arrive - each with the code, a place to say who it came from, and Confirm. Nothing is drawn when none wait.");
  ("★ THE HOST TYPES THE NUMBER THEY SEE, NEVER ONE FILLED IN. A WhatsApp proof is the number the code arrived from, so the box starts empty: filled with the number the guest typed, a Confirm would prove nothing. A Messenger proof is the same with the profile link the code arrived from.");
  ("Once confirmed, a short message to send the guest is shown with Copy and a link that opens the chat, because the guest is waiting to hear back before they can pick a time. on_confirmed then draws the host's lists again.");
  if (equal(proofs.length, 0)) {
    return;
  }
  let heading = app_shared_heading(box, "Waiting for a code");
  html_centered(heading);
  app_calendar_proofs_waiting_proof(proofs, box, key, link, on_confirmed);
}
