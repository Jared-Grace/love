import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_slash_forward } from "./text_split_slash_forward.mjs";
import { text_suffix_without_try } from "./text_suffix_without_try.mjs";
import { list_map } from "./list_map.mjs";
import { list_includes } from "./list_includes.mjs";
export function app_shared_data_delete_device_owns(name, device_id) {
  arguments_assert(arguments, 2);
  ("whether one stored address belongs to one phone: true when any step of the address, with .json taken off the end, is that phone's id.");
  ("Every upload a phone makes is filed with its id as a whole step of the address - a folder for its messages, the file name for its device and error reports, the last step for its daily opens - so a whole step equal to the id finds all of them, and an id merely appearing inside some longer word finds none of them by accident.");
  let parts = text_split_slash_forward(name);
  function step_bare(part) {
    let bare = text_suffix_without_try(part, ".json");
    return bare;
  }
  let bare = list_map(parts, step_bare);
  let owns = list_includes(bare, device_id);
  return owns;
}
