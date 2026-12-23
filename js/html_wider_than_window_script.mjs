import { fn_name } from "./fn_name.mjs";
export function html_wider_than_window_script() {
  "the browser-side search for the parts of a page that reach past the right edge of the window - the parts that make a reader scroll sideways";
  "It answers three ways, because each finds a different part of the same fault. widest is the one thing reaching furthest. sticking_out is every part that reaches past the edge while the box holding it does not - where the overflow starts - with the styles that decide whether it could have wrapped. wide is the innermost parts past the edge, which is usually the piece of text to fix: every box holding a wide part reaches past the edge too, and naming those would bury it.";
  "kept as a STRING on purpose: it runs inside the page and must not be canonicalized into repo calls the page has never heard of";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  "2026-12-10: wide leaves out whatever is fixed to the window or hangs inside something that is, because such a thing takes no room in the page and so cannot make it scroll sideways. Found when the learn_js walk, measuring a set time after each press, caught a copy of { name: \"Lydia\", town: \"Thyatira\" } partway through its flight into a note, its right edge at 365, 375, 385 and 395 on four presses as it crossed. Not picked: holding the copy to its own width, which changes how every flying copy in every app is drawn in order to quiet a measurement that was wrong about it. widest and sticking_out still count it, so it can still be seen";
  ('2026-12-10, the same day: that copy was not what the walk had caught. Leaving out what floats changed nothing; the part was { name: "Lydia", town: "Thyatira" } as a button in the guide\'s So choose, laid past the edge while the guide slid to its new size - and ',
    fn_name("html_size_change_animate"),
    " hides what overflows the guide, and hides the words themselves, for exactly that slide. A part inside a box that does not let it overflow is cut off at that box and makes nothing scroll, so wide also leaves out a part held inside a box whose overflow is not visible and which itself stays inside the window. The screen once settled measured nothing wide and a page exactly 360 across");
  let script = [
    "(() => {",
    "  const view = document.documentElement.clientWidth;",
    "  const all = Array.from(document.body.querySelectorAll('*'));",
    "  let widest = null;",
    "  let widest_right = view;",
    "  const sticking_out = [];",
    "  for (const el of all) {",
    "    const box = el.getBoundingClientRect();",
    "    if (box.right > widest_right) {",
    "      widest_right = box.right;",
    "      widest = el.tagName + ' ' + (el.textContent || '').slice(0, 60);",
    "    }",
    "    const parent_inside = el.parentElement.getBoundingClientRect().right <= view;",
    "    if (box.right > view && parent_inside) {",
    "      const style = getComputedStyle(el);",
    "      sticking_out.push({",
    "        tag: el.tagName,",
    "        text: (el.textContent || '').slice(0, 40),",
    "        left: box.left,",
    "        width: box.width,",
    "        white_space: style.whiteSpace,",
    "        display: style.display,",
    "        visibility: style.visibility,",
    "        position: style.position,",
    "      });",
    "    }",
    "  }",
    "  const floating = e => { for (let up = e; up; up = up.parentElement) { if (getComputedStyle(up).position === 'fixed') return true; } return false; };",
    "  const clipped = e => { for (let up = e.parentElement; up && up !== document.body; up = up.parentElement) { const x = getComputedStyle(up).overflowX; if (x !== 'visible' && up.getBoundingClientRect().right <= view + 1) return true; } return false; };",
    "  const past = all.filter(e => e.getBoundingClientRect().right > view + 1 && !floating(e) && !clipped(e));",
    "  const innermost = past.filter(e => !past.some(o => o !== e && e.contains(o)));",
    "  const wide = innermost.map(e => ({",
    "    tag: e.tagName,",
    "    right: Math.round(e.getBoundingClientRect().right),",
    "    text: e.textContent.slice(0, 80),",
    "    parent_text: e.parentElement.textContent.slice(0, 120),",
    "    view,",
    "    ups: (() => { const ups = []; for (let up = e; up && up !== document.body && ups.length < 8; up = up.parentElement) { const s = getComputedStyle(up); ups.push([up.tagName, Math.round(up.getBoundingClientRect().left), Math.round(up.getBoundingClientRect().right), s.display, s.whiteSpace, s.overflowWrap, s.width, s.fontSize, s.letterSpacing, s.transform, s.position].join(' ')); } return ups; })(),",
    "    rects: Array.from(e.getClientRects()).map(r => [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)].join(' ')),",
    "    html: e.parentElement.outerHTML.slice(0, 1500),",
    "  }));",
    "  const scroll_width = document.documentElement.scrollWidth;",
    "  return { scroll_width, view, widest, widest_right, sticking_out, wide };",
    "})()",
  ].join("\n");
  return script;
}
