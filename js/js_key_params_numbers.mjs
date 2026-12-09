import { equal } from "./equal.mjs";
import { js_visit } from "./js_visit.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { not } from "./not.mjs";
import { less_than } from "./less_than.mjs";
export function js_key_params_numbers(ast, reassigned) {
  "2026-12-09, for the learn_js function lessons that take an index, swap(list, i, j): the parameter names that can only ever hold a number, because the function they belong to is only ever called right here, and every call hands a written number to that parameter.";
  "Strict on purpose, since it lets a key through the check that keeps code from reaching the language's machinery. The function is declared once, is not exported, and every other mention of its name is the callee of a call - never handed on, stored or given a new value - so no call can arrive from anywhere this code does not show. Every call passes as many arguments as there are parameters, and in this parameter's place a written number, or a minus sign before one. The parameter is a plain name, bound exactly once in the whole code, counting every parameter and pattern, and never given a new value, so the spelling means this one parameter everywhere.";
  "Not picked: a call passing a name already proven a number, which would have this check trust the other one as well.";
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
  function written_number_is(argument) {
    if (equal(argument.type, "Literal")) {
      let is = equal(typeof argument.value, "number");
      return is;
    }
    let is2 =
      equal(argument.type, "UnaryExpression") &&
      equal(argument.operator, "-") &&
      equal(argument.argument.type, "Literal") &&
      equal(typeof argument.argument.value, "number");
    return is2;
  }
  let names = new Set();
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
      function argument_number_is(call) {
        let is3 = written_number_is(call.arguments[p]);
        return is3;
      }
      if (calls.every(argument_number_is)) {
        names.add(param.name);
      }
    }
  }
  return names;
}
