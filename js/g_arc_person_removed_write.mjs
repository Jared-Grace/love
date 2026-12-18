import { arguments_assert } from "./arguments_assert.mjs";
import { g_arc_written_person_nicknamed_assert } from "./g_arc_written_person_nicknamed_assert.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_wrong_chapter } from "./g_arc_wrong_chapter.mjs";
import { g_arc_chapter_person_or_null } from "./g_arc_chapter_person_or_null.mjs";
import { g_arc_removed_write_path } from "./g_arc_removed_write_path.mjs";
import { g_arc_removed_chapter } from "./g_arc_removed_chapter.mjs";
import { g_arc_person_replaced_write } from "./g_arc_person_replaced_write.mjs";
import { g_arc_written_chapter } from "./g_arc_written_chapter.mjs";
import { g_arc_person_dropped } from "./g_arc_person_dropped.mjs";
import { g_arc_store_write } from "./g_arc_store_write.mjs";
import { g_arc_write_path } from "./g_arc_write_path.mjs";
import { g_arc_wrong_write_path } from "./g_arc_wrong_write_path.mjs";
export async function g_arc_person_removed_write(chapter_code, nickname) {
  "Take one named person's arc out of a chapter, together with the wrong passages picked for it, and keep both in the chapter's removed store so the removal can be undone; give back the file they were kept in.";
  "$plain chapter_code";
  "$plain nickname";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "the nickname is the name the person is called by in the game, like Tirzah. It picks a store entry and nothing that runs.";
  "IT KEEPS BEFORE IT TAKES OUT. The arc is written into the removed store first, so a failure part way leaves the person in both places rather than in neither.";
  "THE WRONG PASSAGES GO WITH THE ARC. They are numbered by the arc's own turns, so left behind they would be picks for turns nobody can play, and brought back without them the arc would need its picks made again.";
  arguments_assert(arguments, 2);
  let found = await g_arc_written_person_nicknamed_assert(
    chapter_code,
    nickname,
    "remove",
  );
  let index = property_get(found, "index");
  let arc = property_get(found, "arc");
  let wrongs = await g_arc_wrong_chapter(chapter_code);
  let wrong = g_arc_chapter_person_or_null(wrongs, index);
  let removed_path = g_arc_removed_write_path(chapter_code);
  let removed = await g_arc_removed_chapter(chapter_code);
  await g_arc_person_replaced_write(
    removed_path,
    removed,
    chapter_code,
    index,
    {
      arc,
      wrong,
    },
  );
  let arcs = await g_arc_written_chapter(chapter_code);
  let arcs_left = g_arc_person_dropped(arcs, index);
  let path = g_arc_write_path(chapter_code);
  await g_arc_store_write(path, chapter_code, arcs_left);
  let wrongs_left = g_arc_person_dropped(wrongs, index);
  let path2 = g_arc_wrong_write_path(chapter_code);
  await g_arc_store_write(path2, chapter_code, wrongs_left);
  return removed_path;
}
