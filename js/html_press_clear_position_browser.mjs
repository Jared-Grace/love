import { equal } from "./equal.mjs";
import { divide } from "./divide.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { multiply } from "./multiply.mjs";
import { not } from "./not.mjs";
export function html_press_clear_position_browser(el) {
  "run inside the page on a control: where on it to press so that IT is pressed, and not a smaller control drawn inside it - null when the middle is such a place, and otherwise how far in from its left and top";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "it is sent into the page as its own text, so it may use nothing from outside itself. It is a function and not a string, because a string handed over with a control is read as an expression and never called: the first writing of this was one, and answered nothing without a word";
  "2026-12-18: the walk of the live learn_js course stopped at fn_range_1. A press goes to the middle of a control, and on a phone's width the middle of the line let from_0 = range(count); is the magnifying glass that opens the code of range - so the press opened a card over the line, and every press after it met the card. The lesson was not at fault: a person closes the card. Not picked: teaching the walk to close a card, which would hide a card that opens when none should.";
  "a smaller control is a button, a link, or a part given a pointer of its own. Places are tried from the middle outward along the control's middle height; when a smaller control covers every one of them the middle is pressed as before";
  let box = el.getBoundingClientRect();
  let v = el.querySelectorAll("*");
  let all = Array.from(v);
  function lambda(e) {
    let r2 =
      equal(e.tagName, "BUTTON") ||
      equal(e.tagName, "A") ||
      equal(e.style.cursor, "pointer");
    return r2;
  }
  let own = all.filter(lambda);
  function lambda2(e) {
    let v2 = e.getClientRects();
    let r3 = Array.from(v2);
    return r3;
  }
  let rects = own.flatMap(lambda2);
  let y = divide(box.height, 2);
  let top = box.top + y;
  let covered = function lambda4(x) {
    function lambda3(r) {
      let b = subtract(r.left, 2);
      let r4 =
        greater_than_equal(box.left + x, b) &&
        less_than_equal(box.left + x, r.right + 2) &&
        greater_than_equal(top, subtract(r.top, 2)) &&
        less_than_equal(top, r.bottom + 2);
      return r4;
    }
    let r5 = rects.some(lambda3);
    return r5;
  };
  function lambda5(part) {
    let p = multiply(box.width, part);
    return p;
  }
  let places = [0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9].map(lambda5);
  function lambda6(x) {
    let b2 = covered(x);
    let n = not(b2);
    return n;
  }
  let clear = places.find(lambda6);
  if (equal(clear, undefined) || equal(clear, places[0])) {
    return null;
  }
  let r6 = {
    x: clear,
    y,
  };
  return r6;
}
