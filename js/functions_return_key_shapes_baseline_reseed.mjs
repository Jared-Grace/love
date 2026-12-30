import { arguments_assert } from "./arguments_assert.mjs";
import { functions_return_key_shapes_disagree } from "./functions_return_key_shapes_disagree.mjs";
import { property_get } from "./property_get.mjs";
import { functions_return_key_shapes_baseline_path } from "./functions_return_key_shapes_baseline_path.mjs";
import { baseline_known_write } from "./baseline_known_write.mjs";
export async function functions_return_key_shapes_baseline_reseed() {
  arguments_assert(arguments, 0);
  ("Write the record of functions answering with different sets of keys from what the repo does right now, including the ones the record did not hold before.");
  ("The deliberate escape from the ratchet, and the twin that refuses growth is still the one to reach for. It exists for a gate that has been red so long that a new fault arriving under the old ones changes nothing anybody sees. The human asked for that on 2026-12-30.");
  ("Nothing hides here. The record is a data file, so every name let in stands spelled out in the commit for somebody to disagree with.");
  let walked = await functions_return_key_shapes_disagree();
  let known = property_get(walked, "offenders");
  let path = functions_return_key_shapes_baseline_path();
  let r = await baseline_known_write(known, path);
  return r;
}
