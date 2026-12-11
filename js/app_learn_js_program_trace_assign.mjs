import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_program_trace_property_key_or_null } from "./app_learn_js_program_trace_property_key_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { equal } from "./equal.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { app_learn_js_program_trace_assign_key_read } from "./app_learn_js_program_trace_assign_key_read.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
import { object_copy } from "./object_copy.mjs";
import { property_set } from "./property_set.mjs";
import { list_add } from "./list_add.mjs";
import { app_learn_js_program_trace_values_change } from "./app_learn_js_program_trace_values_change.mjs";
import { app_learn_js_program_trace_property_written_solved } from "./app_learn_js_program_trace_property_written_solved.mjs";
import { text_size } from "./text_size.mjs";
import { subtract } from "./subtract.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_program_trace_long_way } from "./app_learn_js_program_trace_long_way.mjs";
import { not } from "./not.mjs";
import { list_is } from "./list_is.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { property_name_internal_not_assert } from "./property_name_internal_not_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_includes } from "./list_includes.mjs";
import { property_exists_assert } from "./property_exists_assert.mjs";
import { list_size } from "./list_size.mjs";
import { not_equal } from "./not_equal.mjs";
import { error } from "./error.mjs";
import { list_last } from "./list_last.mjs";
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
    ("2026-12-08, at the human's asking, for counts[w] = 1; stepped through: key_from and key_to say where the property's name is written, the w in counts[w] or the peace in counts.peace, so a property the object had none by that name for can have its name go up from the line into the note before its value does");
    app_learn_js_program_trace_assign_key_read(target, actions, code, values);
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
      key_from: property_path_get_2(target, "property", "start"),
      key_to: property_path_get_2(target, "property", "end"),
      from: property_get(right3, "start"),
      to: property_get(right3, "end"),
      long: null,
    });
    app_learn_js_program_trace_values_change(values, object_name, object_after);
    return;
  }
  if (null_not_is(property_key)) {
    ("counts.joy += 2; is counts.joy = counts.joy + 2;, written out the long way as a += b; is, with the property as written in place of the name");
    let target_text = app_learn_js_program_trace_property_written_solved(
      target,
      actions,
      code,
      values,
    );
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
  let item_property_set =
    equal(target_type, "MemberExpression") &&
    not(property_get(target, "computed")) &&
    equal(property_path_get_2(target, "object", "type"), "MemberExpression") &&
    property_path_get_2(target, "object", "computed") &&
    equal(
      property_get(property_path_get_2(target, "object", "object"), "type"),
      "Identifier",
    ) &&
    list_is(
      property_get_or(
        values,
        property_get(property_path_get_2(target, "object", "object"), "name"),
        null,
      ),
    ) &&
    equal(operator2, "=");
  if (item_property_set) {
    ("2026-12-08, at the human's asking, so the lesson on giving each item of an array a property can be stepped through: items[i].n = i + 1; gives one property of the object at an index of the array a new value, or adds it. The index is found without a step of its own, as a[i] = x; finds it; value is the whole array after, the item copied rather than changed, as an object is; index and property together say which item and which of its properties changed");
    let item_target = property_get(target, "object");
    let list_name = property_path_get_2(item_target, "object", "name");
    let index_node = property_get(item_target, "property");
    let item_index = app_learn_js_program_trace_value(
      index_node,
      [],
      code,
      values,
    );
    ("2026-12-09, at the human's asking, on items[i].double = items[i].n * 2; in the lesson setting properties in a loop: \"what's solved first? left or right of =? because [...] could have side effects?\". JavaScript reads what is left of the = first, so the i in items[i] is read with a step of its own before the right side, as it already was for a[i] = x; and counts[w] = 8;. The note above, that the index is found without a step, was written before that was so. Not picked: going on finding it silently, which showed the right side solved while the left still read items[i].");
    app_learn_js_program_trace_assign_key_read(
      item_target,
      actions,
      code,
      values,
    );
    ('2026-12-09, at the human\'s asking, of items[0].n = 1; stepped through: "just the 1 moved (to the wrong place) - it should DRY if possible with another animation that moves the prop and value separately", as a["prop"] = 0; does. So the action says where the property\'s name is written, the n in items[0].n, as counts[w] = 1; says where w is.');
    let item_key = property_path_get_2(target, "property", "name");
    let right5 = property_get(expression, "right");
    let item_property_value = app_learn_js_program_trace_value(
      right5,
      actions,
      code,
      values,
    );
    let items_before = property_get(values, list_name);
    let items_after = items_before.slice();
    property_name_internal_not_assert(item_index);
    let from3 = list_get(items_before, item_index);
    let item_after = object_copy(from3);
    property_set(item_after, item_key, item_property_value);
    items_after[item_index] = item_after;
    list_add(actions, {
      kind: "assign",
      name: list_name,
      value: items_after,
      item: item_property_value,
      index: item_index,
      property: item_key,
      key_from: property_path_get_2(target, "property", "start"),
      key_to: property_path_get_2(target, "property", "end"),
      from: property_get(right5, "start"),
      to: property_get(right5, "end"),
      long: null,
    });
    app_learn_js_program_trace_values_change(values, list_name, items_after);
    return;
  }
  let item_set =
    equal(target_type, "MemberExpression") &&
    property_get(target, "computed") &&
    equal(property_get(property_get(target, "object"), "type"), "Identifier") &&
    list_includes(
      ["Literal", "Identifier", "BinaryExpression", "MemberExpression"],
      property_get(property_get(target, "property"), "type"),
    ) &&
    equal(operator2, "=");
  ("2026-12-11, asked through the session writing the function lessons, for push(list, item) written as list[list.length] = item;: the index may be a property read, as list.length is, solved without a step of its own as an index that is a sum is, a[i - 1] = x;. Not picked: a step reading list.length first, as a[i] = x; reads i, which no lesson has asked for and which a sum does not take either");
  if (item_set) {
    let array_name = property_path_get_2(target, "object", "name");
    property_exists_assert(values, array_name);
    let object = property_get(target, "property");
    let index = app_learn_js_program_trace_value(object, [], code, values);
    let left3 = property_get(object, "type");
    if (equal(left3, "Literal")) {
      index = property_get(object, "value");
    }
    ("2026-11-15, for Setting at a name and Changing every item: the index may be a name, a[i] = x;, and is then the value the name holds.");
    ('2026-12-08, at the human\'s asking: the name is read with a step of its own, before the right side, as JavaScript reads it, so a[i] = x; is asked i first and then reads a[2] = x;, and counts[w] = 8; reads counts["love"] = 8;, the form setting with brackets taught. This replaces: read without a step of its own, as the value of i already shows on its // line. Not picked: objects alone, which would step an array and an object differently');
    let left2 = property_get(object, "type");
    if (equal(left2, "Identifier")) {
      let index_name = property_get(object, "name");
      property_exists_assert(values, index_name);
      index = property_get(values, index_name);
      app_learn_js_program_trace_assign_key_read(target, actions, code, values);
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
    app_learn_js_program_trace_values_change(values, array_name, after);
    return;
  }
  let length_set =
    equal(target_type, "MemberExpression") &&
    not(property_get(target, "computed")) &&
    equal(property_path_get_2(target, "property", "name"), "length") &&
    equal(property_path_get_2(target, "object", "type"), "Identifier") &&
    list_is(
      property_get_or(
        values,
        property_path_get_2(target, "object", "name"),
        null,
      ),
    ) &&
    equal(operator2, "=");
  if (length_set) {
    ("2026-12-11, asked through the session writing the function lessons, the human having made setting .length a basic that day, for pop and shift written as list.length = list.length - 1;: the right side is solved with its own steps, then the array is one shorter, its last item gone. The action is an assign, so the line is answered Assign a value, and says length so the step-through draws it as a pop is drawn. Only one shorter is taken, as every lesson writes it; any other length is refused rather than drawn wrong. Not picked: an action of kind pop, which would ask the line to be answered as a pop is, Solve an expression");
    let length_list_name = property_path_get_2(target, "object", "name");
    let right6 = property_get(expression, "right");
    let length_new = app_learn_js_program_trace_value(
      right6,
      actions,
      code,
      values,
    );
    let length_before = property_get(values, length_list_name);
    let left5 = list_size(length_before);
    let length_shorter = subtract(left5, 1);
    if (not_equal(length_new, length_shorter)) {
      error({
        message: "only a length one shorter can be set here",
        code,
        length_new,
      });
    }
    let length_after = length_before.slice(0, length_shorter);
    list_add(actions, {
      kind: "assign",
      name: length_list_name,
      value: length_after,
      item: list_last(length_before),
      length: true,
      from: property_get(right6, "start"),
      to: property_get(right6, "end"),
      long: null,
    });
    app_learn_js_program_trace_values_change(
      values,
      length_list_name,
      length_after,
    );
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
