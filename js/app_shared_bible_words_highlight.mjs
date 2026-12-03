import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_word_selected_background_color } from "./app_shared_bible_word_selected_background_color.mjs";
import { app_shared_bible_words_lines } from "./app_shared_bible_words_lines.mjs";
export function app_shared_bible_words_highlight(elements) {
  arguments_assert(arguments, 1);
  ("$plain elements");
  ("the elements are drawn Bible words in reading order; they are only coloured.");
  ("Highlights a run of drawn Bible words, with the spaces between them, in the colour a selected verse has.");
  let color = app_shared_bible_word_selected_background_color();
  let lines = app_shared_bible_words_lines(elements);
  for (let part of lines.flat()) {
    part.style.setProperty("background-color", color);
    part.setAttribute("data-bible-word-highlighted", "");
  }
}
