import { arguments_assert } from "./arguments_assert.mjs";
import { gloss_explains_repeated_measure } from "./gloss_explains_repeated_measure.mjs";
import { property_get } from "./property_get.mjs";
import { list_empty_is_assert_json } from "./list_empty_is_assert_json.mjs";
import { gloss_explains_repeated_baseline_path } from "./gloss_explains_repeated_baseline_path.mjs";
import { baseline_known_write } from "./baseline_known_write.mjs";
export async function gloss_explains_repeated_baseline_reseed() {
  arguments_assert(arguments, 0);
  ("Write the record of repeated gloss explanations from what the stores hold right now, even where a store repeats itself more than the record said.");
  ("The deliberate escape from the ratchet, and the twin that refuses growth is still the one to reach for. It exists for a gate that has been red so long that a store getting worse again changes nothing anybody sees. The human asked for that on 2026-12-30.");
  ("A store that is not on the disk stops it, for the reason its twin gives: a share nobody could measure would be dropped from the record and read ever after as a store with nothing wrong in it.");
  let measured = await gloss_explains_repeated_measure();
  let missing = property_get(measured, "missing");
  list_empty_is_assert_json(missing, {
    hint: "these gloss stores are not on the disk, so their shares cannot be written down - mount the drive the stores live on and run this again",
    missing,
  });
  let counts = property_get(measured, "counts");
  let path = gloss_explains_repeated_baseline_path();
  let r = await baseline_known_write(counts, path);
  return r;
}
