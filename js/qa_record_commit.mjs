import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { path_directory } from "./path_directory.mjs";
import { git_ac_call_folder_try } from "./git_ac_call_folder_try.mjs";
export async function qa_record_commit(folder) {
  "$plain folder";
  "Commits the repository the QA record folder sits in, so every change to the record is in its history the moment it is made.";
  "The record folder is one level inside its repository (live beside retired), so the repository is the folder above it.";
  arguments_assert(arguments, 1);
  let repo = path_directory(folder);
  await git_ac_call_folder_try(repo, fn_name("qa_record_commit"), "");
}
