import { fn_name } from "./fn_name.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_api_shapes_missing(before, after) {
  arguments_assert(arguments, 2);
  ("What an older page could read from the calendar server before that it can no longer read now: each walk step's answer shapes from before (",
    fn_name("calendar_api_shape"),
    ') held against the same step now (human, 2026-11-30, chose to test "the old page against the new server"). Named as "step path" with what changed. A step or path gone is named. So is a kind of value that was there before and is not now - except that null may come and go, because a field empty on one run and filled on the next is the server working, and a list path that only ever held items on one run cannot be judged on a run where the list was empty. Anything new is fine, since an older page never asks for what it never knew about.');
  let missing = [];
  for (let step of object_property_names(before)) {
    let now = after[step];
    if (equal(now, undefined)) {
      missing.push(step + " (step gone)");
      continue;
    }
    for (let path of object_property_names(before[step])) {
      let kinds_now = now[path];
      if (equal(kinds_now, undefined)) {
        let v = path.lastIndexOf("[]");
        let parent_list = path.slice(0, v);
        let list_was_empty =
          path.includes("[]") &&
          not_equal(now[parent_list], undefined) &&
          equal(now[parent_list + "[]"], undefined);
        function null_parent(p) {
          let r =
            path.startsWith(p + ".") &&
            now[p].includes("null") &&
            not(now[p].includes("object"));
          return r;
        }
        let parent_was_null = object_property_names(now).some(null_parent);
        if (not(list_was_empty) && not(parent_was_null)) {
          missing.push(step + " " + path + " (gone)");
        }
        continue;
      }
      for (let kind of before[step][path]) {
        if (equal(kind, "null")) {
          continue;
        }
        let only_null_now =
          equal(kinds_now.length, 1) && equal(kinds_now[0], "null");
        let b = kinds_now.includes(kind);
        if (not(b) && not(only_null_now)) {
          missing.push(
            step +
              " " +
              path +
              " (was " +
              kind +
              ", now " +
              kinds_now.join("|") +
              ")",
          );
        }
      }
    }
  }
  return missing;
}
