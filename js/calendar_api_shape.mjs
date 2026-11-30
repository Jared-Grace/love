import { object_property_names } from "./object_property_names.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_api_shape(said) {
  arguments_assert(arguments, 1);
  ('The shape of one answer from the calendar server: every path into it, each with the kinds of value found there - "string", "number", "boolean", "null", "object", "array" (human, 2026-11-30, chose to test "the old page against the new server", so that a deploy cannot break people who still have an older page open). A list is walked through every one of its items under the same path ending in [], so a field that only some items carry is still seen. The words themselves are not kept, only their kinds, because two runs never answer with the same codes, keys or dates, and a page breaks on a field gone missing or changing kind, not on a new value.');
  let shape = {};
  function kind_of(value) {
    if (equal(value, null)) {
      let r2 = "null";
      return r2;
    }
    if (Array.isArray(value)) {
      let r3 = "array";
      return r3;
    }
    let r = typeof value;
    return r;
  }
  function walk(value, path) {
    let kind = kind_of(value);
    let kinds = shape[path] ?? [];
    let b = kinds.includes(kind);
    if (not(b)) {
      kinds.push(kind);
      kinds.sort();
    }
    shape[path] = kinds;
    if (equal(kind, "array")) {
      for (let item of value) {
        walk(item, path + "[]");
      }
    }
    if (equal(kind, "object")) {
      for (let key of object_property_names(value)) {
        walk(value[key], path + "." + key);
      }
    }
  }
  walk(said, "");
  return shape;
}
