import { arguments_assert } from "./arguments_assert.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { path_join } from "./path_join.mjs";
import { qa_record_commit } from "./qa_record_commit.mjs";
export async function qa_record_entry_write(folder, commit, entry) {
  "$plain folder";
  "$plain commit";
  "Writes one judged commit into the QA record folder as its own file, then commits the record's repository.";
  "★ ONE FILE PER COMMIT IS WHAT KEEPS THE RECORD PUSHABLE (2026-12-06): as one file every judging rewrote all of it, it reached 110 MiB, and both hosts refuse a file over 100 MiB. A judging now writes only its own few kilobytes to megabytes, and two judgings can no longer overwrite each other's line.";
  arguments_assert(arguments, 3);
  let file_path = path_join([folder, commit + ".json"]);
  await file_overwrite_json(file_path, entry);
  await qa_record_commit(folder);
}
