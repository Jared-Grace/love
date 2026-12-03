import { arguments_assert } from "./arguments_assert.mjs";
import { html_body_marked_all } from "./html_body_marked_all.mjs";
export function app_shared_bible_words_highlight_clear() {
  "Takes the highlight off every Bible word that has it, and forgets which word was selected.";
  arguments_assert(arguments, 0);
  let highlighted = html_body_marked_all("data-bible-word-highlighted");
  for (let element of highlighted) {
    element.style.removeProperty("background-color");
    element.removeAttribute("data-bible-word-highlighted");
    element.removeAttribute("data-bible-word-selected");
  }
}
