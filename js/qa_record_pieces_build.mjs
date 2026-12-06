import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { qa_record_folder } from "./qa_record_folder.mjs";
import { path_join } from "./path_join.mjs";
import { git_folder_love } from "./git_folder_love.mjs";
import { qa_commit_named_path } from "./qa_commit_named_path.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { greater_than } from "./greater_than.mjs";
import { git_folder_run } from "./git_folder_run.mjs";
import { json_from } from "./json_from.mjs";
import { log } from "./log.mjs";
import { modulo } from "./modulo.mjs";
import { equal } from "./equal.mjs";
import { git_init_folder } from "./git_init_folder.mjs";
export async function qa_record_pieces_build() {
  "Copies the QA record into its own repository as one file per judged commit: live/ holds exactly what the record holds now, and retired/ holds every judgement only an older committed version of it held. Answers how many of each, and how many versions were read.";
  ("★ RETIRED IS KEPT APART, NEVER MERGED INTO LIVE (2026-12-06). The record deletes judgements on purpose - ",
    fn_name("qa_commit_named_forget"),
    " drops the ones found wrong so their commits are judged again. Merging every old version back would bring those back to be trusted. Kept apart, nothing ever recorded is lost and nothing disbelieved returns.");
  ("★ NEWEST VERSION WINS for a judgement more than one old version held, because later versions are later corrections of the same judgement.");
  ("Reads every committed version of the record from git, newest first, one at a time, so only one version is ever in memory. Written files are never changed afterwards, which is what keeps this repository's own history small.");
  ("Safe to run again: it rewrites the same files with the same contents, and git then sees nothing changed.");
  arguments_assert(arguments, 0);
  let folder = qa_record_folder();
  let live_folder = path_join([folder, "live"]);
  let retired_folder = path_join([folder, "retired"]);
  let love = await git_folder_love();
  let record_path = qa_commit_named_path();
  ("The record's path is already written from the repository's root, which is the spelling git asks for.");
  let relative = record_path;
  let live = await file_read_json(record_path);
  let live_keys = object_property_names(live);
  for (let commit of live_keys) {
    let file_path = path_join([live_folder, commit + ".json"]);
    await file_overwrite_json(file_path, live[commit]);
  }
  function present(line) {
    let r = greater_than(line.length, 0);
    return r;
  }
  let v = await git_folder_run(love, ["log", "--format=%H", "--", relative]);
  let listed = String(v).split("\n").filter(present);
  let retired = new Set();
  let read = 0;
  for (let version of listed) {
    let text = await git_folder_run(love, ["show", version + ":" + relative]);
    read = read + 1;
    let held = null;
    try {
      let json = String(text);
      held = json_from(json);
    } catch (e) {
      log(qa_record_pieces_build.name, {
        unreadable: version,
      });
      continue;
    }
    for (let commit of object_property_names(held)) {
      if (commit in live || retired.has(commit)) {
        continue;
      }
      retired.add(commit);
      let file_path2 = path_join([retired_folder, commit + ".json"]);
      await file_overwrite_json(file_path2, held[commit]);
    }
    let left = modulo(read, 100);
    if (equal(left, 0)) {
      log(qa_record_pieces_build.name, {
        read,
        of: listed.length,
        retired: retired.size,
      });
    }
  }
  await git_init_folder(folder);
  let r = {
    folder,
    live: live_keys.length,
    retired: retired.size,
    versions: listed.length,
    read,
  };
  return r;
}
