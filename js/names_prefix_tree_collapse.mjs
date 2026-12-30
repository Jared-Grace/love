import { not } from "./not.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
import { null_is } from "./null_is.mjs";
import { list_size_1 } from "./list_size_1.mjs";
import { list_first } from "./list_first.mjs";
import { list_join } from "./list_join.mjs";
export function names_prefix_tree_collapse(node) {
  "The same tree with every place that offers no choice folded into the one place inside it, so npc holding only path holding only clear becomes a single npc_path_clear.";
  "A place where a name ENDS is never folded away, even with one thing inside it, because then there are two things to pick from: that name and the longer one.";
  let children = property_get(node, "children");
  let folded = {};
  for (let word of object_property_names(children)) {
    let label = word;
    let child = property_get(children, word);
    while (true) {
      let inside = property_get(child, "children");
      let words = object_property_names(inside);
      let value = property_get(child, "hash");
      let passed_through = null_is(value) && list_size_1(words);
      if (not(passed_through)) {
        break;
      }
      let only = list_first(words);
      label = list_join([label, only], "_");
      child = property_get(inside, only);
    }
    let value2 = names_prefix_tree_collapse(child);
    property_set(folded, label, value2);
  }
  let collapsed = {
    hash: property_get(node, "hash"),
    children: folded,
  };
  return collapsed;
}
