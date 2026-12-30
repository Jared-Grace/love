import { arguments_assert } from "./arguments_assert.mjs";
import { html_component_wrap } from "./html_component_wrap.mjs";
export function html_event_point_class_or_null(e, class_name) {
  arguments_assert(arguments, 2);
  "The topmost thing wearing this class at the place on the screen a tap was let go, or null when nothing there wears it.";
  "For a tap whose own target is no help. A press on one thing let go on another is handed to whatever holds them both, so the target names neither - but the place it happened is still known, and what is standing there can be asked for.";
  let elements = document.elementsFromPoint(e.clientX, e.clientY);
  for (let element of elements) {
    let wears = element.classList.contains(class_name);
    if (wears) {
      let found = html_component_wrap(element);
      return found;
    }
  }
  return null;
}
