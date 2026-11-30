import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_db_named_execute_json } from "./calendar_db_named_execute_json.mjs";
import { json_equal } from "./json_equal.mjs";
import { folder_private_path } from "./folder_private_path.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { file_read_json } from "./file_read_json.mjs";
export async function calendar_db_named_proofs_old_drop(database_name) {
  arguments_assert(arguments, 1);
  ('Removes proofs_before_via from the named calendar database - calendar or calendar_test - the copy the proofs rebuild kept so a run stopping halfway lost nothing (human, 2026-11-30: delete it, "but safe"). It still held WhatsApp numbers and profile links that deleting a person never reached, so a guest asking to be deleted would have stayed there.');
  ("★ SAFE IN THIS ORDER: every row is first saved to a file in the private folder, which never leaves this machine; the file is read back and must equal what was read; only then is the table dropped. A failure anywhere before the drop throws and leaves the table as it was.");
  ("Answers counts only - never a row - so it can be printed: how many old rows, how many have the very same row in proofs today, how many differ (a confirm landed since), and how many are gone from proofs (a person deleted since, which is the reason to drop).");
  ("Running it again changes nothing: with no old table it answers dropped false.");
  let tables = await calendar_db_named_execute_json(
    database_name,
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'proofs_before_via'",
  );
  if (equal((tables[0].results || []).length, 0)) {
    let r = {
      dropped: false,
      printed: "no old proofs table",
    };
    return r;
  }
  let old_read = await calendar_db_named_execute_json(
    database_name,
    "SELECT * FROM proofs_before_via",
  );
  let old_rows = old_read[0].results;
  let now_read = await calendar_db_named_execute_json(
    database_name,
    "SELECT * FROM proofs",
  );
  let now_rows = now_read[0].results;
  let same = 0;
  let changed = 0;
  let gone = 0;
  for (let old of old_rows) {
    function same_proof(p) {
      let r2 =
        equal(p.host_uid, old.host_uid) &&
        equal(p.guest_uid, old.guest_uid) &&
        equal(p.via, old.via);
      return r2;
    }
    let matching = now_rows.filter(same_proof);
    if (equal(matching.length, 0)) {
      gone += 1;
    } else if (json_equal(matching[0], old)) {
      same += 1;
    } else {
      changed += 1;
    }
  }
  let saved_path = folder_private_path(
    "calendar_" +
      database_name +
      "_proofs_before_via_" +
      new Date().toISOString().slice(0, 10) +
      ".json",
  );
  await file_overwrite_json(saved_path, old_rows);
  let read_back = await file_read_json(saved_path);
  let b = json_equal(read_back, old_rows);
  if (not(b)) {
    throw new Error(
      "the saved copy of the old proofs does not read back the same, so the table was left in place",
    );
  }
  await calendar_db_named_execute_json(
    database_name,
    "DROP TABLE proofs_before_via",
  );
  let r3 = {
    dropped: true,
    old_rows: old_rows.length,
    same,
    changed,
    gone,
    saved_in_private_folder: true,
  };
  return r3;
}
