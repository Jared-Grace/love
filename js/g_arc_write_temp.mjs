import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { g_npc_nickname_index } from "./g_npc_nickname_index.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { path_join } from "./path_join.mjs";
import { g_arc_write } from "./g_arc_write.mjs";
export async function g_arc_write_temp(chapter_code, nickname) {
  "File the arc drafted at scripts/temp/arc_<chapter_code>_<nickname>.json in the chapter store, under the person it was written for.";
  ("THE PATH IS FIXED, NOT PASSED, so this command can be granted: a path parameter would let one grant read any file, which is why ",
    fn_name("g_arc_write_file"),
    " always asks the human. Both words are checked before any file is read - the nickname must be a person in the pool and the chapter code letters and digits only - so neither can steer the read outside scripts/temp.");
  let b = /^[A-Z0-9]+$/.test(chapter_code);
  if (not(b)) {
    throw new Error(
      `chapter code must be capital letters and digits: ${chapter_code}`,
    );
  }
  let index = await g_npc_nickname_index(nickname);
  let file_path = path_join([
    "scripts",
    "temp",
    `arc_${chapter_code}_${nickname}.json`,
  ]);
  let arc = await file_read_json(file_path);
  let path = await g_arc_write(chapter_code, index, arc);
  return path;
}
