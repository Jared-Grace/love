export function html_controls_inside_rects_browser(el) {
  "run inside the page on a control: where the control is, and where every smaller control drawn inside it is - a button, a link, or a part given a pointer of its own";
  "it is sent into the page as its own text, so it may use nothing from outside itself: it compares and adds up nothing, since the auto pass would write those as calls to functions the page has never heard of. What to make of the places is worked out after they are handed back";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let smaller = el.querySelectorAll('button, a, [style*="cursor: pointer"]');
  let all = Array.from(smaller);
  function rect_plain(rect) {
    let plain = rect.toJSON();
    return plain;
  }
  function rects_plain(part) {
    let found = part.getClientRects();
    let plains = Array.from(found, rect_plain);
    return plains;
  }
  let inside = all.flatMap(rects_plain);
  let whole = el.getBoundingClientRect();
  let box = whole.toJSON();
  let r = {
    box,
    inside,
  };
  return r;
}
