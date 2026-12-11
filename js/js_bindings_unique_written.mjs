import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_visit } from "./js_visit.mjs";
import { js_unparse } from "./js_unparse.mjs";
export function js_bindings_unique_written(node) {
  arguments_assert(arguments, 1);
  ("the code of node written out with every name in the spelling it was written with, undoing the renaming of ",
    fn_name("js_bindings_unique"),
    " for a person to read: a key reported as k reads as the k in the code, never as k$2. node is left as it was.");
  let copy = structuredClone(node);
  function restore(v) {
    let n = v.node;
    if (equal(n.type, "Identifier") && equal(typeof n.name_written, "string")) {
      n.name = n.name_written;
    }
  }
  js_visit(copy, restore);
  let text = js_unparse(copy);
  return text;
}
