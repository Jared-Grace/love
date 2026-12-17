import { arguments_assert } from "./arguments_assert.mjs";
import { g_npc_nickname_index } from "./g_npc_nickname_index.mjs";
import { g_arc_previous_chapter } from "./g_arc_previous_chapter.mjs";
import { g_arc_chapter_person_or_null } from "./g_arc_chapter_person_or_null.mjs";
import { not_equal } from "./not_equal.mjs";
import { assert_json } from "./assert_json.mjs";
import { g_arc_write } from "./g_arc_write.mjs";
export async function g_arc_previous_restore(chapter_code, nickname) {
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "$plain nickname";
  "Put one person's kept earlier arc back as their live one, undoing every rewrite since it was kept.";
  "IT EXISTS TO TRY A REWRITE AGAIN FROM THE SAME START. Two ways of revising can only be compared fairly when both begin from the same arc; without this the second attempt starts from the first one's output, and what it changed cannot be told apart from what the first changed.";
  "IT GOES THROUGH THE LIVE WRITER, so the arc put back is checked like any other and the rewrite it replaces is kept in its turn. The keeper holds the oldest copy nobody has read, so restoring an unread person keeps the copy being restored, and nothing is lost.";
  "THE NOTES ANSWERED BY THE UNDONE REWRITE ARE NOT FILED AGAIN HERE. Whoever filed them holds the draft they came from and files it again; a note recreated from memory would be a note nobody wrote.";
  arguments_assert(arguments, 2);
  let index = await g_npc_nickname_index(nickname);
  let arcs = await g_arc_previous_chapter(chapter_code);
  let arc = g_arc_chapter_person_or_null(arcs, index);
  let kept = not_equal(arc, null);
  assert_json(kept, {
    chapter_code,
    nickname,
    hint: "no earlier arc is kept for this person, so there is nothing to put back",
  });
  let path = await g_arc_write(chapter_code, index, arc);
  let r = {
    path,
    chapter_code,
    index,
  };
  return r;
}
