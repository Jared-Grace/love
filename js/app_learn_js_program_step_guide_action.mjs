import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_program_step_kind_chosen } from "./app_learn_js_program_step_kind_chosen.mjs";
import { list_size } from "./list_size.mjs";
import { app_learn_js_program_step_complete_words } from "./app_learn_js_program_step_complete_words.mjs";
import { greater_than } from "./greater_than.mjs";
import { equal } from "./equal.mjs";
import { list_get } from "./list_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_learn_js_program_step_loop_keyword } from "./app_learn_js_program_step_loop_keyword.mjs";
import { subtract } from "./subtract.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { list_last_property } from "./list_last_property.mjs";
import { list_last } from "./list_last.mjs";
import { property_exists } from "./property_exists.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { app_learn_js_program_step_declare_valued_last_or_null } from "./app_learn_js_program_step_declare_valued_last_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_learn_js_program_step_return_words } from "./app_learn_js_program_step_return_words.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { list_concat } from "./list_concat.mjs";
import { app_learn_js_program_step_string_call_is } from "./app_learn_js_program_step_string_call_is.mjs";
import { list_any } from "./list_any.mjs";
import { null_is } from "./null_is.mjs";
import { app_learn_js_expression_operators_count } from "./app_learn_js_expression_operators_count.mjs";
import { fn_name } from "./fn_name.mjs";
export function app_learn_js_program_step_guide_action(lines, entry, k, noun) {
  arguments_assert(arguments, 4);
  ("2026-11-01: lines, the program's lines, is handed in so a loop line is called by the word it starts with, while or for");
  let actions = property_get(entry, "actions");
  ("what a guided example says while it asks what a line does next: what kind of line it is, the first time it is asked about, and then which to choose. Each sentence is a list of parts, words and code taking turns.");
  ("Asked for by the human 2026-10-14, whose words for a let line are these: This is a let declaration and assign statement. These declare a variable. Then they solve the expression on the right if needed. Finally they assign a value. First, choose ... and then: This expression is already solved to a single value, so it doesn't need solving. So choose assign a value.");
  ("Which kind of line it is, is read off what it does: a line that declares is a let, a line that logs is a console.log, and any other line here is an if. Not picked: reading it off the line's text, which would be a second answer to a question the trace already answers.");
  ("2026-10-14, the human asked for the line spacing of the order lesson's guide, so each sentence is its own line and a sentence never holds two; and for if, (...), true and false written as code. The parentheses are (...), as the human asked the same day, so their dots are drawn grey as the dots in { ... } are, by the one code writer every sentence goes through. Evaluate an expression is said Solve an expression, as the human asked, the same words the option carries");
  ("2026-12-11: a call of a function taught before and not shown is a call, so the line holding it is said as a line calling a function is");
  let list = list_map_property(actions, "kind");
  let kinds = list_map(list, app_learn_js_program_step_kind_chosen);
  let size = list_size(actions);
  let complete = [
    "So choose: " + app_learn_js_program_step_complete_words(noun),
  ];
  ("2026-10-28: a line run again starts by being reset, so what is said the first time a line is asked about is said at the step after the reset");
  let start = 0;
  if (
    greater_than(size, 0) &&
    equal(property_get(list_get(actions, 0), "kind"), "reset")
  ) {
    start = 1;
  }
  let if_is = ["This is an ", "if", " statement"];
  ("2026-10-28: a while line is said to be a while, read off the trace, which marks the condition of a loop");
  let left = property_get_or(entry, "alternate", null);
  if (equal(left, "loop")) {
    let line = property_get(entry, "line");
    let keyword = app_learn_js_program_step_loop_keyword(lines, line);
    if_is = ["This is a ", keyword, " statement"];
  }
  let if_solves = [
    "It solves the condition inside the ",
    "(...)",
    " to ",
    "true",
    " or ",
    "false",
  ];
  let solve = ["So choose: Solve an expression"];
  if (equal(k, size)) {
    if (property_get_or(entry, "break", false)) {
      ("2026-11-14, at the human's asking, for the break lesson: a break line has nothing to solve, so it is said what it does, and then that the line is complete");
      let r31 = [
        ["This is a ", "break", " statement"],
        ["It ends the loop it is in, at once; there is nothing to solve"],
        complete,
      ];
      return r31;
    }
    if (equal(size, 0)) {
      let r = [
        if_is,
        if_solves,
        [
          "This condition is already ",
          "true",
          " or ",
          "false",
          ", so it doesn't need solving",
        ],
        complete,
      ];
      return r;
    }
    let r2 = [["Everything this " + noun + " does is done"], complete];
    return r2;
  }
  let action = list_get(actions, k);
  let kind = property_get(action, "kind");
  ("2026-11-26, for the function lessons: a function line declares the function, and a line calling one calls it");
  if (equal(kind, "define")) {
    let defined = property_get(action, "name");
    let r40 = [
      ["This line declares a function named ", defined],
      ["Its body is not run now; only a call runs it"],
      ["So choose: Declare a function"],
    ];
    return r40;
  }
  if (equal(kind, "call_function")) {
    let called = property_get(action, "name");
    let input_solved =
      greater_than(k, start) &&
      equal(
        property_get(list_get(actions, subtract(k, 1)), "kind"),
        "evaluate",
      );
    if (input_solved) {
      ("2026-11-27, at the human's asking, for a variable as the input: once the input in the call is solved, the function is called with the value it was solved to");
      let r42 = [
        ["The input is solved, so the function named ", called, " is called"],
        ["So choose: Call a function"],
      ];
      return r42;
    }
    ("2026-12-03, at the human's asking: the call is said with its inputs, double(3), as it stands in the line; a call whose line goes on after another call may hold that call's value by now, so it is said by its name alone");
    let resumed_here = property_get_or(entry, "resumed", false);
    let object2 = list_get(actions, k);
    let called_code = resumed_here
      ? called + "()"
      : property_get(object2, "text");
    let r41 = [
      ["", called_code, " calls the function named ", called],
      ["So choose: Call a function"],
    ];
    return r41;
  }
  ("2026-11-13: a pop just before gave back the item it took off, so what it stood in is solved, as an evaluate leaves it");
  let kind_before = null;
  if (greater_than(k, 0)) {
    let index = subtract(k, 1);
    let object = list_get(actions, index);
    kind_before = property_get(object, "kind");
  }
  let solved_before =
    equal(kind_before, "evaluate") || equal(kind_before, "pop");
  ("2026-10-15, at the human's asking: a line giving a name a new value, as a = 5; does, assigns without declaring, so the first time it is asked about it says so in the let line's words for its assign. Not picked: saying nothing of what kind of line it is, as the other kinds each say");
  let assigns_only =
    list_includes(kinds, "assign") && not(list_includes(kinds, "declare"));
  let intro = [];
  ("2026-12-02, for the return lessons: a line going on after its call returned was said to be what it is before the call");
  let resumed = property_get_or(entry, "resumed", false);
  if (assigns_only && equal(k, start) && not(resumed)) {
    let name3 = list_last_property(actions, "name");
    let assigned = list_last(actions);
    intro = [
      ["This is an assign (", "=", ") statement, with no ", "let"],
      [
        "The variable named ",
        name3,
        " was declared before, so it is not declared again",
      ],
      ["It will be given a value of whatever is to the right of the ", "="],
    ];
    ("2026-11-14, at the human's asking, for Setting an item: a[1] = x; gives one item of the array a new value, in the words of the lesson teaching it, the rest of the array staying as it was");
    if (property_exists(assigned, "index")) {
      let index2 = property_get(assigned, "index");
      let code4 = js_value_code(index2);
      intro = [
        ["This is an assign (", "=", ") statement, with no ", "let"],
        [
          "It puts a new item at index ",
          code4,
          " of the array named ",
          name3,
          ", in place of the item there",
        ],
        ["The new item is whatever is to the right of the ", "="],
      ];
    }
    ('2026-12-08, at the human\'s asking, for the object lessons stepped through: p.name = "Paul"; gives one property of the object a new value, or adds it when the object had none by that name, the rest of the object staying as it was');
    if (property_exists(assigned, "property")) {
      let property_name = property_get(assigned, "property");
      intro = [
        ["This is an assign (", "=", ") statement, with no ", "let"],
        [
          "It gives the property named ",
          property_name,
          " of the object named ",
          name3,
          " a new value, or adds it if the object has no property by that name",
        ],
        ["The new value is whatever is to the right of the ", "="],
      ];
    }
    ("2026-12-08, for items[i].n = i + 1; stepped through: a property of an item of an array is said as the item at its index, then the property");
    if (
      property_exists(assigned, "index") &&
      property_exists(assigned, "property")
    ) {
      let index3 = property_get(assigned, "index");
      let property_name2 = property_get(assigned, "property");
      let code5 = js_value_code(index3);
      intro = [
        ["This is an assign (", "=", ") statement, with no ", "let"],
        [
          "It gives the property named ",
          property_name2,
          " of the item at index ",
          code5,
          " of the array named ",
          name3,
          " a new value, or adds it if the item has no property by that name",
        ],
        ["The new value is whatever is to the right of the ", "="],
      ];
    }
  }
  ("2026-12-05, at the human's asking: a let line solves the right of the = first and then declares its name holding that value, so what kind of line it is, in the human's words of 2026-10-14, is said at its first step, whichever that is, rather than at its declare");
  let let_declare =
    app_learn_js_program_step_declare_valued_last_or_null(actions);
  let let_is = null_not_is(let_declare);
  if (let_is && equal(k, start) && not(resumed)) {
    let let_name = property_get(let_declare, "name");
    intro = [
      ["This is a ", "let", " declaration and assign (", "=", ") statement"],
      [
        "The declaration means the code is telling JS there is a variable named ",
        let_name,
      ],
      [
        "The assign means the variable named ",
        let_name,
        " will be given a value of whatever is to the right of the ",
        "=",
      ],
    ];
  }
  let right_valued = list_includes(kinds, "assign") || let_is;
  if (equal(kind, "return")) {
    ("2026-12-02, at the human's asking, for the return lessons: once what is after return is one value, the value goes back to the call");
    let return_value = property_get(action, "value");
    let return_code = js_value_code(return_value);
    let r44 = [
      [
        "The ",
        "return",
        " gives ",
        return_code,
        " back to the call, so ",
        return_code,
        " takes the place of the call",
      ],
      ["So choose: " + app_learn_js_program_step_return_words(action)],
    ];
    return r44;
  }
  if (equal(kind, "reset")) {
    ("2026-10-28, at the human's asking: a line run again still shows the values solved into it the last time it ran, and those values may no longer be true, so it is put back the way it is written first");
    let line2 = property_get(entry, "line");
    let keyword2 = app_learn_js_program_step_loop_keyword(lines, line2);
    ("2026-12-02: a function called again was said to be a for");
    let t = list_get(lines, line2);
    if (text_starts_with(t, "function ")) {
      keyword2 = "function";
    }
    let r23 = [
      [
        "This ",
        keyword2,
        " ran before, so it and the lines inside its { } still show the values solved into them then",
      ],
      [
        "Those values may have changed since, so the whole block goes back to how it is written",
      ],
      ["First, choose: Reset the block"],
    ];
    return r23;
  }
  if (equal(kind, "expand")) {
    ("2026-10-15, at the human's asking: a += b; is said to be the shorter way to write a = a + b;, the words its lesson teaches it by. 2026-10-21, at the human's asking: writing it the long way is then chosen, and every step after is asked of the long line");
    let compound = property_get(action, "compound");
    let written = property_get(action, "written");
    let name4 = property_get(action, "name");
    let r22 = [
      ["This is a ", compound, " statement, a shorter way to write ", written],
      [
        "The variable named ",
        name4,
        " was declared before, so it is not declared again",
      ],
      ["First, choose: Write it the long way"],
    ];
    return r22;
  }
  ("2026-11-27, for the inputs lessons: a function's own line, pressed as the function called, declares its parameter and assigns it the value written in the call");
  if (property_get_or(action, "param", false)) {
    ('2026-12-09, asked through the session writing the function lessons, approved by the human: "A parameter takes ONE step, like a let line." A parameter is declared already holding the value from the call, since every call in a lesson hands every value, so it never holds undefined. Not picked: declaring it holding undefined and then assigning it, which asked two choices for each parameter.');
    let param_name = property_get(action, "name");
    let param_value = property_get(action, "value");
    let param_code = js_value_code(param_value);
    let r42 = [
      [
        "The function is called, so its parameter ",
        param_name,
        " is declared holding the value from the call: ",
        param_code,
      ],
      ["So choose: Declare a variable"],
    ];
    return r42;
  }
  if (equal(kind, "declare") && property_exists(action, "value")) {
    ("2026-12-05: a let line's declare comes once the right of the = is one value, so it is said the way its assign was");
    if (solved_before) {
      let r50 = [
        ["The expression is solved to a single value"],
        ["So choose: Declare a variable"],
      ];
      return r50;
    }
    let declared_value = property_get(action, "value");
    let declared_code = js_value_code(declared_value);
    let r51 = [
      [
        "",
        declared_code,
        " is already a solved value, so no solving is needed",
      ],
      ["So choose: Declare a variable"],
    ];
    let concated5 = list_concat(intro, r51);
    return concated5;
  }
  if (equal(kind, "declare")) {
    let name2 = property_get(action, "name");
    ("the human's words 2026-10-14, with let and = written as code. They replace the whole first sentence group, which also said the expression on the right is solved if needed. Not picked: keeping that clause, since the guide asking to evaluate says so at the step it happens");
    let r3 = [
      ["This is a ", "let", " declaration and assign (", "=", ") statement"],
      [
        "The declaration means the code is telling JS there is a variable named ",
        name2,
      ],
      [
        "The assign means the variable named ",
        name2,
        " will be given a value of whatever is to the right of the ",
        "=",
      ],
      ["First, choose: Declare a variable"],
    ];
    return r3;
  }
  if (equal(kind, "assign")) {
    if (solved_before) {
      let r4 = [
        ["The expression is solved to a single value"],
        ["So choose: Assign a value"],
      ];
      return r4;
    }
    let value = property_get(action, "value");
    if (
      property_exists(action, "index") ||
      property_exists(action, "property")
    ) {
      value = property_get(action, "item");
    }
    let code = js_value_code(value);
    let r5 = [
      ["", code, " is already a solved value, so no solving is needed"],
      ["So choose: Assign a value"],
    ];
    let concated = list_concat(intro, r5);
    return concated;
  }
  let logs = ["This logs a value to the console"];
  if (equal(kind, "log")) {
    if (solved_before) {
      let r6 = [
        ["The value is solved"],
        ["So choose: Log a value to the console"],
      ];
      return r6;
    }
    let value2 = property_get(action, "value");
    let code2 = js_value_code(value2);
    let r7 = [
      logs,
      ["", code2, " is already a solved value, so no solving is needed"],
      ["So choose: Log a value to the console"],
    ];
    return r7;
  }
  ("2026-11-13, at the human's asking, for Adding to an array: a push line says what it does, which array it adds to and where, the first time it is asked about, in the words of the lesson teaching it");
  ("2026-11-13: only a push line's last action has a name to add to; a log line such as console.log(a[a.length - 1]) ends in a log, which has none");
  let push_name = list_includes(kinds, "push")
    ? list_last_property(actions, "name")
    : null;
  ("2026-11-14, at the human's asking, for Adding to the front and Taking off the front: an unshift and a shift say the front where a push and a pop say the end, each in the words of the lesson teaching it");
  let push_method = list_includes(kinds, "push")
    ? list_last_property(actions, "method")
    : "push";
  let push_end = equal(push_method, "unshift") ? "front" : "end";
  let pushes_to = [
    "This adds an item to the " + push_end + " of the array named ",
    push_name,
  ];
  ("2026-11-22, for the splice lessons: a splice putting an item in says the index it goes in at, and when it takes the one there out, says so");
  if (equal(push_method, "splice")) {
    let spliced = list_last(actions);
    let value4 = property_get(spliced, "index");
    let at_code = js_value_code(value4);
    let in_place = property_get_or(spliced, "replaces", false)
      ? ", in place of the item there"
      : "";
    pushes_to = [
      "This puts an item in at index " + at_code + " of the array named ",
      push_name,
      in_place,
    ];
  }
  ("2026-11-13, at the human's asking: a function called is solved as an expression is, so it is chosen as Solve an expression. Not picked: a choice of its own, Call a function, built first, which made the list of choices grow and set calls apart from Math.floor( ), already solved as an expression");
  let push_choose = [
    "A function called is solved as an expression is, so choose: Solve an expression",
  ];
  if (equal(kind, "pop")) {
    ("2026-11-13, at the human's asking, for Taking an item off: a pop says what it does, in the words of the lesson teaching it. Standing inside a line, as console.log(a.pop()) does, it also says it runs first, since what it gives back is what the line uses");
    let pop_name = property_get(action, "name");
    let pop_method = property_get(action, "method");
    let pop_code = pop_name + "." + pop_method + "()";
    let shift_is = equal(pop_method, "shift");
    let pop_which = shift_is ? "first" : "last";
    let pop_end = shift_is ? "front" : "end";
    let takes = [
      "This takes the " +
        pop_which +
        " item off the " +
        pop_end +
        " of the array named ",
      pop_name,
    ];
    ("2026-11-22, for the splice lessons: a splice taking an item out says the index it takes it from");
    if (equal(pop_method, "splice")) {
      let value5 = property_get(action, "index");
      takes = [
        "This takes out the item at index " +
          js_value_code(value5) +
          " of the array named ",
        pop_name,
      ];
    }
    if (property_get_or(action, "into", false)) {
      let pop_lead = list_includes(kinds, "log") ? [logs] : [];
      let r29 = [
        ...pop_lead,
        [
          "The value is ",
          pop_code,
          ", which takes the " + pop_which + " item off ",
          pop_name,
          " and gives it back, so it runs first",
        ],
        push_choose,
      ];
      return r29;
    }
    let r30 = [takes, push_choose];
    return r30;
  }
  if (equal(kind, "call_over")) {
    ("2026-12-11, at the human's asking, for bubble sort calling largest_to_end: a function taught before and not shown runs whole in one step, so the guide says what the call is and that its body is not followed here");
    let over_text = property_get(action, "text");
    let over_name = property_get(action, "name");
    if (equal(over_name, "forEach")) {
      ("2026-12-12, for a.forEach(log): forEach is JavaScript's own, not taught before, so the guide says what it does instead");
      let r_each = [
        ["", over_text, " calls JavaScript's own forEach"],
        [
          "It calls the function handed to it once for each item, all in one step",
        ],
        ["So choose: Call a function"],
      ];
      return r_each;
    }
    if (equal(over_name, "sort")) {
      ("2026-12-12, for a.sort(); and a.sort(compare);: sort is JavaScript's own, not taught before, so the guide says what it does instead");
      let r_sort = [
        ["", over_text, " calls JavaScript's own sort"],
        ["It puts the items of the array in order, all in one step"],
        ["So choose: Call a function"],
      ];
      return r_sort;
    }
    let r_over = [
      ["", over_text, " calls the function named ", over_name],
      ["That function was taught before, so it runs whole, in one step"],
      ["So choose: Call a function"],
    ];
    return r_over;
  }
  if (equal(kind, "reverse")) {
    ("2026-11-22, at the human's asking, for the reverse lesson: a reverse says what it does, as a pop does");
    let reverse_name = property_get(action, "name");
    let turns = [
      "This turns the array named ",
      reverse_name,
      " around: its last item comes first",
    ];
    let r35 = [turns, push_choose];
    return r35;
  }
  if (app_learn_js_program_step_string_call_is(kind)) {
    ("2026-11-23, at the human's asking, for the toUpperCase lessons: a string function always stands inside a line and gives back a new string, so it runs first, as a pop inside a line does");
    let cased_name = property_get(action, "name");
    let cased_code = cased_name + "." + kind + "()";
    let r36 = [
      [
        "The value is ",
        cased_code,
        ", which gives back a new string made from ",
        cased_name,
        ", so it runs first",
      ],
      push_choose,
    ];
    return r36;
  }
  if (equal(kind, "push")) {
    if (solved_before) {
      let r24 = [
        ["The item is solved, so the " + push_method + " itself is next"],
        push_choose,
      ];
      return r24;
    }
    let value3 = property_get(action, "value");
    let code3 = js_value_code(value3);
    let r25 = [
      pushes_to,
      [
        "",
        code3,
        " is already a solved value, so the " + push_method + " itself is next",
      ],
      push_choose,
    ];
    return r25;
  }
  ("2026-10-15: what kind of line a log or an if is, is said only the first time the line is asked about; a line solving a name and then an operator would otherwise say it again before each");
  let first = equal(k, start);
  let lead_log = first ? [logs] : [];
  let lead_if = first ? [if_is, if_solves] : [];
  let lead_push = first ? [pushes_to] : [];
  let push_is = list_includes(kinds, "push");
  let return_is = list_includes(kinds, "return");
  let return_lead = [
    ["This is a ", "return", " statement"],
    ["It gives the value after ", "return", " back to the call"],
  ];
  let lead_return = first ? return_lead : [];
  ("2026-12-03: a line whose calls are pressed as it is solved is said as any other line with an expression to solve is, its calls among what is solved");
  function calls_solved_is(item) {
    let r50 = property_get_or(item, "calls", false);
    return r50;
  }
  let calls_solved = list_any(actions, calls_solved_is);
  let calls_is = list_includes(kinds, "call_function") && not(calls_solved);
  let call_lead = [];
  if (calls_is && first) {
    let value6 = list_last_property(actions, "text");
    call_lead = [["This line calls a function: ", value6]];
  }
  let name = property_get(action, "name");
  let expression = property_get(action, "expression");
  let b = null_is(expression);
  if (not(b)) {
    ("2026-10-15: an operator between two values, such as 9 + 7, is not a name, so it is called by what it is, in the words each kind of line uses for a name");
    let operated = ", which has an operator, so it needs solving";
    ("2026-10-15, at the human's asking: an expression holding more than one operator, as a + b + c does, is named whole, as it reads now, and the operator to solve next is named after it, since one is solved at a time; an expression with one operator is the operator itself, and is said as before");
    let whole = property_get(action, "whole");
    function said_of(ending) {
      "2026-10-17: an expression solved whole, its operators pressed in the order they go, is said to have more than one operator and to be solved one at a time, since the learner is about to choose which goes first";
      if (calls_solved) {
        let r51 = [
          whole,
          ", which has a function call in it, so it is solved one step at a time",
        ];
        return r51;
      }
      if (property_exists(action, "tree")) {
        ("2026-12-02, at the human's asking: n * 2 is solved whole too, since n is solved before the *, but it holds one operator, so it is not said to have more than one");
        let tree = property_get(action, "tree");
        let operators_count = app_learn_js_expression_operators_count(tree);
        if (equal(operators_count, 1)) {
          let r47 = [whole, ", so it is solved one step at a time"];
          return r47;
        }
        let r21 = [
          whole,
          ", which has more than one operator, so it is solved one operator at a time",
        ];
        return r21;
      }
      if (equal(whole, name)) {
        let r19 = [whole, operated + ending];
        return r19;
      }
      let r20 = [
        whole,
        operated + ", one operator at a time, starting with ",
        name,
      ];
      return r20;
    }
    if (return_is) {
      let r45 = list_concat(lead_return, [
        ["The value is ", ...said_of(" first")],
        solve,
      ]);
      return r45;
    }
    if (calls_is) {
      let r46 = list_concat(call_lead, [
        ["The input is ", ...said_of(" first")],
        solve,
      ]);
      return r46;
    }
    if (right_valued) {
      let r12 = [["The expression on the right is ", ...said_of("")], solve];
      let concated2 = list_concat(intro, r12);
      return concated2;
    }
    if (list_includes(kinds, "log")) {
      let r11 = list_concat(lead_log, [
        ["The value is ", ...said_of(" first")],
        solve,
      ]);
      return r11;
    }
    if (push_is) {
      let r26 = list_concat(lead_push, [
        ["The item is ", ...said_of(" first")],
        solve,
      ]);
      return r26;
    }
    if (calls_solved) {
      ("the trace solves calls on a line alone, never in a condition");
      let r52 = [["The expression is ", ...said_of("")], solve];
      return r52;
    }
    let r13 = list_concat(lead_if, [
      ["The condition is ", ...said_of("")],
      solve,
    ]);
    return r13;
  }
  let within = property_get(action, "within");
  let b2 = null_is(within);
  if (not(b2)) {
    ("2026-10-15, at the human's asking: a name standing in an operator's expression, as a in a + 1, is said to be in it, and to need solving before the operator can be");
    let inside = [
      ", which has the name ",
      name,
      " in it, so ",
      name,
      " needs solving first",
    ];
    if (return_is) {
      let r47 = list_concat(lead_return, [
        ["The value is ", within, ...inside],
        solve,
      ]);
      return r47;
    }
    if (calls_is) {
      let r48 = list_concat(call_lead, [
        ["The input is ", within, ...inside],
        solve,
      ]);
      return r48;
    }
    if (right_valued) {
      let r14 = [["The expression on the right is ", within, ...inside], solve];
      let concated4 = list_concat(intro, r14);
      return concated4;
    }
    if (list_includes(kinds, "log")) {
      let r15 = list_concat(lead_log, [
        ["The value is ", within, ...inside],
        solve,
      ]);
      return r15;
    }
    if (push_is) {
      let r27 = list_concat(lead_push, [
        ["The item is ", within, ...inside],
        solve,
      ]);
      return r27;
    }
    let r16 = list_concat(lead_if, [
      ["The condition is ", within, ...inside],
      solve,
    ]);
    return r16;
  }
  ('2026-12-09, found stepping through counts[w]++; in the lesson counting from an empty object: the name inside the [ ] is solved first, and the guide called it "the expression on the right" and opened with "This is an assign (=) statement", on a line with no =. The step solving it is marked key_of by ',
    fn_name("app_learn_js_program_trace_property_written_solved"),
    ", and it is said as what it is. A line written with ++ or += is not opened as an assign, since its = only comes in when it is written the long way. Not picked: dropping the opening on counts[w] = 0; too, where the = is there to read.");
  if (property_exists(action, "key_of")) {
    let intro_key = intro;
    if (list_includes(kinds, "expand")) {
      intro_key = [];
    }
    let object_named = property_get(action, "key_of");
    let picked = ", so it needs solving first to know which property";
    if (property_get_or(action, "key_picks_item", false)) {
      picked = ", so it needs solving first to know which item";
    }
    let r50 = [
      [
        "Inside the ",
        "[ ]",
        " after ",
        object_named,
        " is the name ",
        name,
        picked,
      ],
      solve,
    ];
    let concated_key = list_concat(intro_key, r50);
    return concated_key;
  }
  if (return_is) {
    let r49 = list_concat(lead_return, [
      ["The value is the name ", name, ", so it needs solving first"],
      solve,
    ]);
    return r49;
  }
  if (calls_is) {
    ("2026-11-27, at the human's asking, for a variable as the input: a name written as the input in a call is solved before the function is called, so the function gets its value");
    let call_text = list_last_property(actions, "text");
    let r43 = [
      ["This line calls a function: ", call_text],
      ["The input is the name ", name, ", so it needs solving first"],
      solve,
    ];
    return r43;
  }
  if (right_valued) {
    let r8 = [
      [
        "The expression on the right is the name ",
        name,
        ", so it needs solving",
      ],
      solve,
    ];
    let concated3 = list_concat(intro, r8);
    return concated3;
  }
  if (list_includes(kinds, "log")) {
    let r9 = list_concat(lead_log, [
      ["The value is the name ", name, ", so it needs solving first"],
      solve,
    ]);
    return r9;
  }
  if (push_is) {
    let r28 = list_concat(lead_push, [
      ["The item is the name ", name, ", so it needs solving first"],
      solve,
    ]);
    return r28;
  }
  let r10 = list_concat(lead_if, [
    ["The condition is the name ", name, ", so it needs solving"],
    solve,
  ]);
  return r10;
}
