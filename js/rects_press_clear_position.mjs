import { divide } from "./divide.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { multiply } from "./multiply.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function rects_press_clear_position(box, inside) {
  "where on a control to press so that it is pressed and not a smaller control drawn inside it, as how far in from its left and top - or null when its middle is such a place, or when no place tried is; box is where the control is and inside is where each smaller control is";
  "2026-12-19: the walk of the live learn_js course stopped at fn_range_1. A press goes to the middle of a control, and on a phone's width the middle of the line let from_0 = range(count); is the magnifying glass that opens the code of range - so the press opened a card over the line, and every press after it met the card. The lesson was not at fault: a person closes the card. Not picked: teaching the walk to close a card, which would hide a card that opens when none should.";
  arguments_assert(arguments, 2);
  ("a smaller control is kept this many pixels away from, so a press never lands on its very edge");
  let gap = 2;
  let y = divide(box.height, 2);
  let top = box.top + y;
  function covered(x) {
    let left = box.left + x;
    function covers(rect) {
      let b = subtract(rect.left, gap);
      let across =
        greater_than_equal(left, b) && less_than_equal(left, rect.right + gap);
      let b2 = subtract(rect.top, gap);
      let down =
        greater_than_equal(top, b2) && less_than_equal(top, rect.bottom + gap);
      let r = across && down;
      return r;
    }
    let r2 = inside.some(covers);
    return r2;
  }
  let middle = multiply(box.width, 0.5);
  let b3 = covered(middle);
  if (not(b3)) {
    return null;
  }
  ("from the middle outward, along the control's middle height");
  let parts = [0.35, 0.65, 0.2, 0.8, 0.1, 0.9];
  for (let part of parts) {
    let x = multiply(box.width, part);
    let b4 = covered(x);
    if (not(b4)) {
      let position = {
        x,
        y,
      };
      return position;
    }
  }
  return null;
}
