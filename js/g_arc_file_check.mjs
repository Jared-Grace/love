import { equal } from "./equal.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_npc_nickname_index } from "./g_npc_nickname_index.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { g_arc_person_assert } from "./g_arc_person_assert.mjs";
export async function g_arc_file_check(arc_path, chapter_code, nickname) {
  "Ask whether one drafted arc would be filed, without filing it - the same checks the filing makes, with their refusal handed back as an answer rather than thrown.";
  "IT EXISTS BECAUSE A REFUSED FILING WAS EASY TO MISS. Filing throws, and read through a short tail of the output a throw shows only the runtime's own last line, so a drafter took a refused arc for a filed one. An answer of ok true or ok false, with the refusal's own words beside it, cannot be read the wrong way.";
  "IT ASKS THE FILING'S OWN CHECK RATHER THAN A COPY OF IT, so whatever the filing refuses this refuses too - a passage not offered as written, a wrong turn count, an opener out of order - and a rule added to the filing later reaches here without anything changing.";
  let arc = await file_read_json(arc_path);
  let index = await g_npc_nickname_index(nickname);
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let refusal = null;
  try {
    await g_arc_person_assert(index, arc, passages);
  } catch (e) {
    refusal = e.message;
  }
  let ok = equal(refusal, null);
  let r = {
    ok,
    refusal,
  };
  return r;
}
