import { divide } from "./divide.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_shared_overlay_card_closable } from "./app_shared_overlay_card_closable.mjs";
import { property_get } from "./property_get.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { list_add } from "./list_add.mjs";
import { each } from "./each.mjs";
import { html_clear } from "./html_clear.mjs";
import { html_div } from "./html_div.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_span } from "./html_span.mjs";
import { app_learn_js_cycle_code } from "./app_learn_js_cycle_code.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { list_get } from "./list_get.mjs";
import { property_list_map } from "./property_list_map.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { app_learn_js_code_dark_glasses_write } from "./app_learn_js_code_dark_glasses_write.mjs";
export function app_learn_js_program_function_hidden_modal(
  lines,
  functions_hidden,
  hidden_function,
) {
  arguments_assert(arguments, 3);
  ("opens the code of a function taught before over the page, as an editor's go to definition does, and keeps that one card open while the reader follows the functions it calls: a glass in the code opens the function it stands before in the same card, and the names along the top say which functions were opened on the way, each tappable to go back to it. lines are the program's lines, functions_hidden is as ",
    fn_name("app_learn_js_program_functions_hidden"),
    " gives it, and hidden_function is the one opened first");
  ("2026-12-09, at the human's asking: one card for the whole walk, with a trail of names to back up along, rather than a new card over the old one for each glass. The trail stays on a single line that scrolls sideways, also at the human's asking, so a long walk never pushes the code down; it is scrolled to its end each time, so the function showing is the name in sight");
  let r = app_shared_overlay_card_closable();
  let title = property_get(r, "title");
  let body = property_get(r, "body");
  ("2026-12-09, at the human's asking: the trail works as a browser's back and forward do. Going back to a name keeps the names after it, so the reader can go back and forth along them; opening a function from a glass clears the names after the one showing, unless it is the very function next along the trail, which is then simply gone forward to. Not picked: clearing the names after on every back, built first the same day, which left no way forward again but to find the glass");
  let opened = [hidden_function];
  let at = 0;
  function open(hidden_function2) {
    let next = at + 1;
    let name_opened = property_get(hidden_function2, "name");
    let same =
      less_than(next, opened.length) &&
      equal(property_get(opened[next], "name"), name_opened);
    if (not(same)) {
      opened.splice(next);
      list_add(opened, hidden_function2);
    }
    at = next;
    draw();
  }
  function draw() {
    each([title, body], html_clear);
    let trail = html_div(title);
    html_style_assign(trail, {
      "white-space": "nowrap",
      "overflow-x": "auto",
      position: "relative",
    });
    let last = subtract(opened.length, 1);
    let current = null;
    for (let index = 0; less_than_equal(index, last); index++) {
      let opened_function = opened[index];
      let name = property_get(opened_function, "name");
      if (greater_than(index, 0)) {
        html_span_text(trail, " › ");
      }
      if (equal(index, at)) {
        current = html_span(trail);
        app_learn_js_cycle_code(current, ["", name]);
        continue;
      }
      function back() {
        at = index;
        draw();
      }
      let button = app_shared_button(trail, name, back);
      html_style_assign(button, {
        display: "inline-block",
        width: "auto",
        "font-family": "monospace",
      });
    }
    ("the trail is scrolled so the name showing stands in its middle, so it is in sight wherever along the trail it is");
    let element = html_component_element_get(trail);
    let element_current = html_component_element_get(current);
    let right = divide(element.clientWidth, 2);
    element.scrollLeft = subtract(
      element_current.offsetLeft + divide(element_current.offsetWidth, 2),
      right,
    );
    let showing = opened[at];
    function line_text(line_index) {
      let item = list_get(lines, line_index);
      return item;
    }
    let lines_function = property_list_map(showing, "lines", line_text);
    let code = list_join_newline(lines_function);
    let name_showing = property_get(showing, "name");
    ("the function's own name, where it is declared, gets no glass, since it opens what is already open");
    function other_is(f) {
      let name2 = property_get(f, "name");
      let neq = not_equal(name2, name_showing);
      return neq;
    }
    let functions_other = list_filter(functions_hidden, other_is);
    let box = html_div(body);
    app_learn_js_code_dark_glasses_write(box, code, open, functions_other);
  }
  draw();
}
