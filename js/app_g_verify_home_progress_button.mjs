import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_centered } from "./html_div_centered.mjs";
import { app_shared_spaced_small_gap } from "./app_shared_spaced_small_gap.mjs";
import { html_style_margin_bottom } from "./html_style_margin_bottom.mjs";
import { app_g_chapter_chooser_progress_panel } from "./app_g_chapter_chooser_progress_panel.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { equal } from "./equal.mjs";
export function app_g_verify_home_progress_button(
  wrap,
  done,
  chapter_code,
  go,
) {
  "The button on the verify page that lists the books under way; it is left off while no book has a passage approved and is still unfinished.";
  arguments_assert(arguments, 4);
  let progress = done.progress || [];
  if (equal(progress.length, 0)) {
    return;
  }
  let bar = html_div_centered(wrap);
  let gap = app_shared_spaced_small_gap();
  html_style_margin_bottom(bar, gap);
  let destination = "Books in progress";
  function on_press() {
    app_g_chapter_chooser_progress_panel(destination, done, chapter_code, go);
  }
  app_shared_button(bar, destination, on_press);
}
