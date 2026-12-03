import { arguments_assert } from "./arguments_assert.mjs";
import { html_document_body } from "./html_document_body.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
export function html_body_marked_all(name) {
  arguments_assert(arguments, 1);
  ("$plain name");
  ("the name is an attribute's name; it only picks boxes out of the page.");
  ("Every box on the page that carries the named mark, in the order they are drawn, as plain elements.");
  let body = html_document_body();
  let element = html_component_element_get(body);
  let found = element.querySelectorAll("[" + name + "]");
  let all = Array.from(found);
  return all;
}
