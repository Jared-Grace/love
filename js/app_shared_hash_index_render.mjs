import { storage_session_get_context } from "./storage_session_get_context.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { app_shared_hash_index_open_key } from "./app_shared_hash_index_open_key.mjs";
import { names_prefix_tree } from "./names_prefix_tree.mjs";
import { app_shared_hash_index_render_node } from "./app_shared_hash_index_render_node.mjs";
export function app_shared_hash_index_render(parent, names, settings) {
  arguments_assert(arguments, 3);
  ("a DIRECTORY of hash routes drawn as a drill-down of blue cards: a category card 'a ›' toggles a nested body of its children, and a leaf card's link goes to that #name. everything an app has to say to get one is here - the names it offers, and which app is remembering the drilled-open path.");
  ("this is the whole of the game's #index screen with the game taken out of it, and taking the game out is what let the sandbox have the same screen. Both pages had grown the same thing twice over: a registry keyed by the word after the hash, and a list to pick from when the address names none. The game's list was cards you drill into; the sandbox's was a stack of bare links, which is what the game's had been before somebody improved one of them and not the other.");
  ("THE FOLDERS COME FROM THE NAMES AND FROM NOWHERE ELSE. Wherever a_b and a_c both exist, a is a folder holding b and c, however deep that goes. No list of where things are filed can be handed in, because a list is a second place that has to be remembered: a screen wanted in another folder is given the name that puts it there.");
  ("the open set is READ here and handed down rather than reached for at each node, so one session-storage read draws the whole tree.");
  let key = app_shared_hash_index_open_key();
  let open_stored = storage_session_get_context(settings, key);
  let open_paths = new Set(open_stored);
  let tree = names_prefix_tree(names);
  let top = object_property_names(tree.children).sort();
  for (let label of top) {
    app_shared_hash_index_render_node(
      parent,
      label,
      label,
      tree.children[label],
      open_paths,
      settings,
    );
  }
}
