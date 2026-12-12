import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_program_trace } from "./app_learn_js_program_trace.mjs";
import { catch_null } from "./catch_null.mjs";
import { null_is } from "./null_is.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { not } from "./not.mjs";
import { undefined_is } from "./undefined_is.mjs";
import { text_to } from "./text_to.mjs";
import { list_add } from "./list_add.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { equal } from "./equal.mjs";
import { list_includes } from "./list_includes.mjs";
import { property_exists } from "./property_exists.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
export function app_learn_js_program_trace_wrong_say(question, answer, choice) {
  arguments_assert(arguments, 3);
  ("said when a learner picks a wrong output for a program that gives names values or asks an if: the program followed line by line, saying what each name holds as it is given it, what each if's condition comes to and so whether its { } runs, and what each line writes out, as parts that take turns between words and code. null when the program cannot be traced, gives no name a value and asks no if, or traces to anything but the right answer");
  ("2026-10-26: ifs were added because a program of ifs and writing-out alone was left silent, and the only reminder it ever met was the reversed-lines one, when the shuffle happened to offer that pick - which made a lesson's silence differ from run to run");
  ("The working comes from the trace the step-by-step lessons are built on, so this reminder and those lessons follow a program by one rule. The choice pressed is not read: every wrong output is answered by the same working, because following the names is what was missed. Not picked: a sentence per kind of wrong pick, which says why one pick is wrong but leaves the learner to work out the right one; only the lines that change a name, which leaves out the writing-out the question is asking about");
  function trace_get() {
    let traced = app_learn_js_program_trace(question);
    return traced;
  }
  let trace = catch_null(trace_get);
  if (null_is(trace)) {
    return null;
  }
  let parts = [];
  let words = "Remember: follow it one line at a time: ";
  let assigned = [];
  let logged = [];
  function code_add(code) {
    "the words waiting so far, then a piece of code after them, so the parts keep taking turns";
    list_add_multiple(parts, [words, code]);
    words = "";
  }
  let checked = [];
  let loops_checked = [];
  function then_add() {
    let first =
      list_empty_is(assigned) &&
      list_empty_is(logged) &&
      list_empty_is(checked);
    if (not(first)) {
      words = words + ", then ";
    }
  }
  function logged_say(logged_value) {
    "A missing property is written out as the word undefined, as console.log writes it (a lesson on missing properties crashed this, 2026-12-09).";
    let written = undefined_is(logged_value)
      ? "undefined"
      : text_to(logged_value);
    then_add();
    words = words + "it writes out ";
    code_add(written);
    list_add(logged, written);
  }
  for (let entry of trace) {
    let actions = property_get(entry, "actions");
    let condition = property_get_or(entry, "condition", null);
    if (null_not_is(condition)) {
      ("an if's line says what its condition comes to and what that means for the { } after it; the condition is as the trace read it off the statement, so a name in it is shown as the learner wrote it");
      let index = property_get(entry, "line");
      let condition_text = property_get(entry, "condition_text");
      then_add();
      code_add(condition_text);
      words = words + " is ";
      let t = text_to(condition);
      code_add(t);
      let alternate = property_get(entry, "alternate");
      ("2026-10-26: a while's line is checked again after every pass, so each check is said where it happens, and a false one ends the loop rather than skipping lines");
      ("2026-10-26: a while checked again says only that its { } runs again, since the first check already said what the { } holds; the shorter words keep a long loop readable");
      let again =
        equal(alternate, "loop") && list_includes(loops_checked, index);
      list_add(loops_checked, index);
      if (condition && again) {
        words = words + ", so its { } runs again";
      } else if (condition) {
        words = words + ", so the lines inside its { } run";
      } else if (equal(alternate, "loop")) {
        words = words + ", so the loop stops";
      } else if (equal(alternate, "none")) {
        words = words + ", so the lines inside its { } are skipped";
      } else {
        words =
          words +
          ", so the lines inside its { } are skipped and it goes on to the else";
      }
      list_add(checked, condition_text);
    }
    for (let action of actions) {
      let kind = property_get(action, "kind");
      ("2026-12-05: a let line's declare holds its value, as its assign did before, so it is said the same way");
      let valued_declare =
        equal(kind, "declare") && property_exists(action, "value");
      if (equal(kind, "assign") || valued_declare) {
        let value = property_get(action, "value");
        let name = property_get(action, "name");
        then_add();
        code_add(name);
        words = words + " holds ";
        let code2 = js_value_code(value);
        code_add(code2);
        list_add(assigned, name);
      }
      ("2026-11-13: a pop changes what its array holds the way a push does, so it is said the same way");
      if (equal(kind, "push") || equal(kind, "pop") || equal(kind, "reverse")) {
        let name6 = property_get(action, "name");
        then_add();
        code_add(name6);
        words = words + " holds ";
        let value2 = property_get(action, "after");
        let code3 = js_value_code(value2);
        code_add(code3);
        list_add(assigned, name6);
      }
      if (equal(kind, "call_over")) {
        ("2026-12-11: a call of a function taught before and not shown changes the arrays handed to it, so each is said as a push says its array");
        for (let change of property_get(action, "changes")) {
          let name_over = property_get(change, "name");
          then_add();
          code_add(name_over);
          words = words + " holds ";
          let value3 = property_get(change, "value");
          let code_over = js_value_code(value3);
          code_add(code_over);
          list_add(assigned, name_over);
        }
        ("2026-12-12, for a.forEach(log): what the call logged is said as a log says it");
        for (let logged_over of property_get(action, "logs")) {
          logged_say(logged_over);
        }
      }
      if (equal(kind, "log")) {
        let value4 = property_get(action, "value");
        logged_say(value4);
      }
    }
  }
  if (list_empty_is(assigned) && list_empty_is(checked)) {
    return null;
  }
  let b2 = equal(words, "");
  if (not(b2)) {
    list_add(parts, words);
  }
  let output = list_join_newline(logged);
  let right = text_to(answer);
  let b = equal(output, right);
  if (not(b)) {
    return null;
  }
  return parts;
}
