import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { qa_attribute_test_happy } from "./qa_attribute_test_happy.mjs";
import { qa_attribute_test_happy_onward } from "./qa_attribute_test_happy_onward.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { html_component_wrap } from "./html_component_wrap.mjs";
import { html_click } from "./html_click.mjs";
export function app_learn_js_program_step_marked_press(root, pressed) {
  arguments_assert(arguments, 2);
  ("presses the first control under root marked as the way on that is not in pressed, and not a way off the screen, and adds it to pressed; answers whether one was pressed. pressed is kept by the caller so a control still on the screen while what it does plays is never pressed twice");
  ("2026-12-14, at the human's asking through a peer: a line of a step-through solved once costs one press each later time it runs, and the rest of it is pressed by the player itself. The mark is put on where the app decides which choice is right, as ",
    fn_name("html_data_set_test_happy"),
    " says, so pressing it cannot disagree with the answer. Not picked: a second answer key kept beside each question, which could come to disagree with the first");
  let happy = qa_attribute_test_happy();
  let onward = qa_attribute_test_happy_onward();
  let selector = "[" + happy + "]:not([" + onward + "])";
  let element = html_component_element_get(root);
  let v = element.querySelectorAll(selector);
  let marked = Array.from(v);
  for (let item of marked) {
    if (list_includes(pressed, item)) {
      continue;
    }
    list_add(pressed, item);
    let component = html_component_wrap(item);
    html_click(component);
    return true;
  }
  return false;
}
