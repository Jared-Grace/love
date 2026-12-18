import { list_filter } from "./list_filter.mjs";
import { property_get } from "./property_get.mjs";
import { not_equal } from "./not_equal.mjs";
export function g_arc_person_dropped(arcs, index) {
  "One chapter's per-person entries with this person's taken out and everybody else's left as they were.";
  function arc_other(other) {
    let left = property_get(other, "index");
    let neq = not_equal(left, index);
    return neq;
  }
  let others = list_filter(arcs, arc_other);
  return others;
}
