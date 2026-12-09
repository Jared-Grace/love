import { property_set } from "./property_set.mjs";
export function app_learn_js_program_trace_function_value(code) {
  "a function held as a value, standing for the function written as the code given, console.log or a declared function's name: it carries that code, so a note writes it as the lesson wrote it, and it is the same value wherever it is handed, so a name given it can be followed to the function";
  '2026-12-09, asked through the session writing the function lessons, for let log = console.log; and call(hello);: "a bare name is a value; calling a variable or parameter that holds a function runs that function". Not picked: the function\'s node itself, which a note would write as its whole parse; nor the code as text, which a lesson logging a string of the same words could not be told apart from.';
  '2026-12-09, approved by the human through the same session: "write a function value as its written name, not [Function: log]", since every other value a note writes is code a learner could type. So the value carries its code rather than a function name, and needs no name set on it. Not picked: Node\'s own [Function: log], whose log only matches let log by chance.';
  function held() {}
  property_set(held, "code", code);
  return held;
}
