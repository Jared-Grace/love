import { fn_name } from "./fn_name.mjs";
import { names_prefix_tree } from "./names_prefix_tree.mjs";
import { json_equal_assert } from "./json_equal_assert.mjs";
export function names_prefix_tree_gate_run() {
  ("what ",
    fn_name("names_prefix_tree"),
    " promises, asked of one made-up list of names. run: node scripts/ai.mjs ",
    fn_name("names_prefix_tree_gate_run"));
  ("made up rather than taken from anywhere real, because a real list holds the cases it happens to have today and this has to hold the ones that decide the rule: a folder named by several words, a folder inside a folder, a name that is a screen and a folder at once, and two names that share nothing");
  let names = [
    "npc_path_clear_lane",
    "npc_path_clear_part",
    "day",
    "day_one",
    "talk_new_quick",
    "talk_new_slow",
    "talk_old",
    "gospel_share",
    "study",
  ];
  function leaf(hash) {
    let v = {
      hash,
      children: {},
    };
    return v;
  }
  function folder(hash, children) {
    let v = {
      hash,
      children,
    };
    return v;
  }
  let expected = folder(null, {
    npc_path_clear: folder(null, {
      lane: leaf("npc_path_clear_lane"),
      part: leaf("npc_path_clear_part"),
    }),
    day: folder("day", {
      one: leaf("day_one"),
    }),
    talk: folder(null, {
      new: folder(null, {
        quick: leaf("talk_new_quick"),
        slow: leaf("talk_new_slow"),
      }),
      old: leaf("talk_old"),
    }),
    gospel_share: leaf("gospel_share"),
    study: leaf("study"),
  });
  let tree = names_prefix_tree(names);
  json_equal_assert(tree, expected);
  return tree;
}
