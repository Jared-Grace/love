import { fn_name } from "./fn_name.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
export function html_text_content_get(component) {
  ("the words a component shows, with none of the markup that holds them - the reading ",
    fn_name("html_text_get"),
    " is not, since that one gives back the inner HTML, so a word wrapped in a piece of its own reads as the wrapping and never equals the word");
  ("2026-12-09, made because a value already written in learn_js's blue block was compared by its inner HTML, which never equalled it, so it was written again hidden and faded back in");
  let element = html_component_element_get(component);
  let v = element.textContent;
  return v;
}
