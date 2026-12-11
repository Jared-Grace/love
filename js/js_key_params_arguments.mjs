import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { js_visit } from "./js_visit.mjs";
export function js_key_params_arguments(ast, reassigned) {
  arguments_assert(arguments, 2);
  ("every value each parameter can ever hold, as the arguments handed to it: for a function only ever called right here, each parameter mapped to the list of what every call passes in its place. A parameter missing from the map can be called from somewhere this code does not show, so nothing is known about it.");
  ("Strict on purpose, since what it hands back lets keys through the check that keeps code from reaching the language's machinery. The function is declared once, is not exported, and every other mention of its name is the callee of a call - never handed on, stored or given a new value - so no call can arrive from anywhere this code does not show. Every call passes as many arguments as there are parameters. The parameter is a plain name, bound exactly once in the whole code, counting every parameter and pattern, and never given a new value, so the spelling means this one parameter everywhere.");
  ("2026-12-11: the search over calls of ",
    fn_name("js_key_params_where"),
    ", lifted out so that a parameter can also be judged by what its arguments are proven to be, not only by how they are written.");
  let bindings = new Map();
  function binding_add(name) {
    bindings.set(name, (bindings.get(name) ?? 0) + 1);
  }
  function pattern_bindings_add(pattern) {
    if (equal(pattern, null) || equal(pattern, undefined)) {
      return;
    }
    function mark(v) {
      if (equal(v.node.type, "Identifier")) {
        binding_add(v.node.name);
      }
    }
    js_visit(pattern, mark);
  }
  let declarations = new Map();
  let mentions = [];
  function read(v) {
    let n = v.node;
    if (equal(n.type, "VariableDeclarator")) {
      pattern_bindings_add(n.id);
    }
    if (
      equal(n.type, "FunctionDeclaration") ||
      equal(n.type, "FunctionExpression") ||
      equal(n.type, "ArrowFunctionExpression")
    ) {
      pattern_bindings_add(n.id);
      for (let param of n.params) {
        pattern_bindings_add(param);
      }
    }
    if (equal(n.type, "FunctionDeclaration") && not_equal(n.id, null)) {
      let parent = v.stack[subtract(v.stack.length, 2)] ?? null;
      let exported =
        not_equal(parent, null) &&
        (equal(parent.type, "ExportNamedDeclaration") ||
          equal(parent.type, "ExportDefaultDeclaration"));
      if (not(exported)) {
        declarations.set(n.id.name, n);
      }
    }
    if (equal(n.type, "ClassDeclaration") || equal(n.type, "ClassExpression")) {
      pattern_bindings_add(n.id);
    }
    if (equal(n.type, "CatchClause")) {
      pattern_bindings_add(n.param);
    }
    if (
      equal(n.type, "ImportSpecifier") ||
      equal(n.type, "ImportDefaultSpecifier") ||
      equal(n.type, "ImportNamespaceSpecifier")
    ) {
      pattern_bindings_add(n.local);
    }
    if (equal(n.type, "Identifier")) {
      mentions.push(v);
    }
  }
  js_visit(ast, read);
  let found = new Map();
  for (let [name, declaration] of declarations) {
    let left = bindings.get(name);
    if (not_equal(left, 1) || reassigned.has(name)) {
      continue;
    }
    let size = declaration.params.length;
    let calls = [];
    let only_called = true;
    for (let v of mentions) {
      let n = v.node;
      if (not_equal(n.name, name) || equal(n, declaration.id)) {
        continue;
      }
      let parent = v.stack[subtract(v.stack.length, 2)] ?? null;
      let called =
        not_equal(parent, null) &&
        equal(parent.type, "CallExpression") &&
        equal(parent.callee, n) &&
        equal(parent.arguments.length, size);
      if (not(called)) {
        only_called = false;
        break;
      }
      calls.push(parent);
    }
    if (not(only_called) || equal(calls.length, 0)) {
      continue;
    }
    for (let p = 0; less_than(p, size); p++) {
      let param = declaration.params[p];
      if (
        not_equal(param.type, "Identifier") ||
        not_equal(bindings.get(param.name), 1) ||
        reassigned.has(param.name)
      ) {
        continue;
      }
      function argument_at(call) {
        let argument = call.arguments[p];
        return argument;
      }
      let v2 = calls.map(argument_at);
      found.set(param.name, v2);
    }
  }
  return found;
}
