import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_container_centered } from "./app_shared_container_centered.mjs";
import { equal } from "./equal.mjs";
import { calendar_person_label } from "./calendar_person_label.mjs";
import { html_div_text_content } from "./html_div_text_content.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_calendar_proofs_waiting_proof_confirm } from "./app_calendar_proofs_waiting_proof_confirm.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_proofs_waiting_proof(
  proofs,
  box,
  key,
  link,
  on_confirmed,
) {
  arguments_assert(arguments, 5);
  for (let proof of proofs) {
    let card = app_shared_container_centered(box);
    let messenger = equal(proof.via, "messenger");
    let app_name = messenger ? "Messenger" : "WhatsApp";
    let who = calendar_person_label(
      proof.name,
      proof.whatsapp,
      proof.profile_given,
    );
    html_div_text_content(
      card,
      who + " - code " + proof.code + " on " + app_name,
    );
    let status = html_div_text(card, "");
    let sender = null;
    if (messenger) {
      ('THE HOST PASTES THE PROFILE THEY SEE, as on WhatsApp the number (human, 2026-11-28, chose "Treat Messenger the same as WhatsApp"): the guest types no link, so the box starts empty and what is pasted becomes their profile.');
      let hint = html_div_text(
        card,
        "When the code arrives, open the sender's profile and paste its link. That becomes their profile:",
      );
      app_shared_text_deemphasized(hint);
      sender = html_input_text(card, "facebook.com/their.name");
      app_shared_input_style(sender);
    } else {
      let hint2 = html_div_text(
        card,
        "When the code arrives, type the number it came from. That becomes their number:",
      );
      app_shared_text_deemphasized(hint2);
      sender = html_input_text(card, "+1 555 123 4567");
      app_shared_input_style(sender);
    }
    async function proof_confirm() {
      let r = await app_calendar_proofs_waiting_proof_confirm({
        sender,
        status,
        confirm_button,
        messenger,
        proof,
        key,
        who,
        link,
        card,
        on_confirmed,
      });
      return r;
    }
    let confirm_button = app_shared_button_green(
      card,
      "Confirm",
      proof_confirm,
    );
  }
}
