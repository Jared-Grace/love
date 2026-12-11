import { arguments_assert } from "./arguments_assert.mjs";
import { greater_than } from "./greater_than.mjs";
export async function calendar_db_schedule_delete(db, uid, from_day) {
  arguments_assert(arguments, 3);
  ("Takes away host uid's weekly schedule starting on from_day - its hours and its start - so those days follow the schedule before it again; answers whether there was one to take.");
  ("Both go in one batch, which D1 runs as one transaction, so a schedule is never left with a start and no hours, or hours and no start.");
  let hours = db
    .prepare("DELETE FROM openings WHERE host_uid = ?1 AND from_day = ?2")
    .bind(uid, from_day);
  let start = db
    .prepare(
      "DELETE FROM schedule_starts WHERE host_uid = ?1 AND from_day = ?2",
    )
    .bind(uid, from_day);
  let written = await db.batch([hours, start]);
  let changes = written[0].meta.changes + written[1].meta.changes;
  let removed = greater_than(changes, 0);
  return removed;
}
