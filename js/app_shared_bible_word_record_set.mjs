import { arguments_assert } from "./arguments_assert.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
export function app_shared_bible_word_record_set(span, record) {
  arguments_assert(arguments, 2);
  ("$plain record");
  ("the record says which word of which verse the span draws; it is kept and read back, and nothing in it runs.");
  ("Marks a drawn Bible word so a phrase can be gathered from the page: an attribute that finds every drawn word in the order it is read, and the word's own record kept on it.");
  let element = html_component_element_get(span);
  element.setAttribute("data-bible-word", "");
  element.bible_word = record;
}
