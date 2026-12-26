import { list_includes } from "./list_includes.mjs";
import { app_shared_button_done_style_if } from "./app_shared_button_done_style_if.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { app_shared_verse_selected_background_color } from "./app_shared_verse_selected_background_color.mjs";
import { html_style_background_color_set } from "./html_style_background_color_set.mjs";
import { object_property_names } from "./object_property_names.mjs";
export function app_g_verify_home_highlight_selected(
  selected_key,
  verse_buttons,
  approved_keys,
) {
  arguments_assert(arguments, 3);
  ("An approved verse stays green when another is chosen, and the chosen one is a deep green when approved - the same greens the Bible recorder gives a recorded passage.");
  function lambda8(k) {
    let is_selected = equal(k, selected_key);
    let bg = is_selected ? app_shared_verse_selected_background_color() : "";
    let button = verse_buttons[k];
    html_style_background_color_set(button, bg);
    let is_approved = list_includes(approved_keys, k);
    app_shared_button_done_style_if(is_approved, is_selected, button);
  }
  object_property_names(verse_buttons).forEach(lambda8);
}
