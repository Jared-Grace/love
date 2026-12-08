import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { js_call_fn_name_literal_is } from "./js_call_fn_name_literal_is.mjs";
import { not } from "./not.mjs";
import { list_first } from "./list_first.mjs";
import { property_equals } from "./property_equals.mjs";
import { object_replace } from "./object_replace.mjs";
import { js_visit_type } from "./js_visit_type.mjs";
export function js_fn_name_literal_unwrap(ast, name) {
  arguments_assert(arguments, 2);
  ("Writes a marked reference to one name - ",
    fn_name("fn_name"),
    " with that name as its one string - as the plain string it hands back. It runs the same either way, because the marker only returns its string.");
  ("★ ONLY FOR A NAME THAT IS NOT A FUNCTION AND IS NOT MEANT TO BE ONE: a python script's name, a file or folder named after a function since deleted. The spelled-name gate refuses a marked reference that resolves to nothing, and a misspelled or renamed-away name is the case it is there to catch - so this is never run over that gate's whole list, only by name once the name has been read and found to be a file rather than a function. Measured 2026-12-08: six such names stood in the gate's list, all of them a python script or a file.");
  function lambda(v) {
    let node = property_get(v, "node");
    let marked = js_call_fn_name_literal_is(node);
    if (not(marked)) {
      return;
    }
    let list = property_get(node, "arguments");
    let arg = list_first(list);
    let same = property_equals(arg, "value", name);
    if (not(same)) {
      return;
    }
    object_replace(node, arg);
  }
  js_visit_type(ast, "CallExpression", lambda);
}
