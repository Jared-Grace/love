import { app_shared_button_done_style_if } from "./app_shared_button_done_style_if.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_centered } from "./html_div_centered.mjs";
import { app_shared_spaced_small_gap } from "./app_shared_spaced_small_gap.mjs";
import { html_style_margin_top } from "./html_style_margin_top.mjs";
import { g_sermon_passage_verses_key } from "./g_sermon_passage_verses_key.mjs";
import { list_includes } from "./list_includes.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { not_equal } from "./not_equal.mjs";
import { html_style_opacity } from "./html_style_opacity.mjs";
export function app_g_verify_home_verse_bar({
  wrap,
  approved_keys,
  open_passage,
  verse_buttons,
  passages,
  pending,
  open_pending,
}) {
  "The row of verse buttons under the hint, one for every passage already written plus a faded one for the verse being written right now, and a tick on each verse the reviewer has already approved. Every button is kept by verse so that whichever one is open can be lit up later without painting the row again.";
  arguments_assert(arguments, 1);
  let bar = html_div_centered(wrap);
  let value = app_shared_spaced_small_gap();
  html_style_margin_top(bar, value);
  function lambda10(passage) {
    let key = g_sermon_passage_verses_key(passage);
    let is_approved = list_includes(approved_keys, key);
    let label = is_approved ? "v" + key + " ✓" : "v" + key;
    function lambda9() {
      open_passage(passage);
    }
    let button = app_shared_button(bar, label, lambda9);
    app_shared_button_done_style_if(is_approved, false, button);
    verse_buttons[key] = button;
  }
  passages.forEach(lambda10);
  if (not_equal(pending, null)) {
    function lambda11() {
      open_pending(pending);
    }
    let pb = app_shared_button(bar, "v" + pending, lambda11);
    html_style_opacity(pb, "0.5");
    verse_buttons[pending] = pb;
  }
}
