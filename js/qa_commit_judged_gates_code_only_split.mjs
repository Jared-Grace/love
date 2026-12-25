import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { qa_gates_code_only } from "./qa_gates_code_only.mjs";
import { property_in_list } from "./property_in_list.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_filter_not } from "./list_filter_not.mjs";
export function qa_commit_judged_gates_code_only_split(judged_blocking) {
  arguments_assert(arguments, 1);
  ("the red gates that reach an app, split into the ones that hold it back and the ones that only judge how the code is written: what decides is what a person using the app meets, and the list of those gates, with the ones refused a place on it, lives in ",
    fn_name("qa_gates_code_only"),
    ". Named once so a deployment and the report saying what blocks one cannot drift apart - they did, when the split was added to the deployment alone");
  let code_only_names = qa_gates_code_only();
  function code_only_is(entry) {
    let b = property_in_list(entry, "gate", code_only_names);
    return b;
  }
  let code_only = list_filter(judged_blocking, code_only_is);
  let blocking = list_filter_not(judged_blocking, code_only_is);
  let parts = {
    blocking,
    code_only,
  };
  return parts;
}
