import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { folder_exists } from "./folder_exists.mjs";
import { folder_read } from "./folder_read.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { path_join } from "./path_join.mjs";
export async function qa_record_read(folder) {
  "$plain folder";
  "Every judged commit the QA record folder holds, as one object keyed by commit - the same shape the record had when it was one file, so every reader of it reads it unchanged.";
  "A folder not made yet reads as no judgements, because having judged nothing yet is the ordinary state of a record that has just begun - the same as the one file was given.";
  "Only files named after a commit are read, so anything else left in the folder is never taken for a judgement.";
  arguments_assert(arguments, 1);
  let record = {};
  let there = await folder_exists(folder);
  if (not(there)) {
    return record;
  }
  let names = await folder_read(folder);
  for (let name of names) {
    let commit = name.replace(/\.json$/, "");
    let b = /^[0-9a-f]{40}$/.test(commit);
    if (not(b) || not_equal(commit + ".json", name)) {
      continue;
    }
    let file_path = path_join([folder, name]);
    record[commit] = await file_read_json(file_path);
  }
  return record;
}
