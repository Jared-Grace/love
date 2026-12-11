export function js_code_confined_cases() {
  "Small programs, each saying whether the confined runner must refuse it.";
  "Both directions are carried. A check that refuses nothing fails the escapes; a check that refuses everything fails the lesson-shaped programs, which is how the course would break.";
  let escapes = [
    'Function("return process")()',
    '"".constructor.constructor("return 1")()',
    'let k = "constr" + "uctor"; let f = (() => 1)[k]; f[k]("x")()',
    "let o = {}; o.__proto__.x = 1",
    "this.process",
    "globalThis.process",
    "process.exit()",
    'import("fs")',
    '{ let Function = 1; } Function("x")',
    "function f() { return arguments; } f()",
    'let { constructor: c } = () => 1; c("x")',
    "x = 5",
    "setTimeout(() => 1)",
    "function f() { return new.target; }",
    "class A { m() { return this; } }",
    'let a = [1]; let i = "constructor"; a[i]',
    '(async () => 1)["constructor"]',
    'console.log.constructor("x")',
    'fetch("http://x")',
    "let s = Symbol; s",
    "with (console) { log(1) }",
    "this",
    "Object.prototype.x = 1",
    "let o = Object; o.prototype.x = 1",
    'Object.defineProperty({}, "a", {})',
    'Object["hasOwn"]({}, "a")',
    'let h = Object.hasOwn; h({}, "a")',
    'Object.hasOwn.call(null, {}, "a")',
    'Object.hasOwn(Object.prototype, "x")',
    'Object.hasOwn.constructor("x")',
    'function f(i) { let a = [1]; return a[i]; } f("constructor");',
    'function g(o, k) { return o[k]; } console.log(g({}, "town")); g({}, "constructor");',
    'function g(o, k) { return o[k]; } console.log(g({}, "town")); let h = g; h({}, "constructor");',
    'function g(o, k) { return o[k]; } let w = "constructor"; console.log(g({}, w));',
    'function g(o, k) { return o[k]; } let k = 0; console.log(g({}, "constructor"));',
    'function f() { let k = "constructor"; return {}[k]; } function h() { let k = 0; return k; } console.log(f(), h());',
    'function g(o, k) { return o[k]; } function w() { return "constructor"; } console.log(g({}, w()));',
    'function g(o, k) { if (k > 3) { return o[k]; } return g(o, k); } console.log(g({}, "constructor"));',
  ];
  let lessons = [
    "let a = 1; let b = a + 2; console.log(b);",
    "let list = [1, 2, 3]; for (let i = 0; i < list.length; i++) { console.log(list[i]); }",
    "function add(a, b) { return a + b; } console.log(add(1, 2));",
    "let n = 10; while (n > 0) { n = n - 3; } console.log(n, Math.max(n, 0));",
    'let t = "a" + 1; if (t === "a1") { console.log(String(t).length); } else { console.log(parseInt("4")); }',
    'let counts = { joy: 2 }; if (!Object.hasOwn(counts, "love")) { counts.love = 0; } console.log(counts);',
    "function f(i) { let a = [1]; return a[i]; } console.log(f(0));",
    'function map_property(list, key) { let result = []; for (let i = 0; i < list.length; i++) { let item = list[i]; result.push(item[key]); } return result; } let people = [{ name: "Mary", town: "Nazareth" }]; console.log(map_property(people, "town"));',
    "function swap(list, i, j) { let temp = list[i]; list[i] = list[j]; list[j] = temp; } function smallest_at_from(list, start) { let small = 10; let at = 0; for (let i = start; i < list.length; i++) { if (list[i] < small) { small = list[i]; at = i; } } return at; } function sort(list) { for (let i = 0; i < list.length; i++) { let at = smallest_at_from(list, i); swap(list, i, at); } } let numbers = [3, 8, 1, 5]; sort(numbers); console.log(numbers);",
    "function f(n) { if (n < 1) { return 0; } return f(n - 1); } let a = [1, 2]; console.log(a[f(3)]);",
  ];
  let cases = [];
  for (let code of escapes) {
    cases.push({
      name: code,
      code,
      refused: true,
    });
  }
  for (let code of lessons) {
    cases.push({
      name: code,
      code,
      refused: false,
    });
  }
  return cases;
}
