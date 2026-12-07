import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { emoji_search } from "./emoji_search.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_cursor_pointer } from "./html_cursor_pointer.mjs";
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
  let text = emoji_search();
  let glass = html_span_text(parent, text);
  html_cursor_pointer(glass);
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
