import { object_property_names } from "./object_property_names.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { qa_record_read } from "./qa_record_read.mjs";
import { json_equal } from "./json_equal.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { path_join } from "./path_join.mjs";
import { file_delete } from "./file_delete.mjs";
import { qa_record_commit } from "./qa_record_commit.mjs";
export async function qa_record_replace(folder, record) {
  "$plain folder";
  "Makes the QA record folder hold exactly the judgements in record: a changed judgement's file is rewritten, a dropped one's file deleted, and an unchanged one left alone. Then commits the record's repository. Answers how many were written and deleted.";
  "This is what overwriting the one file used to do, for the readers that forget, trim or correct judgements. Leaving unchanged files alone keeps the record's history to what actually changed.";
  "★ A DELETED JUDGEMENT IS NOT LOST: the record's own history still holds it, which is what the retired folder was for before this repository existed.";
  arguments_assert(arguments, 2);
  let before = await qa_record_read(folder);
  let written = 0;
  let deleted = 0;
  for (let commit of object_property_names(record)) {
    let same = commit in before && json_equal(before[commit], record[commit]);
    if (same) {
      continue;
    }
    let file_path = path_join([folder, commit + ".json"]);
    await file_overwrite_json(file_path, record[commit]);
    written = written + 1;
  }
  for (let commit of object_property_names(before)) {
    if (commit in record) {
      continue;
    }
    let file_path2 = path_join([folder, commit + ".json"]);
    await file_delete(file_path2);
    deleted = deleted + 1;
  }
  await qa_record_commit(folder);
  let r = {
    written,
    deleted,
  };
  return r;
}
