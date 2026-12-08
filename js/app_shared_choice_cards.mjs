import { app_shared_choice_cards_choice } from "./app_shared_choice_cards_choice.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_div } from "./html_div.mjs";
export function app_shared_choice_cards(parent, choices, chosen, on_choose) {
  arguments_assert(arguments, 4);
  ("$plain parent");
  ("$plain choices");
  ("$plain chosen");
  ("$plain on_choose");
  ("Big choice cards stacked one under another, one per choice - each an object with a key, a title (a list of {text, bold} parts), the sentence under it (details), and disabled - acting as radio buttons: the one whose key is chosen is ticked, green and ringed; pressing another hands on_choose its key. The caller draws them again with the new key.");
  ("Dressed as the karate app's device question (human, 2026-11-25: \"in karate app there's some kind of ui for like radio buttons but better looking - can you use something like that (DRY)\"): the same scaled-up tick box, the same green, the same ring.");
  ("The whole card takes the tap, not the little box inside it - a box is a hard thing to hit with a thumb.");
  ("A disabled card is drawn faded and takes no tap, with its sentence saying why, so a reader sees the choice exists and why it is shut rather than wondering where it went.");
  let cards = html_div(parent);
  app_shared_choice_cards_choice(choices, chosen, cards, on_choose);
  return cards;
}
