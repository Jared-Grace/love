import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_backup_state } from "./app_bible_record_backup_state.mjs";
import { list_add_if_not_includes } from "./list_add_if_not_includes.mjs";
import { property_get } from "./property_get.mjs";
import { app_bible_record_backup_draw_one } from "./app_bible_record_backup_draw_one.mjs";
import { html_text_set } from "./html_text_set.mjs";
export function app_bible_record_backup_label(button) {
  "Labels one passage's Back up button as the recorder redraws: while a backup of all videos runs - started from any passage - it shows that backup's progress, otherwise the button's own words (human 2026-12-02: can the progress keep showing on other passages?). The button joins the ones the backup draws on.";
  arguments_assert(arguments, 1);
  let state = app_bible_record_backup_state();
  let list = property_get(state, "buttons");
  list_add_if_not_includes(list, button);
  if (property_get(state, "running")) {
    app_bible_record_backup_draw_one(button);
  } else {
    html_text_set(button, "🔄 Back up all unsent videos");
  }
}
