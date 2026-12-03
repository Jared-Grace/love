import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_words_highlight_clear } from "./app_shared_bible_words_highlight_clear.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { app_shared_bible_words_highlight } from "./app_shared_bible_words_highlight.mjs";
export function app_shared_bible_word_select(span) {
  arguments_assert(arguments, 1);
  ("Highlights one drawn Bible word as the first end of a phrase, in place of any selected before.");
  ("THE SELECTION IS KEPT ON THE PAGE ITSELF, as a mark on the drawn word, so drawing another chapter forgets it and no word that is no longer there can stay selected.");
  app_shared_bible_words_highlight_clear();
  let element = html_component_element_get(span);
  app_shared_bible_words_highlight([element]);
  element.setAttribute("data-bible-word-selected", "");
}
