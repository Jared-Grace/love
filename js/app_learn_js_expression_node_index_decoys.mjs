import { fn_name } from "./fn_name.mjs";
import { number_is } from "./number_is.mjs";
import { add } from "./add.mjs";
import { list_index_is } from "./list_index_is.mjs";
import { list_get } from "./list_get.mjs";
import { subtract } from "./subtract.mjs";
import { text_is } from "./text_is.mjs";
import { text_split_empty } from "./text_split_empty.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { list_concat } from "./list_concat.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { each } from "./each.mjs";
export function app_learn_js_expression_node_index_decoys(node, value) {
  arguments_assert(arguments, 2);
  ("the wrong values offered for an item read by its index, as a[2], whose right value is value: the index itself, the mix-up of answering where rather than what, and every other item of the array, the mix-up of counting from the wrong place");
  ('2026-12-09, at the human\'s asking, seen solving items[i].n * 2 in the lesson on setting properties in a loop: "should other items in the array be wrong choices? at the wrong index?". The rule was already given for an index read asked alone, but a line solved whole was offered only what the whole line comes to. Items are compared by how they are written out, so [{}, {}] offers {} once and an item that reads like the right one is not offered at all. Not picked: only the items on either side, which leaves a[2] of three items with one wrong choice.');
  let items = property_get(node, "left");
  let index = property_get(node, "right");
  let candidates = list_concat([index], items);
  ("2026-12-24, at the human's asking, after s[0] on \"Lo!\" was offered only 0 and the whole text: a letter read out of text is offered the text's other letters, as an item read out of an array is offered the array's other items. The whole text is still offered, as before");
  if (text_is(items)) {
    let letters = text_split_empty(items);
    candidates = list_concat([index, items], letters);
  }
  ("2026-12-29: once only three wrong choices are shown, as ",
    fn_name("app_learn_js_decoys_closest"),
    ' keeps, the items either side of the index come first, the mix-up of counting one too far or one too few, so "goodness"[4] is offered "d" and "e" rather than the first letter and the whole text. Not picked: leaving them in the array\'s order, which always kept the first item and so offered a[3] the item at 0');
  let pool = items;
  if (text_is(items)) {
    pool = text_split_empty(items);
  }
  let near = [];
  if (number_is(index)) {
    let before = subtract(index, 1);
    let after = add(index, 1);
    for (let at of [before, after]) {
      if (list_index_is(pool, at)) {
        let item_near = list_get(pool, at);
        list_add(near, item_near);
      }
    }
  }
  let b = list_concat(near, candidates);
  candidates = list_concat([index], b);
  let right_code = js_value_code(value);
  let codes = [right_code];
  let wrong = [];
  function candidate_add(candidate) {
    let code = js_value_code(candidate);
    if (list_includes(codes, code)) {
      return;
    }
    list_add(codes, code);
    list_add(wrong, candidate);
  }
  each(candidates, candidate_add);
  return wrong;
}
