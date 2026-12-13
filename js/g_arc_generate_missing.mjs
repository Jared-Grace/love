import { not } from "./not.mjs";
import { g_npc_pool_drawn } from "./g_npc_pool_drawn.mjs";
import { g_arc_generate } from "./g_arc_generate.mjs";
import { property_get } from "./property_get.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { file_name_json } from "./file_name_json.mjs";
import { storage_function_path } from "./storage_function_path.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_write_json } from "./file_write_json.mjs";
export async function g_arc_generate_missing() {
  "Write out each person of the drawn pool who has no stored entry yet, leaving every stored entry as it is.";
  "THE POOL GREW AND THE STORE DID NOT. The cast is dealt from the whole drawn pool, but the stored entries an arc is checked against were written once, when the pool was smaller - so a person dealt from past the old end has a prompt and no entry, and filing their arc throws. Writing everything again is refused, because an existing entry is never overwritten fresh; so this writes only the ones that are missing, which makes it safe to run again and again.";
  let pool = await g_npc_pool_drawn();
  let f = g_arc_generate;
  let written = [];
  for (let npc of pool) {
    let index = property_get(npc, "index");
    let name = text_combine_multiple([f.name, "_", index]);
    let file_name = file_name_json(name);
    let path = storage_function_path(f.name, file_name);
    let exists = await file_exists(path);
    if (not(exists)) {
      await file_write_json(path, npc);
      written.push(index);
    }
  }
  return written;
}
