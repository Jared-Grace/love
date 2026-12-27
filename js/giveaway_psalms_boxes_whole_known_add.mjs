import { arguments_assert } from "./arguments_assert.mjs";
import { giveaway_psalms_boxes_whole_known } from "./giveaway_psalms_boxes_whole_known.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_unique } from "./list_unique.mjs";
import { list_sort_number } from "./list_sort_number.mjs";
import { giveaway_psalms_boxes_whole_known_path } from "./giveaway_psalms_boxes_whole_known_path.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
export async function giveaway_psalms_boxes_whole_known_add(chapters) {
  arguments_assert(arguments, 1);
  ("$plain chapters");
  ("Writes down more psalms seen with a whole box on archive.org, keeping every one already written, each once, smallest first.");
  let known = await giveaway_psalms_boxes_whole_known();
  let joined = list_concat(known, chapters);
  let unique = list_unique(joined);
  list_sort_number(unique);
  let path = giveaway_psalms_boxes_whole_known_path();
  await file_overwrite_json(path, unique);
  return unique;
}
