import { arguments_assert } from "./arguments_assert.mjs";
import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { date_local_iso } from "./date_local_iso.mjs";
import { facebook_posted_history_read } from "./facebook_posted_history_read.mjs";
import { equal } from "./equal.mjs";
import { facebook_post_timers } from "./facebook_post_timers.mjs";
import { facebook_post_overdue_hours } from "./facebook_post_overdue_hours.mjs";
import { greater_than } from "./greater_than.mjs";
import { facebook_post_log_path } from "./facebook_post_log_path.mjs";
import { file_read } from "./file_read.mjs";
import { subtract } from "./subtract.mjs";
export async function facebook_posts_today_problem() {
  arguments_assert(arguments, 0);
  ("Answers which of today's scheduled facebook posts are not in the history of posts, with the last error the scheduled runs' log holds, as one message for a desktop warning. Answers null when every post that should be up by now is there. Reads only.");
  ("★ A POST COUNTS AS DUE FOUR HOURS AFTER ITS TIMER STARTS: up to two hours of random wait, then up to an hour of upload, then its comments. Run in the evening, every post of the day is due.");
  ("★ TODAY IS THIS MACHINE'S DAY, not the UTC day, because a history line's time is UTC and the timers run on this machine's clock.");
  ("★ IT EXISTS BECAUSE A FAILURE WAS SILENT FOR TWO DAYS: from 2026-12-09 facebook renamed the post box's buttons, every post stopped, and nothing said so until the human asked.");
  let now = date_now_milliseconds();
  let today = date_local_iso(new Date(now));
  let history = await facebook_posted_history_read();
  let kinds_today = [];
  for (let line of history) {
    if (line.link_filled) {
      continue;
    }
    let left = date_local_iso(new Date(line.written_at));
    if (equal(left, today)) {
      kinds_today.push(line.kind);
    }
  }
  let missing = [];
  for (let timer of facebook_post_timers()) {
    let due = new Date(now).setHours(
      timer.hour + facebook_post_overdue_hours(),
      0,
      0,
      0,
    );
    function lambda2(k) {
      let eq2 = equal(k, timer.kind);
      return eq2;
    }
    let posted = kinds_today.filter(lambda2).length;
    if (greater_than(due, now) || greater_than(posted, timer.order)) {
      continue;
    }
    missing.push(timer.kind);
  }
  if (equal(missing.length, 0)) {
    return null;
  }
  let file_path = facebook_post_log_path();
  let text = await file_read(file_path);
  function lambda(l) {
    let left2 = l.indexOf("Error: ");
    let eq = equal(left2, 0);
    return eq;
  }
  let errors = text.split("\n").filter(lambda);
  let last = equal(errors.length, 0)
    ? "none"
    : errors[subtract(errors.length, 1)].slice(0, 300);
  let r =
    "Not posted to facebook today (" +
    today +
    "): " +
    missing.join(", ") +
    ". Last error in the log: " +
    last;
  return r;
}
