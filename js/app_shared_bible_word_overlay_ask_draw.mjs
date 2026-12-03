import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_bible_word_search_google_text_get } from "./app_shared_bible_word_search_google_text_get.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { app_shared_bible_word_ask_llms_draw } from "./app_shared_bible_word_ask_llms_draw.mjs";
export function app_shared_bible_word_overlay_ask_draw(r) {
  arguments_assert(arguments, 1);
  ("The foot of a word's or a phrase's card: the Google search, then the AIs to ask.");
  let google = property_get(r, "google");
  let recent_names = property_get(r, "recent_names");
  let choices = property_get(r, "choices");
  let text = app_shared_bible_word_search_google_text_get();
  app_shared_button(choices, text, google);
  let question = property_get(r, "question");
  app_shared_bible_word_ask_llms_draw(choices, question, recent_names);
}
