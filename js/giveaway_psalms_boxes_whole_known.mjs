import { arguments_assert } from "./arguments_assert.mjs";
import { giveaway_psalms_boxes_whole_known_path } from "./giveaway_psalms_boxes_whole_known_path.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { not } from "./not.mjs";
export async function giveaway_psalms_boxes_whole_known() {
  arguments_assert(arguments, 0);
  ("The psalms already seen with a whole box on archive.org - so a check can skip asking about them again.");
  ("★ A BOX ONCE WHOLE STAYS WHOLE. A file put up on archive.org under its name is never taken away by this repo, and what a gone-out psalm's box should hold is frozen with it, so a box that once held all of it keeps holding all of it. That is what makes skipping it safe, and it is why the list only ever grows.");
  ("No file yet means nothing is known yet, which is an empty list, not a fault.");
  let path = giveaway_psalms_boxes_whole_known_path();
  let there_is = await file_exists(path);
  if (not(there_is)) {
    let r = [];
    return r;
  }
  let known = await file_read_json(path);
  return known;
}
