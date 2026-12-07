import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_cursor_pointer } from "./html_cursor_pointer.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { emoji_search } from "./emoji_search.mjs";
import { app_shared_button_style } from "./app_shared_button_style.mjs";
import { app_shared_overlay_card_closable } from "./app_shared_overlay_card_closable.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_cycle_code } from "./app_learn_js_cycle_code.mjs";
import { html_div } from "./html_div.mjs";
import { list_get } from "./list_get.mjs";
import { list_map } from "./list_map.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { app_learn_js_code_dark_lines_comments } from "./app_learn_js_code_dark_lines_comments.mjs";
import { html_stop_propagation } from "./html_stop_propagation.mjs";
import { html_on_click } from "./html_on_click.mjs";
export function app_learn_js_program_function_hidden_glass(
  parent,
  lines,
  hidden_function,
) {
  arguments_assert(arguments, 3);
  ("a magnifying glass drawn into parent that, tapped, opens the code of a function taught before over the page, as an editor's go to definition does; lines are the program's lines, and hidden_function names the function and which of those lines are its own, as ",
    fn_name("app_learn_js_program_functions_hidden"),
    " gives it");
  ("2026-12-07, at the human's asking. A tap on the glass goes no further, so a line it stands in that is pressed for an answer is not pressed by it");
  ("2026-12-07, at the human's asking: the glass takes exactly the room of two characters of the code - it is two no-break spaces of the code's own font - so every line keeps the height of a line of code and every character stays on the code's grid. The button that shows sits inside that room, drawn over it, and so cannot move anything around it. Not picked: one character, as first asked - a code character is about 8px wide on a phone and a button's border takes 2px of it, so the glass could not be made out; a terminal gives an emoji two characters for the same reason");
  let glass = html_span_text(parent, "  ");
  html_cursor_pointer(glass);
  ("its width is set to two characters as well: measured, two no-break spaces came out about 5px narrower than two characters of the code's font, which put the name after it off the grid");
  html_style_assign(glass, {
    position: "relative",
    display: "inline-block",
    width: "2ch",
  });
  ("the button looks like the app's buttons, light on the dark code, so it reads as something to tap and not as part of the program");
  let text = emoji_search();
  let button = html_span_text(glass, text);
  app_shared_button_style(button);
  ("2026-12-07, at the human's asking: the button stands on the line the letters stand on, at the right of its room, against the name after it, so it reads as belonging to that name. It stands there because a box that hides what overflows it is lined up by its bottom edge. Not picked: the room's bottom left corner, the other reading of an earlier ask - it would leave the gap against the name and the button nearer the word before");
  html_style_assign(button, {
    width: "calc(1.8ch / 0.7)",
    height: "calc(0.8em / 0.7)",
    padding: "0",
    margin: "0",
    boxSizing: "border-box",
    verticalAlign: "baseline",
    fontSize: "0.7em",
    lineHeight: "calc(0.75em / 0.7)",
    textAlign: "center",
    overflow: "hidden",
  });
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
    let list = property_get(hidden_function, "lines");
    let lines_function = list_map(list, line_text);
    let code = list_join_newline(lines_function);
    app_learn_js_code_dark_lines_comments(box, code);
  }
  function on_glass(event) {
    html_stop_propagation(event);
    hidden_open();
  }
  html_on_click(glass, on_glass);
  return glass;
}
