import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { functions_names } from "./functions_names.mjs";
import { data_identifiers_search_names } from "./data_identifiers_search_names.mjs";
import { list_difference } from "./list_difference.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { function_ast } from "./function_ast.mjs";
import { js_identifiers_referenced_names } from "./js_identifiers_referenced_names.mjs";
import { list_intersect } from "./list_intersect.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { list_add } from "./list_add.mjs";
export async function html_public_from_latest_unwalked_callers() {
  "Every function that copies an app into the folder people are sent, other than those listed as walked elsewhere, whose own code names none of the walks - so it could put an app out that nobody has played through.";
  "2026-12-25: learn_js went out through the one-app sending, which walked only the apps on the release list, and that list named calendar alone. The sending of several apps at once walked nothing. Each road had been written on its own, and nothing compared them.";
  "It asks whether the caller's code refers to a walk, not whether the walk runs first. That is the narrower claim it can prove by reading, and it is enough to catch a road that never walks at all.";
  "The one exemption is built in a frozen copy, called there by name, and then the judged promote that built it walks the course itself. Its name reaches it as text, so it is listed here rather than found.";
  arguments_assert(arguments, 0);
  let copier = fn_name("html_public_from_latest");
  let walks = [
    fn_name("qa_app_e2e_happy_run"),
    fn_name("qa_app_e2e_happy_run_latest"),
    fn_name("html_public_from_latest_check"),
  ];
  let allowed = [copier, fn_name("html_latest_build_promote")];
  let known = await functions_names();
  let found = await data_identifiers_search_names(copier);
  let callers = list_difference(found, allowed);
  let unwalked = [];
  for (let caller of callers) {
    let is_function = list_includes(known, caller);
    if (not(is_function)) {
      continue;
    }
    let ast = await function_ast(caller);
    let names = js_identifiers_referenced_names(ast);
    let copies = list_includes(names, copier);
    if (not(copies)) {
      continue;
    }
    let shared = list_intersect(names, walks);
    let walked = list_empty_not_is(shared);
    if (not(walked)) {
      list_add(unwalked, caller);
    }
  }
  return unwalked;
}
