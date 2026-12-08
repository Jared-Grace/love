import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_shared_color_red_dark } from "./app_shared_color_red_dark.mjs";
import { app_shared_content_edge_gap } from "./app_shared_content_edge_gap.mjs";
export function app_shared_choice_card_unavailable_draw(label, unavailable) {
  arguments_assert(arguments, 2);
  ('A card may add unavailable: a line, under the sentence, for what this choice cannot give, drawn in dark red after a cross so it reads apart from what it does give (human, 2026-11-25: "I am not available to meet on these Mondays at ... (and different color or style so it\'s clear unavailable)"). Empty draws nothing.');
  if (equal(unavailable, "")) {
    return;
  }
  let unavailable_line = html_div_text(label, "❌ " + unavailable);
  html_style_assign(unavailable_line, {
    color: app_shared_color_red_dark(),
    "font-weight": "bold",
    "margin-top": app_shared_content_edge_gap(),
  });
}
