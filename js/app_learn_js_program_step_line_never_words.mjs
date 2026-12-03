import { greater_than } from "./greater_than.mjs";
import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { not } from "./not.mjs";
import { app_learn_js_program_line_enclosing } from "./app_learn_js_program_line_enclosing.mjs";
import { equal } from "./equal.mjs";
import { app_learn_js_program_step_loop_keyword } from "./app_learn_js_program_step_loop_keyword.mjs";
import { app_learn_js_braces_dots } from "./app_learn_js_braces_dots.mjs";
export function app_learn_js_program_step_line_never_words(
  lines,
  trace,
  pressed,
) {
  arguments_assert(arguments, 3);
  ("Why a pressed line is not the next to run, when it never runs at all: the nearest { } around it whose head runs is never entered - an if false each time it runs, or an else whose ifs before it are never all false. null when the line runs, or when something else keeps it from running. lines is the program's lines, trace the lines it runs in order, and pressed the line pressed");
  ("2026-10-23, the human chose these words, and asked what happens when the if's name is changed before it runs: so whether an if is true is read from what ran, never from the condition. An if that runs while the first line inside its { } never runs was false each time it ran, whatever its name held before. Said whether or not the if has run yet, since the line never runs either way. Not picked: saying only once the if has run, which leaves the press before it with no words");
  ("A { } whose head never runs is not the cause, so the next one out is asked; a { } entered while the line still never runs was left some other way, so nothing is said");
  ("A line starting with } closes a { } rather than sitting inside it, so the if it closes is not one it is inside");
  function lambda(entry) {
    let r4 = entry.line;
    return r4;
  }
  let runs = trace.map(lambda);
  let pressed_text = list_get(lines, pressed).trim();
  ("2026-11-01: a } else if (...) { line that never runs is an else too - it runs only when every if before it is false - so it is asked about like a } else { line: itself when it is the line pressed, and as the { } around a line inside it. Not picked: new words for it, since } else if is else { if ... } written short, and these words were chosen by the human");
  let else_if_head = pressed_text.startsWith("} else if (");
  if (
    runs.includes(pressed) ||
    (pressed_text.startsWith("}") && not(else_if_head))
  ) {
    return null;
  }
  let candidates = else_if_head
    ? [pressed]
    : app_learn_js_program_line_enclosing(lines, pressed);
  ("2026-12-02, for the return lessons: a line standing after a return in the same { } never runs, since the return ends the function; said only when that return runs, since otherwise something else is the cause. The words are a first draft by Claude");
  if (not(else_if_head) && greater_than(candidates.length, 0)) {
    let head = candidates[0];
    for (let above = head + 1; less_than(above, pressed); above++) {
      let above_text = list_get(lines, above).trim();
      let above_head = app_learn_js_program_line_enclosing(lines, above)[0];
      if (
        /^return\b/.test(above_text) &&
        equal(above_head, head) &&
        runs.includes(above)
      ) {
        let r_return = {
          reason: "never_runs_return",
          words: [
            "That line never runs, because the ",
            "return",
            " before it ends the function",
          ],
        };
        return r_return;
      }
    }
  }
  for (let j of candidates) {
    let text = list_get(lines, j).trim();
    let entered = runs.includes(j + 1);
    let else_never = text.startsWith("} else if (") && not(runs.includes(j));
    if (text.startsWith("} else {") || else_never) {
      ("the ifs of the chain this else ends, found by walking back along each } to the line whose { it closes");
      let heads_count = 0;
      let k = j;
      while (list_get(lines, k).trim().startsWith("}")) {
        k = app_learn_js_program_line_enclosing(lines, k)[0];
        heads_count = heads_count + 1;
      }
      let b = runs.includes(k);
      if (not(b)) {
        continue;
      }
      if (entered && not(else_never)) {
        return null;
      }
      if (equal(heads_count, 1)) {
        let r = {
          reason: "never_runs_else",
          words: [
            "That line never runs, because it is inside an ",
            "else",
            ", and its ",
            "if",
            " is true when it runs",
          ],
        };
        return r;
      }
      let r2 = {
        reason: "never_runs_else_chain",
        words: [
          "That line never runs, because it is inside an ",
          "else",
          ", and each time one of the ",
          "if",
          " lines before it is true",
        ],
      };
      return r2;
    }
    if (text.startsWith("while") || text.startsWith("for")) {
      ("2026-11-05: a loop whose condition is false every time it is checked keeps the lines inside it from ever running, the same as an if that is false, and the presses gate found these with no words on three for lessons. The same words as the if, naming the loop. A loop that was never reached is not the cause, so the next { } out is asked, as for an if. Not picked: keeping those lessons from drawing such loops, which leaves the rule silent for the next lesson that draws one");
      let b4 = runs.includes(j);
      if (not(b4)) {
        continue;
      }
      if (entered) {
        return null;
      }
      let keyword = app_learn_js_program_step_loop_keyword(lines, j);
      let r_loop = {
        reason: "never_runs_loop",
        words: [
          "That line never runs, because the ",
          keyword,
          "'s condition is false when it runs",
        ],
      };
      return r_loop;
    }
    if (text.startsWith("function ")) {
      ("2026-11-30, the human chose these words: a line inside a function's { } that is never entered, because nothing calls the function - or the only call sits inside an if that is false. Not picked: saying which call was skipped, since in a program with no call there is none to name");
      if (entered) {
        return null;
      }
      let name_end = text.indexOf("(");
      let function_name = text.slice(9, name_end).trim();
      let r5 = app_learn_js_braces_dots();
      let r_function = {
        reason: "never_runs_function",
        words: [
          "The lines inside a function's ",
          r5,
          " run only when the function is called, and ",
          function_name,
          " is never called here",
        ],
      };
      return r_function;
    }
    let b2 = text.includes("if (");
    if (not(b2)) {
      return null;
    }
    let b3 = runs.includes(j);
    if (not(b3)) {
      continue;
    }
    if (entered) {
      return null;
    }
    let r3 = {
      reason: "never_runs",
      words: [
        "That line never runs, because the ",
        "if",
        " it is inside is false when it runs",
      ],
    };
    return r3;
  }
  return null;
}
