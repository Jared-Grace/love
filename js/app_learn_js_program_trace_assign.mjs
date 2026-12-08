import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_program_trace_property_key_or_null } from "./app_learn_js_program_trace_property_key_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { equal } from "./equal.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
import { object_copy } from "./object_copy.mjs";
import { property_set } from "./property_set.mjs";
import { list_add } from "./list_add.mjs";
import { text_slice } from "./text_slice.mjs";
import { subtract } from "./subtract.mjs";
import { text_size } from "./text_size.mjs";
import { app_learn_js_program_trace_long_way } from "./app_learn_js_program_trace_long_way.mjs";
import { list_includes } from "./list_includes.mjs";
import { property_exists_assert } from "./property_exists_assert.mjs";
import { property_name_internal_not_assert } from "./property_name_internal_not_assert.mjs";
import { not_equal } from "./not_equal.mjs";
import { error } from "./error.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_trace_assign(
  expression,
  actions,
  code,
  values,
) {
  arguments_assert(arguments, 4);
  ("2026-10-15, at the human's asking: a name given a new value, as a = 5; does, solves what is right of the = if needed and assigns it, as a let line does without declaring, so the lessons that change what a name holds can be run a line at a time.");
  let operator2 = property_get(expression, "operator");
  let target = property_get(expression, "left");
  let target_type = property_get(target, "type");
  ("2026-11-14, at the human's asking, for Setting an item: a[1] = x; is an assign of one item, the index written out as a number, as every lesson setting an item writes it. value is the whole array after, so the name still holds its value as for any assign; item and index say which item changed, so the note changes only that item. The array is copied rather than changed, so a value handed out earlier still says what it said then. Not picked: an index needing solving, which no lesson writes yet");
  let property_key = app_learn_js_program_trace_property_key_or_null(
    target,
    values,
  );
  if (null_not_is(property_key) && equal(operator2, "=")) {
    ('2026-12-08, at the human\'s asking, for the object lessons stepped through: p.name = "Paul"; and p["name"] = "Peter"; give one property of an object a new value, and counts.peace = 8; gives it a property it did not have, as the lessons on setting and adding a property teach. value is the whole object after, so the name still holds its value as for any assign; property says which property changed. The object is copied rather than changed, so a value handed out earlier still says what it said then, as an array is');
    let object_name = property_path_get_2(target, "object", "name");
    let right3 = property_get(expression, "right");
    let property_value = app_learn_js_program_trace_value(
      right3,
      actions,
      code,
      values,
    );
    let object_before = property_get(values, object_name);
    let object_after = object_copy(object_before);
    property_set(object_after, property_key, property_value);
    list_add(actions, {
      kind: "assign",
      name: object_name,
      value: object_after,
      item: property_value,
      property: property_key,
      from: property_get(right3, "start"),
      to: property_get(right3, "end"),
      long: null,
    });
    property_set(values, object_name, object_after);
    return;
  }
  if (null_not_is(property_key)) {
    ("counts.joy += 2; is counts.joy = counts.joy + 2;, written out the long way as a += b; is, with the property as written in place of the name");
    let target_from = property_get(target, "start");
    let target_to = property_get(target, "end");
    let target_text = text_slice(code, target_from, target_to);
    let left4 = text_size(operator2);
    let to2 = subtract(left4, 1);
    let symbol2 = text_slice(operator2, 0, to2);
    let right4 = property_get(expression, "right");
    let from2 = property_get(right4, "start");
    let to3 = property_get(right4, "end");
    let right4_text = text_slice(code, from2, to3);
    let long2 = app_learn_js_program_trace_long_way(
      expression,
      target_text,
      symbol2,
      right4_text,
      actions,
      code,
    );
    let expression2 = property_get(long2, "expression");
    let code2 = property_get(long2, "code");
    app_learn_js_program_trace_assign(expression2, actions, code2, values);
    return;
  }
  let item_set =
    equal(target_type, "MemberExpression") &&
    property_get(target, "computed") &&
    equal(property_get(property_get(target, "object"), "type"), "Identifier") &&
    list_includes(
      ["Literal", "Identifier", "BinaryExpression"],
      property_get(property_get(target, "property"), "type"),
    ) &&
    equal(operator2, "=");
  if (item_set) {
    let array_name = property_path_get_2(target, "object", "name");
    property_exists_assert(values, array_name);
    let object = property_get(target, "property");
    let index = app_learn_js_program_trace_value(object, [], code, values);
    let left3 = property_get(object, "type");
    if (equal(left3, "Literal")) {
      index = property_get(object, "value");
    }
    ("2026-11-15, for Setting at a name and Changing every item: the index may be a name, a[i] = x;, and is then the value the name holds. It is read without a step of its own, as the value of i already shows on its // line. Not picked: a step solving i first, which writes a second value into the line and is not needed to see which item changed");
    let left2 = property_get(object, "type");
    if (equal(left2, "Identifier")) {
      let index_name = property_get(object, "name");
      property_exists_assert(values, index_name);
      index = property_get(values, index_name);
    }
    let right2 = property_get(expression, "right");
    let item = app_learn_js_program_trace_value(right2, actions, code, values);
    let before = property_get(values, array_name);
    let after = before.slice();
    let index_checked = index;
    property_name_internal_not_assert(index_checked);
    after[index_checked] = item;
    list_add(actions, {
      kind: "assign",
      name: array_name,
      value: after,
      item,
      index,
      from: property_get(right2, "start"),
      to: property_get(right2, "end"),
      long: null,
    });
    property_set(values, array_name, after);
    return;
  }
  if (not_equal(target_type, "Identifier")) {
    error({
      message: "only a name can be assigned here",
      code,
      operator: operator2,
      target_type,
    });
  }
  let name3 = property_get(target, "name");
  property_exists_assert(values, name3);
  let right = property_get(expression, "right");
  if (not_equal(operator2, "=")) {
    ("2026-10-15, at the human's asking: a += b; and the other operators that assign are the shorter way to write a = a + b;, as the lessons on them teach, so they are run as the long line is: the name's value is asked for first, as the computer reads it first, then the right side, then the operator, whose value is written into the line with an = in place of the += and what follows, so a += 8 reads a = 9. The name's value is asked for without being written into the line, since 1 += 8 would read as giving a value to 1. Not picked: writing the line out the long way first, a change that solves nothing");
    let left = text_size(operator2);
    let to4 = subtract(left, 1);
    ("the right side is a name or a value written out, as in every lesson on these operators; an operator there would need ( ) around it in the long way, a *= b + 1 being a = a * (b + 1), so it is refused rather than written out wrong");
    let right_type = property_get(right, "type");
    let symbol = text_slice(operator2, 0, to4);
    ("2026-10-28: a * / or % right of a += or -= needs no ( ), since it is solved before the + or - anyway: total += n * n is total = total + n * n. Let in for A running total of squares, stepped through a line at a time.");
    let tighter =
      equal(right_type, "BinaryExpression") &&
      list_includes(["+", "-"], symbol) &&
      list_includes(["*", "/", "%"], property_get(right, "operator"));
    ("2026-11-13: an item read out of an array, a[i], needs no ( ) either, since it is read before any operator is solved: total += a[i] is total = total + a[i]. Let in for Add them up, stepped through a line at a time.");
    if (
      not_equal(right_type, "Identifier") &&
      not_equal(right_type, "MemberExpression") &&
      not_equal(right_type, "Literal") &&
      not(tighter)
    ) {
      error({
        message:
          "only a name or a value written out can be right of an operator that assigns here",
        code,
        right_type,
      });
    }
    let right_from = property_get(right, "start");
    let right_to = property_get(right, "end");
    let right_text = text_slice(code, right_from, right_to);
    ("2026-10-21, at the human's asking: the line is written the long way first, and the long line is then run as one written that way is - the name's value asked for in its place in the line, then the right side, then the operator. What is said above of the value asked for without a place in the line, and of not writing the line out first, was so until then");
    let long = app_learn_js_program_trace_long_way(
      expression,
      name3,
      symbol,
      right_text,
      actions,
      code,
    );
    let expression_long = property_get(long, "expression");
    let code_long = property_get(long, "code");
    app_learn_js_program_trace_assign(
      expression_long,
      actions,
      code_long,
      values,
    );
    return;
  }
  let value9 = app_learn_js_program_trace_value(right, actions, code, values);
  list_add(actions, {
    kind: "assign",
    name: name3,
    value: value9,
    from: property_get(right, "start"),
    to: property_get(right, "end"),
    long: null,
  });
  property_set(values, name3, value9);
}
