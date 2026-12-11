import { arguments_assert } from "./arguments_assert.mjs";
import { list_size } from "./list_size.mjs";
import { less_than } from "./less_than.mjs";
import { list_get } from "./list_get.mjs";
import { app_learn_js_program_step_kind_chosen } from "./app_learn_js_program_step_kind_chosen.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { app_learn_js_program_step_call_is } from "./app_learn_js_program_step_call_is.mjs";
import { not } from "./not.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { property_exists } from "./property_exists.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { app_learn_js_program_step_string_call_is } from "./app_learn_js_program_step_string_call_is.mjs";
import { equal_not } from "./equal_not.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { null_is } from "./null_is.mjs";
import { app_learn_js_program_step_assign_none_words } from "./app_learn_js_program_step_assign_none_words.mjs";
import { list_get_property } from "./list_get_property.mjs";
export function app_learn_js_program_step_order_words(
  actions,
  k,
  option_kind,
  line_text,
  noun,
) {
  arguments_assert(arguments, 5);
  ("why a choice is not the step now when the line does it at another time: later, or already done, or the line said complete with a step still to do. Returns null when none of these is so, and otherwise {reason, words}, words and code taking turns. actions is the line's steps in order and k the one asked now. 2026-10-23, at the human's asking: a choice the line makes later, or made earlier, gets a good explanation rather than a plain miss. The rule is said rather than the answer, so the learner still finds the step. Not picked: naming the step that comes first, which hands over the answer");
  ("2026-10-23, at the human's asking, whose words were: This line doesn't have a // yet, so it hasn't been declared; The // still has undefined as its value, so it hasn't been assigned yet. So each reason points at a sign on the screen - the // line, the value it shows, what is right of the =, the output - that says whether a step has happened. Not picked: the order rule alone, as it was, which the learner had to take on trust");
  let size = list_size(actions);
  ("past the last step, the step asked is saying the line is complete");
  let kind = "complete";
  if (less_than(k, size)) {
    let step = list_get(actions, k);
    ("2026-12-11: a call of a function taught before and not shown is chosen, and said, as any call is");
    let kind2 = property_get(step, "kind");
    kind = app_learn_js_program_step_kind_chosen(kind2);
  }
  function option_matches(step_kind) {
    "2026-11-13: whether the option chosen is the one a step of step_kind is chosen by; a function called, as push and pop are, is solved as an expression is, so it is chosen as Solve an expression";
    if (equal(option_kind, step_kind)) {
      return true;
    }
    let r29 =
      equal(option_kind, "evaluate") &&
      app_learn_js_program_step_call_is(step_kind);
    return r29;
  }
  if (option_matches(kind)) {
    return null;
  }
  let at = -1;
  let index = 0;
  let name = null;
  let value = null;
  let solved = null;
  let declared = false;
  let declared_valued_at = -1;
  let assigned = false;
  let logged = false;
  let pushed = false;
  ("2026-11-14: an unshift or a shift works at the start of the array, where a push or a pop works at its end");
  let end_word = "end";
  let cased_code = null;
  let cased_value = null;
  ("2026-12-02, for the return lessons: a line calling a function solves what is inside the call's ( ) before the call, and the rest of the line after it, so which evaluate is meant depends on where the call stands");
  let call_at = -1;
  let call_code = null;
  let calls_at = -1;
  let define_name = null;
  let returns = false;
  for (let item of actions) {
    let kind3 = property_get(item, "kind");
    let left = app_learn_js_program_step_kind_chosen(kind3);
    let solve_left = equal(option_kind, "evaluate") && equal(left, "evaluate");
    if (
      option_matches(left) &&
      (equal(at, -1) ||
        (solve_left && not(equal(call_at, -1)) && less_than(at, call_at)))
    ) {
      at = index;
    }
    if (equal(left, "call_function")) {
      call_at = index;
      call_code = property_get(item, "name") + "( )";
      solved = null;
    }
    if (property_get_or(item, "calls", false)) {
      calls_at = index;
    }
    if (equal(left, "define")) {
      define_name = property_get(item, "name");
    }
    if (equal(left, "return")) {
      returns = true;
    }
    if (equal(left, "declare")) {
      declared = true;
      name = property_get(item, "name");
      ("2026-12-05: a let line's declare holds its value, as its assign did before");
      if (property_exists(item, "value")) {
        declared_valued_at = index;
        let value10 = property_get(item, "value");
        value = js_value_code(value10);
      }
    }
    if (equal(left, "evaluate")) {
      ("the last piece solved is the whole, so its value is what the line comes to");
      let value2 = property_get(item, "value");
      solved = js_value_code(value2);
    }
    if (equal(left, "assign")) {
      assigned = true;
      name = property_get(item, "name");
      let value3 = property_get(item, "value");
      value = js_value_code(value3);
    }
    if (equal(left, "log")) {
      logged = true;
      let value4 = property_get(item, "value");
      value = js_value_code(value4);
    }
    if (equal(left, "push")) {
      pushed = true;
    }
    if (equal(left, "push") || equal(left, "pop")) {
      name = property_get(item, "name");
      let method = property_get(item, "method");
      let front = equal(method, "unshift") || equal(method, "shift");
      end_word = front ? "start" : "end";
      ("2026-11-22, for the splice lessons: a splice works at the index it names");
      if (equal(method, "splice")) {
        let value7 = property_get(item, "index");
        end_word = "index " + js_value_code(value7);
      }
      let value5 = property_get(item, "value");
      value = js_value_code(value5);
    }
    if (equal(left, "reverse")) {
      ("2026-11-22, for the reverse lesson: a reverse writes the whole array again, so the sign is the whole array turned around");
      name = property_get(item, "name");
      let value8 = property_get(item, "after");
      value = js_value_code(value8);
    }
    if (app_learn_js_program_step_string_call_is(left)) {
      ("2026-11-23, for the toUpperCase lessons: a string function changes no name, so the sign is the line itself, still showing the call or the string it gave back. Kept apart from name and value, which the line's assign or log says");
      cased_code = property_get(item, "name") + "." + left + "()";
      let value9 = property_get(item, "value");
      cased_value = js_value_code(value9);
    }
    index = index + 1;
  }
  ("where the value is solved: inside the ( ) on a line that logs, right of the = on a line that assigns, and otherwise the condition of an if");
  let solved_in = ["The condition is"];
  let let_valued = equal_not(declared_valued_at, -1);
  if (assigned || let_valued) {
    solved_in = ["The right of the ", "=", " is"];
  }
  if (logged) {
    solved_in = ["What is inside ", "console.log( )", " is"];
  }
  if (pushed) {
    solved_in = ["What is inside ", ".push( )", " is"];
  }
  if (returns) {
    solved_in = ["What is after ", "return", " is"];
  }
  ("whether the call has not been made yet, so that what is solved now is inside its ( )");
  let b = equal(call_at, -1);
  let before_call = not(b) && less_than_equal(k, call_at);
  if (before_call) {
    solved_in = ["What is inside ", call_code, " is"];
  }
  function words_then(words, more) {
    "words followed by more, the last text of words and the first of more joined, so words and code still take turns";
    let joined = [];
    for (let piece of words) {
      joined.push(piece);
    }
    let last = subtract(joined.length, 1);
    joined[last] = joined[last] + more[0];
    for (let piece of more.slice(1)) {
      joined.push(piece);
    }
    return joined;
  }
  function line_of(more) {
    "the words naming the // line of name, followed by more, which starts with words";
    let joined = ["The ", "//", " line of ", name];
    for (let piece of more) {
      joined.push(piece);
    }
    return joined;
  }
  function line_end(shows, after) {
    "the // line of name, saying whether it shows value at the end the step works on";
    let r32 = line_of([shows, value, " at its " + end_word + after]);
    return r32;
  }
  function sign_not_yet(step_kind) {
    "what on the screen shows a step has not happened yet";
    if (equal(step_kind, "call_function")) {
      let r37 = ["", call_code, " has not been called yet"];
      return r37;
    }
    if (equal(step_kind, "define")) {
      let r38 = [
        "The function named ",
        define_name,
        " has not been declared yet",
      ];
      return r38;
    }
    if (equal(step_kind, "declare")) {
      let r7 = [
        "",
        name,
        " has no ",
        "//",
        " line yet, so it has not been declared",
      ];
      return r7;
    }
    if (equal(step_kind, "evaluate")) {
      let r8 = words_then(solved_in, [
        " not one value yet, so it has not been solved",
      ]);
      return r8;
    }
    if (equal(step_kind, "assign")) {
      if (declared) {
        let r9 = line_of([
          " still has ",
          "undefined",
          " as its value, so it has not been assigned yet",
        ]);
        return r9;
      }
      let r10 = line_of([
        " still has its old value, so it has not been assigned yet",
      ]);
      return r10;
    }
    if (equal(step_kind, "log")) {
      let r11 = [
        "The output does not show this " +
          noun +
          "'s value yet, so it has not been logged",
      ];
      return r11;
    }
    if (equal(step_kind, "push")) {
      let r25 = line_end(" does not show ", " yet, so it has not been added");
      return r25;
    }
    if (equal(step_kind, "pop")) {
      let r30 = line_end(" still shows ", ", so it has not been taken off");
      return r30;
    }
    if (equal(step_kind, "reverse")) {
      let r33 = line_of([
        " does not show ",
        value,
        " yet, so it has not been turned around",
      ]);
      return r33;
    }
    if (app_learn_js_program_step_string_call_is(step_kind)) {
      let r35 = [
        "This " + noun + " still shows ",
        cased_code,
        ", so it has not been called yet",
      ];
      return r35;
    }
    if (equal(step_kind, "reset")) {
      let r22 = [
        "This block still shows the values solved into it the last time it ran, so it has not been reset",
      ];
      return r22;
    }
    let r12 = ["This " + noun + " is still written the short way"];
    return r12;
  }
  function sign_done(step_kind) {
    "what on the screen shows a step has happened already";
    if (equal(step_kind, "call_function")) {
      let r39 = ["", call_code, " has already been called"];
      return r39;
    }
    if (equal(step_kind, "define")) {
      let r40 = [
        "The function named ",
        define_name,
        " has already been declared",
      ];
      return r40;
    }
    if (equal(step_kind, "evaluate") && before_call) {
      let r41 = words_then(solved_in, [
        " already one value, so it has already been solved",
      ]);
      return r41;
    }
    if (equal(step_kind, "evaluate") && null_is(solved)) {
      ("nothing was solved after the call returned, so what the line comes to is the value returned into it");
      let r42 = words_then(solved_in, [
        " already one value, so there is nothing more to solve",
      ]);
      return r42;
    }
    if (equal(step_kind, "declare")) {
      let r13 = [
        "",
        name,
        " already has its ",
        "//",
        " line, so it has already been declared",
      ];
      return r13;
    }
    if (equal(step_kind, "evaluate")) {
      let r14 = words_then(solved_in, [
        " already one value, ",
        solved,
        ", so it has already been solved",
      ]);
      return r14;
    }
    if (equal(step_kind, "assign")) {
      let r15 = line_of([
        " already has ",
        value,
        " as its value, so it has already been assigned",
      ]);
      return r15;
    }
    if (equal(step_kind, "log")) {
      let r16 = [
        "The output already shows ",
        value,
        ", so it has already been logged",
      ];
      return r16;
    }
    if (equal(step_kind, "push")) {
      let r26 = line_end(" already shows ", ", so it has already been added");
      return r26;
    }
    if (equal(step_kind, "pop")) {
      let r31 = line_end(
        " no longer shows ",
        ", so it has already been taken off",
      );
      return r31;
    }
    if (equal(step_kind, "reverse")) {
      let r34 = line_of([
        " already shows ",
        value,
        ", so it has already been turned around",
      ]);
      return r34;
    }
    if (app_learn_js_program_step_string_call_is(step_kind)) {
      let r36 = [
        "This " + noun + " already shows ",
        cased_value,
        " in place of ",
        cased_code,
        ", so it has already been called",
      ];
      return r36;
    }
    if (equal(step_kind, "reset")) {
      let r23 = [
        "This block is already back to how it is written, so it has already been reset",
      ];
      return r23;
    }
    let r17 = ["This " + noun + " is already written the long way"];
    return r17;
  }
  if (equal(option_kind, "complete")) {
    let v = sign_not_yet(kind);
    let r = {
      reason: "complete_early",
      words: words_then(v, [". So this " + noun + " is not complete yet"]),
    };
    return r;
  }
  if (
    equal(option_kind, "evaluate") &&
    before_call &&
    equal(kind, "call_function")
  ) {
    ("2026-12-02, for the return lessons: the call is next, whether or not something on the line is solved after it");
    let solved_before = less_than(at, k);
    let b2 = equal(at, -1);
    let r43 = {
      reason: "call_first",
      words:
        not(b2) && solved_before
          ? sign_done("evaluate")
          : [
              "",
              call_code,
              " has not been called yet, and what it gives back is not known until it is called",
            ],
    };
    return r43;
  }
  if (equal(at, -1) && equal(option_kind, "evaluate") && before_call) {
    let r44 = {
      reason: "call_first",
      words: sign_not_yet("call_function"),
    };
    return r44;
  }
  if (equal(at, -1) && equal(option_kind, "expand")) {
    ("2026-10-23, at the human's asking: writing it the long way, chosen on a line with no shorter way in it, says what a shorter way looks like, so the learner can see this line has none; shown with the line's own name where it has one");
    let shown = null_is(name) ? "a" : name;
    let r18 = {
      reason: "long_already",
      words: [
        "Only a line written the shorter way, like ",
        shown + " += 1;",
        " or ",
        shown + "++;",
        ", has a long way to write. This " + noun + " has no ",
        "+=",
        " or ",
        "++",
        ", so it is already written the long way",
      ],
    };
    return r18;
  }
  if (equal(at, -1) && equal(option_kind, "declare")) {
    ("2026-10-23, at the human's asking, whose words were: if a line has let then it needs a declare; however this line doesn't have let. Said one way only, if and not only if, so it stays true once var or const is taught; and only let is named, the one way to declare this course has taught so far. Not picked: This line doesn't have let, so no declare, which says let is the only way");
    let r19 = {
      reason: "declare_none",
      words: [
        "If a line has ",
        "let",
        ", then it needs a declare. However, this " + noun + " doesn't have ",
        "let",
      ],
    };
    return r19;
  }
  if (equal(at, -1) && equal(option_kind, "assign") && let_valued) {
    ("2026-12-05, at the human's asking, the words approved that day: a let line has an =, so Assign a value chosen on it is told why the = is not an assign of its own. Said once the declare is done as well, without telling the learner to choose it");
    let declare_ahead = less_than_equal(k, declared_valued_at);
    let r46 = {
      reason: "assign_in_declare",
      words: declare_ahead
        ? [
            "On a ",
            "let",
            " line, the ",
            "=",
            " gives the name its first value as it is declared, so choose Declare a variable",
          ]
        : [
            "On a ",
            "let",
            " line, the ",
            "=",
            " gives the name its first value as it is declared, and ",
            name,
            " has already been declared",
          ],
    };
    return r46;
  }
  if (equal(at, -1) && equal(option_kind, "assign")) {
    ("line_text is the line as written, so the words can name an operator holding = that is not an assign");
    let r20 = {
      reason: "assign_none",
      words: app_learn_js_program_step_assign_none_words(line_text),
    };
    return r20;
  }
  if (equal(at, -1) && equal(option_kind, "log")) {
    ("2026-10-23, at the human's asking, in their words: Logging to the console needs console.log(...) - but there is no console.log(...)");
    let r21 = {
      reason: "log_none",
      words: [
        "Logging to the console needs ",
        "console.log(...)",
        " - but there is no ",
        "console.log(...)",
      ],
    };
    return r21;
  }
  if (equal(at, -1) && equal(option_kind, "reset")) {
    ("2026-10-28: Reset the line, chosen on a line running for the first time, says why there is nothing to put back");
    let r24 = {
      reason: "reset_none",
      words: [
        "Only a while that ran before still shows values solved into its block, and the whole block is reset there, at the while. There is nothing to reset here",
      ],
    };
    return r24;
  }
  if (
    equal(at, -1) &&
    equal(option_kind, "call_function") &&
    not(equal(calls_at, -1))
  ) {
    ("2026-12-03, at the human's asking: a line with a call and more to solve is solved, and its calls are pressed as it is");
    let solved_is = less_than(calls_at, k);
    let r45 = {
      reason: "call_while_solving",
      words: [
        solved_is
          ? "The function was already called while the expression was solved"
          : "There is more to solve here than one call. The function is called while the expression is solved",
      ],
    };
    return r45;
  }
  if (equal(at, -1)) {
    return null;
  }
  if (less_than(at, k)) {
    let value6 = list_get_property(actions, at, "kind");
    let r2 = {
      reason: "done_already",
      words: sign_done(value6),
    };
    return r2;
  }
  let not_yet = sign_not_yet(kind);
  if (equal(kind, "declare")) {
    let r3 = {
      reason: "declare_first",
      words: words_then(not_yet, [
        ", and a name is declared before it is given a value",
      ]),
    };
    return r3;
  }
  if (equal(kind, "evaluate") && equal(option_kind, "declare")) {
    ("2026-12-05, at the human's asking: a let line solves the right of the = first, and then declares its name holding that value. This replaces the order of 2026-10-23, which declared first");
    let r47 = {
      reason: "evaluate_first",
      words: words_then(not_yet, [
        ", and a ",
        "let",
        " line declares its name once the right of the ",
        "=",
        " is solved, holding that value",
      ]),
    };
    return r47;
  }
  if (equal(kind, "evaluate") && equal(option_kind, "assign")) {
    let r4 = {
      reason: "evaluate_first",
      words: words_then(not_yet, [
        ", and a value is assigned once it is solved",
      ]),
    };
    return r4;
  }
  if (equal(kind, "evaluate") && equal(option_kind, "log")) {
    let r5 = {
      reason: "evaluate_first",
      words: words_then(not_yet, [", and a value is logged once it is solved"]),
    };
    return r5;
  }
  let r6 = {
    reason: "later",
    words: words_then(not_yet, [", and that comes first"]),
  };
  return r6;
}
