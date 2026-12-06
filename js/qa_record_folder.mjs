import { arguments_assert } from "./arguments_assert.mjs";
import { folder_home_backup } from "./folder_home_backup.mjs";
import { path_join } from "./path_join.mjs";
export function qa_record_folder() {
  "Where the QA record lives as its own repository: one small file per judged commit, beside the memory repository and never beside this one.";
  "★ NOT BESIDE THE REPOS, ON PURPOSE (2026-12-06): every repository standing beside this one is copied into each frozen QA copy and walked by every sweep, so a record of thousands of files there would be carried into the very runs it records.";
  "★ WHY IT LEFT THE REPOSITORY: as one file it reached 110 MiB and was committed 2,533 times; GitLab refuses any file over 100 MiB, so the rewritten history could not be pushed, and its copies were the bulk of the 724 MB history.";
  arguments_assert(arguments, 0);
  let folder = folder_home_backup("love");
  let joined = path_join([folder, "qa_record"]);
  return joined;
}
