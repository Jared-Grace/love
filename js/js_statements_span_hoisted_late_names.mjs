import { fn_name } from "./fn_name.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_statements_function_declared_names_direct } from "./js_statements_function_declared_names_direct.mjs";
import { list_difference } from "./list_difference.mjs";
import { js_statements_declared_names_direct } from "./js_statements_declared_names_direct.mjs";
import { list_intersection } from "./list_intersection.mjs";
import { js_statements_referenced_names } from "./js_statements_referenced_names.mjs";
import { list_includes } from "./list_includes.mjs";
export function js_statements_span_hoisted_late_names(span, tail) {
  arguments_assert(arguments, 2);
  ("The names a run of lines would reach early through a function declared below it. Such a function may be called from above, so the run is let through on its name - but whatever the function itself reads, and whatever the functions it calls in turn read, is read when the run calls it. After a cut every name the run binds comes back as a let after the call, and every name the lines below bind is still below, so a read of either from inside the call is a read before initialization.");
  ("Measured 2026-12-09: a cut of ",
    fn_name("week_calendar"),
    " handed paint_record to the new ",
    fn_name("week_calendar_slot"),
    ', which painted at once; paint_record read anchor and ranges, which the cut had moved into a let after the call, and the Free hours screen threw "before initialization" in every browser (human: "Sorry - didn\'t finish loading when opening free hours").');
  let hoisted = js_statements_function_declared_names_direct(tail);
  let list = js_statements_declared_names_direct(tail);
  let bound_tail = list_difference(list, hoisted);
  let bound_span = js_statements_declared_names_direct(span);
  let bound_later = bound_tail.concat(bound_span);
  let right = js_statements_referenced_names(span);
  let reached = list_intersection(hoisted, right);
  let read = [];
  let index = 0;
  while (less_than(index, reached.length)) {
    let name = reached[index];
    function named(statement) {
      let r =
        equal(statement.type, "FunctionDeclaration") &&
        statement.id &&
        equal(statement.id.name, name);
      return r;
    }
    let declaration = tail.find(named);
    let names = js_statements_referenced_names(declaration.body.body);
    for (let n of names) {
      read.push(n);
      if (list_includes(hoisted, n) && not(list_includes(reached, n))) {
        reached.push(n);
      }
    }
    index = index + 1;
  }
  let late = list_intersection(bound_later, read);
  return late;
}
