import { arguments_assert } from "./arguments_assert.mjs";
import { js_bindings_unique } from "./js_bindings_unique.mjs";
import { js_key_facts } from "./js_key_facts.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { js_visit } from "./js_visit.mjs";
import { equal_assert } from "./equal_assert.mjs";
import { less_than } from "./less_than.mjs";
import { js_key_safe_is } from "./js_key_safe_is.mjs";
export function js_keys_safe_nodes(ast) {
  arguments_assert(arguments, 1);
  ("the keys of this code that reach a record by brackets - the k of a[k], or of { [k]: v } - which the code alone proves safe, as a set of the very nodes of the code handed in.");
  ("2026-12-11: judged over a copy in which every binding has its own spelling, since the facts read names by spelling; before this, a parameter k was judged by some other let k = 0 elsewhere in the code, and o[k] let constructor through. The copy differs only in the spelling of names, so walking both in the same order meets their keys in the same order, which is how each judgement is carried back to the node it is about.");
  let unique = js_bindings_unique(ast);
  let facts = js_key_facts(unique);
  function keys_of(tree) {
    let keys = [];
    function node_read(v) {
      let n = property_get(v, "node");
      if (equal(n.type, "MemberExpression") && n.computed) {
        keys.push(n.property);
      }
      if (equal(n.type, "Property") && n.computed) {
        keys.push(n.key);
      }
    }
    js_visit(tree, node_read);
    return keys;
  }
  let keys = keys_of(ast);
  let keys_unique = keys_of(unique);
  equal_assert(keys.length, keys_unique.length);
  let safe = new Set();
  for (let i = 0; less_than(i, keys.length); i++) {
    let judged = js_key_safe_is(keys_unique[i], facts);
    if (judged) {
      safe.add(keys[i]);
    }
  }
  return safe;
}
