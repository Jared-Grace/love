import { html_component_element_get } from "./html_component_element_get.mjs";
import { list_first } from "./list_first.mjs";
export function html_client_rect_first(component) {
  "the box of the first line a component's words stand on. Words that wrap onto several lines have a bounding box from the left edge of the widest line to the right, so its top left corner can sit under other words; the first line's own box starts where the words do. 2026-12-08, seen in One person of an array: the [ of a value going up into its note landed on the // at the note's start, since the value in the note wrapped";
  let e = html_component_element_get(component);
  let rects = e.getClientRects();
  let first = list_first(rects);
  return first;
}
