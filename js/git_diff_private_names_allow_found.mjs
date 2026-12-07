import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { git_diff_private_names_found } from "./git_diff_private_names_found.mjs";
import { private_names_watched } from "./private_names_watched.mjs";
import { folder_private_path } from "./folder_private_path.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
export async function git_diff_private_names_allow_found(folder, since) {
  "$plain folder";
  "Excuses every whole name and conversation number the private-name check finds in lines added to folder since the commit since, each only in the file it was found in: a row {id, paths} per person is added to the private file purge/names_allowed.json. Answers how many places were excused. Run it only after every find has been read and judged harmless - it excuses all of them at once.";
  "★ THE PERSON IS WRITTEN BY CHAT ID, NEVER BY NAME (2026-12-07): the finds name a place on the list, so the one judging them never sees the name, and the allow-list that excuses them needs none either.";
  "A rare single word is left out: it is logged and never holds a push, so there is nothing to excuse.";
  arguments_assert(arguments, 2);
  let checked = await git_diff_private_names_found(folder, since);
  let people = await private_names_watched();
  let allowed_path = folder_private_path("purge/names_allowed.json");
  let allowed = (await file_exists(allowed_path))
    ? await file_read_json(allowed_path)
    : [];
  let excused = 0;
  for (let f of checked.found) {
    if (equal(f.kind, "rare name word")) {
      continue;
    }
    let id = people[f.person].id;
    function same_id(a) {
      let r = equal(a.id, id);
      return r;
    }
    let row = allowed.find(same_id);
    if (equal(row, undefined)) {
      row = {
        id,
        paths: [],
      };
      allowed.push(row);
    }
    let b = row.paths.includes(f.path);
    if (not(b)) {
      row.paths.push(f.path);
      excused++;
    }
  }
  await file_overwrite_json(allowed_path, allowed);
  let r2 = {
    excused,
  };
  return r2;
}
