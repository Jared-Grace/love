import { arguments_assert } from "./arguments_assert.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { divide } from "./divide.mjs";
import { html_style_font_size } from "./html_style_font_size.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
export function html_font_size_shrink_to_fit_width(component, em_start) {
  "Sets the text's size to em_start, then makes it smaller a step at a time until it fits across its box, so a long word shrinks rather than spilling past the edge or being broken in the middle. The box must already be on the page, because only a drawn box can be measured.";
  "$plain em_start";
  "em_start is the size to try first, in em, a number like 2.";
  "IT STOPS AT A QUARTER OF em_start, so a word that could never fit is still readable rather than shrunk to a dot.";
  arguments_assert(arguments, 2);
  let element = html_component_element_get(component);
  let size = em_start;
  let smallest = divide(em_start, 4);
  let step = divide(em_start, 40);
  while (true) {
    html_style_font_size(component, size + "em");
    let fits = less_than_equal(element.scrollWidth, element.clientWidth);
    if (fits) {
      return;
    }
    let next = subtract(size, step);
    if (less_than(next, smallest)) {
      return;
    }
    size = next;
  }
}
