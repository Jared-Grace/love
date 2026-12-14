import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lessons_fns } from "./app_learn_js_lessons_fns.mjs";
import { app_learn_js_lessons_released_fns } from "./app_learn_js_lessons_released_fns.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_filter } from "./list_filter.mjs";
export function app_learn_js_lessons_fns_shown_prod() {
  "the code lessons the public site shows, in course order: every lesson, kept only if it is on the released list";
  ("This is what ",
    fn_name("app_learn_js_lessons_fns_shown"),
    " answers on the public site, asked for without a page - a walk of the public site runs outside it, and has to know which lessons that site will show before it opens it.");
  ("filtered by a list of released lessons rather than cut at the last one released, because lessons get put in between released ones - a cut hands every one of those over, a list hands over none of them");
  arguments_assert(arguments, 0);
  let fns = app_learn_js_lessons_fns();
  let released = app_learn_js_lessons_released_fns();
  function released_is(lesson) {
    let included = list_includes(released, lesson);
    return included;
  }
  let shown = list_filter(fns, released_is);
  return shown;
}
