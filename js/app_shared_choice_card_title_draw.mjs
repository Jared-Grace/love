import { arguments_assert } from "./arguments_assert.mjs";
import { html_span } from "./html_span.mjs";
import { app_shared_style_control_font_size } from "./app_shared_style_control_font_size.mjs";
import { html_style_font_size } from "./html_style_font_size.mjs";
import { property_get } from "./property_get.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
export function app_shared_choice_card_title_draw(label, parts) {
  arguments_assert(arguments, 2);
  ('The title is a list of parts, each {text, bold}, so the words that decide - a date, a time, how often - stand out in bold inside the sentence (human, 2026-11-25: "can the date and time and frequence be bold?").');
  let title = html_span(label);
  let value = app_shared_style_control_font_size();
  html_style_font_size(title, value);
  for (let part of parts) {
    let text = property_get(part, "text");
    let piece = html_span_text(title, text);
    if (property_get(part, "bold")) {
      html_style_assign(piece, {
        "font-weight": "bold",
      });
    }
  }
}
