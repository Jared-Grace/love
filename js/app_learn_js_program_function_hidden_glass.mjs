import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { html_span } from "./html_span.mjs";
import { html_cursor_pointer } from "./html_cursor_pointer.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { emoji_search } from "./emoji_search.mjs";
import { app_shared_button_style } from "./app_shared_button_style.mjs";
import { app_shared_style_control_padding } from "./app_shared_style_control_padding.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_attribute_set } from "./html_attribute_set.mjs";
import { app_shared_overlay_card_closable } from "./app_shared_overlay_card_closable.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_cycle_code } from "./app_learn_js_cycle_code.mjs";
import { html_div } from "./html_div.mjs";
import { list_get } from "./list_get.mjs";
import { property_list_map } from "./property_list_map.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { app_learn_js_code_dark_glasses_write } from "./app_learn_js_code_dark_glasses_write.mjs";
import { html_stop_propagation } from "./html_stop_propagation.mjs";
import { html_on_click } from "./html_on_click.mjs";
export function app_learn_js_program_function_hidden_glass(
  parent,
  lines,
  hidden_function,
  functions_hidden,
) {
  arguments_assert(arguments, 4);
  ("a magnifying glass drawn into parent that, tapped, opens the code of a function taught before over the page, as an editor's go to definition does; lines are the program's lines, and hidden_function names the function and which of those lines are its own, as ",
    fn_name("app_learn_js_program_functions_hidden"),
    " gives it");
  ("2026-12-07, at the human's asking. A tap on the glass goes no further, so a line it stands in that is pressed for an answer is not pressed by it");
  ("2026-12-07, at the human's asking: the glass takes exactly the width of two characters of the code, so every character stays on the code's grid, and the button in it is no taller than the letters reach above the line they stand on, so every line keeps the height of a line of code. Not picked: one character wide, as first asked - a code character is about 8px wide on a phone and a button's border takes 2px of it, so the glass could not be made out; a terminal gives an emoji two characters for the same reason. Not picked: two no-break spaces for the width - measured, they came out about 5px narrower than two characters of the code's font");
  let glass = html_span(parent);
  html_cursor_pointer(glass);
  html_style_assign(glass, {
    display: "inline-block",
    width: "2ch",
    textAlign: "right",
  });
  ("the button looks like the app's buttons, light on the dark code, so it reads as something to tap and not as part of the program");
  let text = emoji_search();
  let button = html_span(glass);
  app_shared_button_style(button);
  ("2026-12-07, at the human's asking: on the light button the pale glass could hardly be told from it, so the glass is drawn smaller with a thin dark outline, and the button keeps its size and the app's light gray. Not picked: a middle gray button - tried, and the human asked for the light one back");
  ("2026-12-07, at the human's asking: the button stands on the line the letters stand on, at the right of its room, against the name after it, so it reads as belonging to that name. It stands there because a box that hides what overflows it is lined up by its bottom edge; it is let down by about a pixel more, since its rounded bottom edge is soft where the letters are solid, and measured it read as a pixel higher than they. Not picked: the room's bottom left corner, the other reading of an earlier ask - it would leave the gap against the name and the button nearer the word before");
  html_style_assign(button, {
    width: "calc(1.8ch / 0.55)",
    height: "calc(0.8em / 0.55)",
    padding: "0",
    margin: "0",
    boxSizing: "border-box",
    verticalAlign: "calc(-0.06em / 0.55)",
    fontSize: app_shared_style_control_padding(),
    lineHeight: "calc(0.75em / 0.55)",
    position: "relative",
    textAlign: "center",
    overflow: "hidden",
  });
  ("2026-12-07, at the human's asking: the outline must not darken the glass itself. The glass's lens lets some of what is behind it through, so a dark outline drawn behind it showed through the lens; it is drawn as three copies of the glass, one over the other - at the back a black one widened into the outline, then a white one of exactly the glass's shape, which is what the lens now lets through, as on a light page, and on top the glass itself. Not picked: one glass with a dark text shadow - tried, and measured the lens went from light to middle gray");
  function layer_add(filter) {
    let layer = html_span_text(button, text);
    html_style_assign(layer, {
      position: "absolute",
      left: "0",
      right: "0",
      top: "0",
      bottom: "0",
      filter: filter,
    });
    return layer;
  }
  let outline = layer_add(
    "brightness(0) drop-shadow(0.6px 0 0 #000) drop-shadow(-0.6px 0 0 #000) drop-shadow(0 0.6px 0 #000) drop-shadow(0 -0.6px 0 #000)",
  );
  let white = layer_add("brightness(0) invert(1)");
  layer_add("none");
  ("2026-12-07: the outline and white layers are drawing only, so a screen reader meets one glass, not three");
  html_attribute_set(outline, "aria-hidden", "true");
  html_attribute_set(white, "aria-hidden", "true");
  function hidden_open() {
    let r = app_shared_overlay_card_closable();
    let component = property_get(r, "title");
    let text2 = property_get(hidden_function, "name");
    ("2026-12-07, at the human's asking: the title is the function's name written as code, as every name of code in a lesson is");
    app_learn_js_cycle_code(component, ["", text2]);
    let parent2 = property_get(r, "body");
    let box = html_div(parent2);
    function line_text(line_index) {
      let item = list_get(lines, line_index);
      return item;
    }
    let lines_function = property_list_map(hidden_function, "lines", line_text);
    let code = list_join_newline(lines_function);
    ("2026-12-09, at the human's asking, seen on fn_inside: a function from before that calls another from before has a glass before that call too, as in_range calling is_between, so the glass opens one function after another. The function's own name, where it is declared, gets none, since it opens what is already open");
    function other_is(f) {
      let name = property_get(f, "name");
      let neq = not_equal(name, text2);
      return neq;
    }
    let functions_other = list_filter(functions_hidden, other_is);
    app_learn_js_code_dark_glasses_write(box, code, lines, functions_other);
  }
  function on_glass(event) {
    html_stop_propagation(event);
    hidden_open();
  }
  html_on_click(glass, on_glass);
  return glass;
}
