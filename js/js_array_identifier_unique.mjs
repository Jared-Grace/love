import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_selects_array_elements } from "./js_selects_array_elements.mjs";
import { js_array_elements_identifier_assert } from "./js_array_elements_identifier_assert.mjs";
import { list_duplicates_by_property } from "./list_duplicates_by_property.mjs";
import { list_remove } from "./list_remove.mjs";
import { each } from "./each.mjs";
export function js_array_identifier_unique(ast, selects) {
  arguments_assert(arguments, 2);
  ("Takes the repeats back out of an ordered register of names, keeping the first time each name appears and dropping every later one. The twin of ",
    fn_name("js_array_text_unique"),
    ", for a register of functions rather than of written words.");
  ("A name added to a register that already held it lands a second time at the place it was put, and the remove verb then refuses, since it cannot tell which of the two was meant. The first is kept because it is the one that was placed on purpose; a later copy is the add that did not know.");
  ("It refuses a register of words, which has its own unique verb.");
  let elements = js_selects_array_elements(ast, selects);
  js_array_elements_identifier_assert(elements);
  let duplicates = list_duplicates_by_property(elements, "name");
  function drop(element) {
    list_remove(elements, element);
  }
  each(duplicates, drop);
}
