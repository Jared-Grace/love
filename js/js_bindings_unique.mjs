import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { js_scope_is } from "./js_scope_is.mjs";
import { js_visit } from "./js_visit.mjs";
import { js_scope_binding_names } from "./js_scope_binding_names.mjs";
import { not } from "./not.mjs";
import { js_scope_identifier_nodes_own } from "./js_scope_identifier_nodes_own.mjs";
import { js_scope_identifier_rename } from "./js_scope_identifier_rename.mjs";
export function js_bindings_unique(ast) {
  arguments_assert(arguments, 1);
  ("a copy of the code in which no two bindings share a spelling: the first scope to bind a name keeps it, and every later scope binding the same name has its binding and exactly the mentions that read it renamed to the name with $2, $3 and so on, to a spelling the code does not already use. The code given is left as it was.");
  ('2026-12-11, for the check on bracketed keys, which reads names by spelling across the whole code: in function g(o, k) { return o[k]; } let k = 0; g({}, "constructor"), the k of let k = 0 was taken for the parameter, so the key was called a number and o["constructor"] was let through. Read over this copy, a spelling is one binding, so reading by spelling is reading by binding.');
  ("Each renamed mention keeps the spelling it was written with as name_written, so whatever is written back out for a person can be put back in the code's own words.");
  ("Names nothing binds - the language's own and the outside ones - are left alone, since renaming them would change what they are.");
  let copy = structuredClone(ast);
  let spellings = new Set();
  let scopes = [];
  function note(v) {
    let node = v.node;
    if (equal(node.type, "Identifier")) {
      spellings.add(node.name);
    }
    if (js_scope_is(node)) {
      scopes.push(node);
    }
  }
  js_visit(copy, note);
  let seen = new Set();
  for (let scope of scopes) {
    let names = [...js_scope_binding_names(scope)];
    for (let name of names) {
      let b = seen.has(name);
      if (not(b)) {
        seen.add(name);
        continue;
      }
      let count = 2;
      let after = name + "$" + count;
      while (spellings.has(after)) {
        count = count + 1;
        after = name + "$" + count;
      }
      spellings.add(after);
      let nodes = js_scope_identifier_nodes_own(scope, name);
      js_scope_identifier_rename(scope, name, after);
      for (let node2 of nodes) {
        node2.name_written = name;
      }
    }
  }
  return copy;
}
