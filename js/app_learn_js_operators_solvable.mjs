import { fn_name } from "./fn_name.mjs";
import { js_operators_binary } from "./js_operators_binary.mjs";
import { js_operator_plus } from "./js_operator_plus.mjs";
import { list_concat_single_right } from "./list_concat_single_right.mjs";
import { js_operator_and } from "./js_operator_and.mjs";
import { js_operator_or } from "./js_operator_or.mjs";
import { app_learn_js_operator_index_symbol } from "./app_learn_js_operator_index_symbol.mjs";
import { list_index_read } from "./list_index_read.mjs";
import { app_learn_js_operator_property_symbol } from "./app_learn_js_operator_property_symbol.mjs";
import { object_property_read } from "./object_property_read.mjs";
import { math_max } from "./math_max.mjs";
import { math_min } from "./math_min.mjs";
import { property_exists } from "./property_exists.mjs";
import { app_learn_js_operator_includes_symbol } from "./app_learn_js_operator_includes_symbol.mjs";
import { list_or_text_includes } from "./list_or_text_includes.mjs";
import { app_learn_js_operator_index_of_symbol } from "./app_learn_js_operator_index_of_symbol.mjs";
import { list_or_text_index_of_or_minus_one } from "./list_or_text_index_of_or_minus_one.mjs";
import { app_learn_js_operator_concat_symbol } from "./app_learn_js_operator_concat_symbol.mjs";
import { list_concat } from "./list_concat.mjs";
import { app_learn_js_operator_slice_symbol } from "./app_learn_js_operator_slice_symbol.mjs";
import { list_or_text_skip } from "./list_or_text_skip.mjs";
import { app_learn_js_operator_join_symbol } from "./app_learn_js_operator_join_symbol.mjs";
import { list_join } from "./list_join.mjs";
import { app_learn_js_operator_last_index_of_symbol } from "./app_learn_js_operator_last_index_of_symbol.mjs";
import { list_index_of_last_try } from "./list_index_of_last_try.mjs";
import { app_learn_js_operator_split_symbol } from "./app_learn_js_operator_split_symbol.mjs";
import { text_split } from "./text_split.mjs";
import { app_learn_js_operator_at_symbol } from "./app_learn_js_operator_at_symbol.mjs";
import { list_or_text_at } from "./list_or_text_at.mjs";
import { app_learn_js_operators_solvable_method_two } from "./app_learn_js_operators_solvable_method_two.mjs";
export function app_learn_js_operators_solvable() {
  "every operator a code lesson may put between two things and then work out, each carrying the function that works it out";
  ("It is ",
    fn_name("js_operators_binary"),
    " with plus and && added back. Plus is left out there on purpose, because between two things of unknown kind it may either add numbers or join words, and nothing beside it says which. A lesson knows what it built, so here the question does not arise.");
  ("&& and || are left out there for a different reason: that list is what the auto pass rewrites into calls, and either one stops working the moment it becomes one - it is written to leave its right side alone when the left has already settled the answer, and a call works both sides out before it is entered. A lesson never rewrites anything, so here it is simply an operator with a function beside it like the rest.");
  let operators = js_operators_binary();
  let plus = js_operator_plus();
  let with_plus = list_concat_single_right(operators, plus);
  let anding = js_operator_and();
  let with_and = list_concat_single_right(with_plus, anding);
  let oring = js_operator_or();
  let with_or = list_concat_single_right(with_and, oring);
  ("2026-11-09: reading an item by its index joins them, for the array lessons; it has an array on its left and the index on its right, and only these lessons ever build one");
  let index_symbol = app_learn_js_operator_index_symbol();
  let indexing = {
    operator: index_symbol,
    fn: list_index_read,
  };
  let with_index_only = list_concat_single_right(with_or, indexing);
  ("2026-12-08, at the human's asking: reading a property by its name joins them, so people[1].first is people[1] and then .first; it has an object on its left and the property's name on its right");
  let property_symbol = app_learn_js_operator_property_symbol();
  let property_reading = {
    operator: property_symbol,
    fn: object_property_read,
  };
  let with_index = list_concat_single_right(with_index_only, property_reading);
  ("2026-11-12, at the human's asking: Math.max and Math.min act on two things and are worked out as the operators between two things are, so the Statements lessons that keep a value inside its edges can be stepped through");
  let larger = {
    operator: "Math.max",
    fn: math_max,
  };
  let smaller = {
    operator: "Math.min",
    fn: math_min,
  };
  ('2026-12-08, at the human\'s asking: Object.hasOwn(counts, "joy") is true when counts has a property named joy, so the lessons on asking whether an object has a property can be stepped through');
  let owning = {
    operator: "Object.hasOwn",
    fn: property_exists,
  };
  ('2026-11-13, at the human\'s asking: s.includes("e") has the string on its left and the piece on its right, so the string lessons can be stepped through');
  let including = {
    operator: app_learn_js_operator_includes_symbol(),
    fn: list_or_text_includes,
  };
  ('2026-11-14, at the human\'s asking: a.includes("joy") on an array is stepped through the same way, so the one operator works out either kind');
  ('2026-11-14, at the human\'s asking: a.indexOf("joy") gives where the item first sits, or -1, so the indexOf lessons can be stepped through');
  let indexing_of = {
    operator: app_learn_js_operator_index_of_symbol(),
    fn: list_or_text_index_of_or_minus_one,
  };
  ("2026-11-22, at the human's asking: a.concat(b) gives a new array, a's items then b's, leaving both as they were, so the Concat lesson can be stepped through");
  let joining = {
    operator: app_learn_js_operator_concat_symbol(),
    fn: list_concat,
  };
  ("2026-11-22, at the human's asking: a.slice(1) gives a new array of a's items from that index on, and a.join(\", \") one string with that between the items, so the Slice and Join lessons can be stepped through");
  let slicing = {
    operator: app_learn_js_operator_slice_symbol(),
    fn: list_or_text_skip,
  };
  let joining_text = {
    operator: app_learn_js_operator_join_symbol(),
    fn: list_join,
  };
  ('2026-11-22, at the human\'s asking: a.lastIndexOf("joy") gives where the item last sits, or -1, and s.split(",") an array of the pieces of s between each comma, so the Last index of and Split lessons can be stepped through');
  let indexing_last = {
    operator: app_learn_js_operator_last_index_of_symbol(),
    fn: list_index_of_last_try,
  };
  let splitting = {
    operator: app_learn_js_operator_split_symbol(),
    fn: text_split,
  };
  ("2026-11-22, at the human's asking: a.at(-1) gives the item at that index, a negative one counting back from the end, so the At lesson can be stepped through");
  let reading_at = {
    operator: app_learn_js_operator_at_symbol(),
    fn: list_or_text_at,
  };
  let all = list_concat(with_index, [
    reading_at,
    indexing_last,
    splitting,
    larger,
    smaller,
    owning,
    including,
    indexing_of,
    joining,
    slicing,
    joining_text,
  ]);
  ("2026-11-22: a.slice(1, 3) and s.startsWith(sep, i) have the thing acted on on the left and their two things, as a pair, on the right; they are kept in a list of their own, so the next action of two things is added there");
  let method_two = app_learn_js_operators_solvable_method_two();
  let with_two = list_concat(all, method_two);
  return with_two;
}
