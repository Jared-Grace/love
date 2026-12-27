import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { data_found_folder } from "./data_found_folder.mjs";
import { path_join } from "./path_join.mjs";
export function giveaway_psalms_boxes_whole_known_path() {
  arguments_assert(arguments, 0);
  ("Where the psalms whose archive.org box has been seen holding every file it should, at the right size, are written down.");
  ("It is a finding about the outside world, not a setting, so it lives in the found half of the data folder. Deleting it is always safe: the next check simply asks about every box again.");
  let folder = data_found_folder();
  let p = path_join([
    folder,
    text_combine_multiple([
      fn_name("giveaway_psalms_boxes_whole_known"),
      ".json",
    ]),
  ]);
  return p;
}
