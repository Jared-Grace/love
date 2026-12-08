import { arguments_assert } from "./arguments_assert.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
export function app_calendar_guest_chosen_line_set(chosen_line, words, big) {
  arguments_assert(arguments, 3);
  ('The picked date and time stand out larger than the prompts before it (human: "choosen date/time should be larger font").');
  html_text_content_set(chosen_line, words);
  html_style_assign(chosen_line, {
    "font-size": big ? "1.3em" : "",
    "font-weight": big ? "bold" : "",
  });
}
