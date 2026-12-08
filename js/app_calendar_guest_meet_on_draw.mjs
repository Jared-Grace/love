import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_field_title } from "./app_shared_field_title.mjs";
import { app_calendar_guest_card_of } from "./app_calendar_guest_card_of.mjs";
import { app_calendar_guest_app_label } from "./app_calendar_guest_app_label.mjs";
import { list_map } from "./list_map.mjs";
import { app_shared_choice_cards } from "./app_shared_choice_cards.mjs";
export function app_calendar_guest_meet_on_draw(
  step,
  back_button,
  host,
  guest_proofs,
  via_proven,
  on_choose,
) {
  arguments_assert(arguments, 6);
  ("The screen asking a guest proven on both apps which one to meet on; on_choose(v) gets the app pressed.");
  html_clear(step);
  back_button(step);
  app_shared_field_title(step, "Which app do you want to meet on?");
  function card_of(v) {
    let r = app_calendar_guest_card_of(
      v,
      guest_proofs,
      app_calendar_guest_app_label,
    );
    return r;
  }
  let vias = host.messenger ? ["whatsapp", "messenger"] : ["whatsapp"];
  let list = vias.filter(via_proven);
  let cards = list_map(list, card_of);
  app_shared_choice_cards(step, cards, null, on_choose);
}
