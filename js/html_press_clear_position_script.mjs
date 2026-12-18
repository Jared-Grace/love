import { fn_name } from "./fn_name.mjs";
export function html_press_clear_position_script() {
  "the browser-side search for a place on a control where pressing it presses IT, and not a smaller control drawn inside it - handed the control, it answers null when the middle is such a place, and otherwise how far in from the control's left and top to press";
  "kept as a STRING on purpose: it runs inside the page and must not be canonicalized into repo calls the page has never heard of";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "2026-12-18: the walk of the live learn_js course stopped at fn_range_1. A press goes to the middle of a control, and on a phone's width the middle of the line let from_0 = range(count); is the magnifying glass that opens the code of range - so the press opened a card over the line, and every press after it met the card. The lesson was not at fault: a person closes the card. Not picked: teaching the walk to close a card, which would hide a card that opens when none should.";
  ("a smaller control is a button, a link, or a part given a pointer of its own, which is what ",
    fn_name("html_cursor_pointer"),
    " leaves on a part that can be pressed. Places are tried from the middle outward along the control's middle height; when a smaller control covers every one of them the middle is pressed as before");
  let script = [
    "(el) => {",
    "  const box = el.getBoundingClientRect();",
    "  const all = Array.from(el.querySelectorAll('*'));",
    "  const own = all.filter(e => e.tagName === 'BUTTON' || e.tagName === 'A' || e.style.cursor === 'pointer');",
    "  const rects = own.flatMap(e => Array.from(e.getClientRects()));",
    "  const y = box.height / 2;",
    "  const covered = x => rects.some(r => box.left + x >= r.left - 2 && box.left + x <= r.right + 2 && box.top + y >= r.top - 2 && box.top + y <= r.bottom + 2);",
    "  const places = [0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9].map(part => box.width * part);",
    "  const clear = places.find(x => !covered(x));",
    "  if (clear === undefined || clear === places[0]) return null;",
    "  return { x: clear, y };",
    "}",
  ].join("\n");
  return script;
}
