import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
export function html_text_offset_rect(component, offset) {
  "the box of the letter that stands offset letters into a component's words, through however many pieces of text they are written in. 2026-12-08, for a value written over several lines going up into its note: each line lands on the letter its own text starts at in the note";
  let e = html_component_element_get(component);
  let texts = [];
  function walk(node) {
    if (equal(node.nodeType, 3)) {
      texts.push(node);
      return;
    }
    for (let child of node.childNodes) {
      walk(child);
    }
  }
  walk(e);
  let left = offset;
  for (let text of texts) {
    let size = text.textContent.length;
    if (less_than(left, size)) {
      let range = e.ownerDocument.createRange();
      range.setStart(text, left);
      range.setEnd(text, left + 1);
      let r = range.getClientRects()[0];
      return r;
    }
    left = subtract(left, size);
  }
  throw new Error(
    text_combine_multiple([
      fn_name("html_text_offset_rect"),
      ": the words are shorter than ",
    ]) + offset,
  );
}
