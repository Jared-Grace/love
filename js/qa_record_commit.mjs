import { arguments_assert } from "./arguments_assert.mjs";
import { path_directory } from "./path_directory.mjs";
import { git_acp_call_folder_try } from "./git_acp_call_folder_try.mjs";
import { fn_name } from "./fn_name.mjs";
export async function qa_record_commit(folder) {
  "$plain folder";
  "Commits the repository the QA record folder sits in, so every change to the record is in its history the moment it is made.";
  "The record folder is one level inside its repository (live beside retired), so the repository is the folder above it.";
  "★ AND PUSHES IT, the same way the memory notes are pushed on every commit (human, 2026-12-06: \"and new qa result repo will be backed up to both online gits?\"). The push itself waits five minutes between sends, so a burst of judgings costs one push. Its branch must be called main: the push names no branch, so a local branch called anything else lands on each site as a second branch beside main.";
  arguments_assert(arguments, 1);
  let repo = path_directory(folder);
  await git_acp_call_folder_try(repo, fn_name("qa_record_commit"), "");
}
