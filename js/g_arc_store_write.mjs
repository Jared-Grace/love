import { arguments_assert } from "./arguments_assert.mjs";
import { json_format_to } from "./json_format_to.mjs";
import { file_overwrite_uncached } from "./file_overwrite_uncached.mjs";
export async function g_arc_store_write(path, chapter_code, arcs) {
  "Write one chapter's per-person entries out as that chapter's file in one of the arc stores, whole, and give back the file it was written to.";
  "$plain path";
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  arguments_assert(arguments, 3);
  let contents = json_format_to({
    chapter_code,
    arcs,
  });
  await file_overwrite_uncached(path, contents);
  return path;
}
