import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_binding_names } from "./js_binding_names.mjs";
import { js_visit } from "./js_visit.mjs";
export function js_key_function_returns(ast, reassigned) {
  arguments_assert(arguments, 2);
  ("what each declared function can give back: every function declared once and never given a new value, mapped to the list of what its own return statements return - a bare return as null. Returns inside a function nested in it belong to that one, not to it.");
  ("2026-12-11, for keys that come from a call, let at = smallest_at_from(list, i); swap(list, i, at): a call of such a function gives back one of these and nothing else, so the key is a number when every one of them is. Who calls the function does not matter here, since what a return gives back is judged inside the function itself, where a parameter nothing proves stays unproven.");
  ("A function can also run off its end and give back undefined. That is left unlisted on purpose: as a key, undefined reads the property named undefined, which is none of the language's machinery.");
  ("The name must be bound exactly once in the whole code, counting every variable, parameter and caught name as well, so a call spelled with it can only be calling this function.");
  let bound = js_binding_names(ast);
  let bindings = new Map();
  for (let name2 of bound) {
    bindings.set(name2, (bindings.get(name2) ?? 0) + 1);
  }
  let declarations = new Map();
  function declaration_read(v) {
    let n = v.node;
    if (equal(n.type, "FunctionDeclaration") && not_equal(n.id, null)) {
      declarations.set(n.id.name, n);
    }
  }
  js_visit(ast, declaration_read);
  let found = new Map();
  for (let [name, declaration] of declarations) {
    let left = bindings.get(name);
    if (not_equal(left, 1) || reassigned.has(name)) {
      continue;
    }
    found.set(name, []);
  }
  function return_read(v) {
    let n = v.node;
    if (not_equal(n.type, "ReturnStatement")) {
      return;
    }
    let owner = null;
    for (let s = subtract(v.stack.length, 2); greater_than_equal(s, 0); s--) {
      let up = v.stack[s];
      if (
        equal(up.type, "FunctionDeclaration") ||
        equal(up.type, "FunctionExpression") ||
        equal(up.type, "ArrowFunctionExpression")
      ) {
        owner = up;
        break;
      }
    }
    if (
      equal(owner, null) ||
      not_equal(owner.type, "FunctionDeclaration") ||
      equal(owner.id, null)
    ) {
      return;
    }
    let returned = found.get(owner.id.name);
    if (
      equal(returned, undefined) ||
      not_equal(declarations.get(owner.id.name), owner)
    ) {
      return;
    }
    returned.push(n.argument ?? null);
  }
  js_visit(ast, return_read);
  return found;
}
