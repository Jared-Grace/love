import { app_calendar_invite_form_via_show } from "./app_calendar_invite_form_via_show.mjs";
import { app_calendar_invite_form_link_make } from "./app_calendar_invite_form_link_make.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_container } from "./app_shared_container.mjs";
import { app_shared_heading } from "./app_shared_heading.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_div } from "./html_div.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_invite_form(parent, key) {
  arguments_assert(arguments, 2);
  ("Draws, on the host's page, a card that makes a booking link for one person: the app their chat is on, and the WhatsApp number or Messenger chat link. The link it hands back opens the times at once, so the host pastes it into that chat with the message shown.");
  ('★ ONLY PASTE IT INTO THE CHAT IT WAS MADE FOR (human, 2026-11-20: "when someone messages me on Meta Messenger or WhatsApp, then I send them a link"). The link holds that person as already proven, so it is the host sending it into their chat that proves it - the card says so, and Open the chat goes to exactly that chat.');
  let card = app_shared_container(parent);
  app_shared_heading(card, "Make a link for one person");
  let intro = html_div_text(
    card,
    "Paste it in their chat. They pick a time at once, with no code. Only send it to the chat you typed here.",
  );
  app_shared_text_deemphasized(intro);
  let via = "whatsapp";
  ('THE APP COMES FIRST, AND THE ONE CHOSEN SHOWS (human, 2026-11-21: "messenger/whatsapp buttons should be before the input? and it should show which one is chosen?"): the choice decides what the box below asks for, so it is made before the box is reached.');
  let via_area = html_div(card);
  ('NO NAME IS ASKED (human, 2026-11-28: "however name doesn\'t need to be collected?"): the number or chat link already says who it is for, and the host\'s lists show that when there is no name - the same reason the guest form stopped asking (human, 2026-11-24: "goal is collect less info").');
  let contact_field = app_shared_field(card);
  let contact_label = html_div_text(contact_field, "");
  let contact = html_input_text(contact_field, "");
  app_shared_input_style(contact);
  function via_pick(value) {
    via = value;
    app_calendar_invite_form_via_show(
      via,
      via_area,
      via_pick,
      contact_label,
      contact,
    );
  }
  app_calendar_invite_form_via_show(
    via,
    via_area,
    via_pick,
    contact_label,
    contact,
  );
  let status = html_div_text(card, "");
  let result = html_div(card);
  async function link_make() {
    let r = await app_calendar_invite_form_link_make(
      contact,
      via,
      key,
      result,
      contact_field,
      status,
      make_button,
    );
    return r;
  }
  let make_button = app_shared_button_green(card, "Make link", link_make);
}
