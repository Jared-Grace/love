import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { local_function_folder } from "./local_function_folder.mjs";
import { folder_exists } from "./folder_exists.mjs";
import { folder_read_files } from "./folder_read_files.mjs";
import { path_join } from "./path_join.mjs";
import { json_extension } from "./json_extension.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
import { g_verify_approval_set } from "./g_verify_approval_set.mjs";
import { g_verify_approval_path } from "./g_verify_approval_path.mjs";
import { g_verify_status_set } from "./g_verify_status_set.mjs";
import { g_verify_status_path } from "./g_verify_status_path.mjs";
import { g_verify_suggest_set } from "./g_verify_suggest_set.mjs";
import { g_verify_suggest_path } from "./g_verify_suggest_path.mjs";
import { g_verify_suggest_history_append } from "./g_verify_suggest_history_append.mjs";
import { g_verify_suggest_history_path } from "./g_verify_suggest_history_path.mjs";
import { g_verify_reviewed_set } from "./g_verify_reviewed_set.mjs";
import { g_verify_reviewed_path } from "./g_verify_reviewed_path.mjs";
export async function g_verify_local_upload_all() {
  "Sends every review file this machine holds up to the shared bucket, under the address the page reads it from - approvals, the busy marks, pending suggestions, the suggestion history and the loop's notes.";
  "Written for the move from files on this machine to the bucket. The review page could only be opened here while its state lived here; once it lives on the bucket, a phone anywhere reads the same state the sermon loop writes.";
  "A suggestion with no text is skipped rather than sent, because on the bucket a waiting suggestion is a file that EXISTS. An empty one sent up would read as a chapter still waiting. A busy mark that is not busy is skipped too: a missing mark already reads as not busy, and there is one for nearly every chapter.";
  "Answers how many files of each kind went up, so a run that sent nothing cannot look like one that sent everything.";
  arguments_assert(arguments, 0);
  let kinds = [
    {
      fn: g_verify_approval_set,
      path_get: g_verify_approval_path,
    },
    {
      fn: g_verify_status_set,
      path_get: g_verify_status_path,
    },
    {
      fn: g_verify_suggest_set,
      path_get: g_verify_suggest_path,
    },
    {
      fn: g_verify_suggest_history_append,
      path_get: g_verify_suggest_history_path,
    },
    {
      fn: g_verify_reviewed_set,
      path_get: g_verify_reviewed_path,
    },
  ];
  let counts = {};
  for (let kind of kinds) {
    let folder = local_function_folder(kind.fn);
    let sent = 0;
    let skipped = 0;
    let exists = await folder_exists(folder);
    if (exists) {
      let names = await folder_read_files(folder);
      let ext = json_extension();
      for (let name of names) {
        let b = name.endsWith(ext);
        if (not(b)) {
          continue;
        }
        let file = path_join([folder, name]);
        let value = await file_read_json(file);
        let empty_suggestion =
          equal(kind.fn, g_verify_suggest_set) && not(value && value.text);
        let status_idle =
          equal(kind.fn, g_verify_status_set) && not(value && value.busy);
        if (empty_suggestion || status_idle) {
          skipped = skipped + 1;
          continue;
        }
        let chapter_code = name.slice(0, -ext.length);
        let destination = kind.path_get(chapter_code);
        await firebase_upload_object_compressed(destination, value);
        sent = sent + 1;
      }
    }
    counts[kind.fn.name] = {
      sent,
      skipped,
    };
  }
  return counts;
}
