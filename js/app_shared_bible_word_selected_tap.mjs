import { arguments_assert } from "./arguments_assert.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { html_body_marked_all } from "./html_body_marked_all.mjs";
import { equal } from "./equal.mjs";
import { app_shared_bible_words_highlight_clear } from "./app_shared_bible_words_highlight_clear.mjs";
import { app_shared_bible_words_between } from "./app_shared_bible_words_between.mjs";
import { app_shared_bible_words_highlight } from "./app_shared_bible_words_highlight.mjs";
import { app_shared_bible_phrase_overlay_open } from "./app_shared_bible_phrase_overlay_open.mjs";
import { html_loading_immediate } from "./html_loading_immediate.mjs";
export async function app_shared_bible_word_selected_tap(span) {
  arguments_assert(arguments, 1);
  ("What a tap on a Bible word does while a word is selected: the same word lets the selection go, and another word makes a phrase of the two and everything between, and opens it. Answers whether the tap was used; when it was not, the word's own card opens as usual.");
  ("A WORD THAT CANNOT MAKE A PHRASE WITH THE SELECTED ONE - another translation's, or another chapter's - OPENS ITS OWN CARD and the selection stays, so a stray tap loses nothing.");
  let element = html_component_element_get(span);
  let marked = html_body_marked_all("data-bible-word-selected");
  if (equal(marked.length, 0)) {
    return false;
  }
  let selected = marked.at(0);
  if (equal(selected, element)) {
    app_shared_bible_words_highlight_clear();
    return true;
  }
  let elements = app_shared_bible_words_between(selected, element);
  if (equal(elements.length, 0)) {
    return false;
  }
  app_shared_bible_words_highlight(elements);
  async function open() {
    await app_shared_bible_phrase_overlay_open(elements);
  }
  await html_loading_immediate(open);
  return true;
}
