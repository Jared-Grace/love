import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_shared_name_dev_text } from "./app_shared_name_dev_text.mjs";
import { app_learn_js_lessons_fns } from "./app_learn_js_lessons_fns.mjs";
import { app_shared_name_latest_text } from "./app_shared_name_latest_text.mjs";
import { app_learn_js_lessons_latest_held_fns } from "./app_learn_js_lessons_latest_held_fns.mjs";
import { list_without_multiple } from "./list_without_multiple.mjs";
import { app_learn_js_lessons_fns_shown_prod } from "./app_learn_js_lessons_fns_shown_prod.mjs";
import { equal } from "./equal.mjs";
export function app_learn_js_lessons_fns_shown_stage(stage_name) {
  arguments_assert(arguments, 1);
  ("$plain stage_name");
  ("the code lessons the course shows at one named stage, in course order, asked for without a page: every lesson on dev, every one not held back on latest, and on the built one only the released ones");
  ("This is what ",
    fn_name("app_learn_js_lessons_fns_shown"),
    " answers on a page at that stage. A walk runs outside the page it opens, and has to know which lessons that page will show before it opens it, so it can cut them into pieces walked side by side.");
  let dev = app_shared_name_dev_text();
  if (equal(stage_name, dev)) {
    let fns = app_learn_js_lessons_fns();
    return fns;
  }
  let latest = app_shared_name_latest_text();
  if (equal(stage_name, latest)) {
    let all = app_learn_js_lessons_fns();
    let held = app_learn_js_lessons_latest_held_fns();
    let kept = list_without_multiple(all, held);
    return kept;
  }
  let shown = app_learn_js_lessons_fns_shown_prod();
  return shown;
}
