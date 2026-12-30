import { text_split } from "./text_split.mjs";
import { property_exists } from "./property_exists.mjs";
import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
import { not } from "./not.mjs";
import { names_prefix_tree_node } from "./names_prefix_tree_node.mjs";
import { names_prefix_tree_collapse } from "./names_prefix_tree_collapse.mjs";
export function names_prefix_tree(names) {
  "The folders a list of underscore-separated names already describes: wherever a_b and a_c both exist, a is a folder holding b and c, and the same is asked again of what is inside it, all the way down.";
  "A FOLDER IS NAMED BY EVERYTHING ITS NAMES SHARE and not by their first word alone, so five names that all begin npc_path_clear_ make one folder called npc_path_clear rather than one called npc with the rest repeated on every line inside it.";
  "A name that shares its beginning with nothing stays whole and in no folder: a folder of one says only what the name already said and costs a press to open.";
  "Each place in the tree carries `hash`, the whole name when a name ends exactly there and nothing otherwise, and `children`, the places inside it by the part of the name that is left. A name that others continue - day beside day_hours - is both.";
  "It knows nothing about what the names name. Whoever asked decides what a folder means.";
  let root = names_prefix_tree_node();
  for (let name of names) {
    let node = root;
    for (let word of text_split(name, "_")) {
      let children = property_get(node, "children");
      let b = property_exists(children, word);
      if (not(b)) {
        let value = names_prefix_tree_node();
        property_set(children, word, value);
      }
      node = property_get(children, word);
    }
    property_set(node, "hash", name);
  }
  let tree = names_prefix_tree_collapse(root);
  return tree;
}
