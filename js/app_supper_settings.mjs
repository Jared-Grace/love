import { app_shared_screen_set_home } from "./app_shared_screen_set_home.mjs";
import { app_shared_bible_screen_open } from "./app_shared_bible_screen_open.mjs";
import { app_shared_font_size_buttons } from "./app_shared_font_size_buttons.mjs";
import { app_shared_bible_languages_text } from "./app_shared_bible_languages_text.mjs";
import { app_shared_screen_later } from "./app_shared_screen_later.mjs";
import { app_supper_versions } from "./app_supper_versions.mjs";
import { app_shared_button_wide } from "./app_shared_button_wide.mjs";
export async function app_supper_settings(context) {
  "The one gear on the supper page opens this. The size of the letters and the choice of languages both live here, so the bar stays about the passages (human 2026-12-05: settings for font size, and the language choice in settings).";
  async function back() {
    await app_shared_screen_set_home(context);
  }
  let root = app_shared_bible_screen_open(context, back);
  app_shared_font_size_buttons(root, context);
  let languages_text = app_shared_bible_languages_text();
  let open_languages = app_shared_screen_later(context, app_supper_versions);
  app_shared_button_wide(root, languages_text, open_languages);
}
