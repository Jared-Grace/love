import { arguments_assert } from "./arguments_assert.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { html_document_root } from "./html_document_root.mjs";
import { property_get } from "./property_get.mjs";
import { html_descendants_all } from "./html_descendants_all.mjs";
import { html_bounding_client_rect } from "./html_bounding_client_rect.mjs";
import { greater_than } from "./greater_than.mjs";
export function html_component_past_window_is(component) {
  arguments_assert(arguments, 1);
  ("whether a component, or anything inside it, reaches past the right edge of the window as it is drawn right now");
  ("2026-12-10: the same rule the width walk measures with, a box whose right edge is past the clientWidth of the page's root, so a line kept from sticking out by this cannot be one that walk still finds sticking out. Made for learn_js lines, so a value too long to write into a line can be left out of it");
  let component2 = html_document_root();
  let root = html_component_element_get(component2);
  let view = property_get(root, "clientWidth");
  let all = [component, ...html_descendants_all(component)];
  for (let inside of all) {
    let box = html_bounding_client_rect(inside);
    let right = property_get(box, "right");
    if (greater_than(right, view)) {
      return true;
    }
  }
  return false;
}
