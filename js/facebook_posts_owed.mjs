import { math_max } from "./math_max.mjs";
import { subtract } from "./subtract.mjs";
import { multiply } from "./multiply.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { machine_uptime_seconds } from "./machine_uptime_seconds.mjs";
import { date_local_iso } from "./date_local_iso.mjs";
import { facebook_posted_history_read } from "./facebook_posted_history_read.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_modified_ms } from "./file_modified_ms.mjs";
export async function facebook_posts_owed() {
  arguments_assert(arguments, 0);
  ("Answers which of today's facebook posts a restart of this machine ended or missed: owed lists the kinds to post now, unsure the film kinds that may already be up. Reads only.");
  ("★ ONLY A POST WHOSE TIMER HOUR CAME BEFORE THIS MACHINE STARTED. A later one still has its own timer, so posting it here too would post twice. The hours are spelled in the crontab as well, so a move there must move here.");
  ("★ A RESTART ON AN EARLIER DAY OWES NOTHING, because every timer of today was alive to run.");
  ("★ A FILM RUN THAT BEGAN TODAY BUT RECORDED NOTHING IS UNSURE, NOT OWED. A film is recorded only after it is up, so a restart in between leaves it posted and unrecorded. The composer's first picture shows a run began, and a film recorded after that picture explains it. Words posts look for themselves first, so they need no such care.");
  ("A line of the history that only fills in an older post's link is not a post.");
  let now = date_now_milliseconds();
  let left = machine_uptime_seconds();
  let right = multiply(left, 1000);
  let started = subtract(now, right);
  let today = date_local_iso(new Date(now));
  let started_day = date_local_iso(new Date(started));
  let owed = [];
  let unsure = [];
  if (not_equal(started_day, today)) {
    let r = {
      owed,
      unsure,
    };
    return r;
  }
  let history = await facebook_posted_history_read();
  let kinds_today = [];
  let film_recorded_ms = 0;
  for (let line of history) {
    if (line.link_filled) {
      continue;
    }
    let written = new Date(line.written_at);
    let left2 = date_local_iso(written);
    if (equal(left2, today)) {
      kinds_today.push(line.kind);
    }
    if (equal(line.kind, "psalm") || equal(line.kind, "reading")) {
      let b = written.getTime();
      film_recorded_ms = math_max(film_recorded_ms, b);
    }
  }
  let picture = folder_gitignore_join("facebook_video_post_0.png");
  let picture_there = await file_exists(picture);
  let picture_ms = 0;
  if (picture_there) {
    picture_ms = await file_modified_ms(picture);
  }
  let timers = [
    {
      kind: "chapter",
      hour: 7,
      film: false,
    },
    {
      kind: "psalm",
      hour: 11,
      film: true,
    },
    {
      kind: "sermon",
      hour: 14,
      film: false,
    },
    {
      kind: "reading",
      hour: 16,
      film: true,
    },
  ];
  for (let timer of timers) {
    let due = new Date(now).setHours(timer.hour, 0, 0, 0);
    if (greater_than(due, started) || kinds_today.includes(timer.kind)) {
      continue;
    }
    if (
      timer.film &&
      greater_than_equal(picture_ms, due) &&
      greater_than(picture_ms, film_recorded_ms)
    ) {
      unsure.push(timer.kind);
      continue;
    }
    owed.push(timer.kind);
  }
  let r2 = {
    owed,
    unsure,
  };
  return r2;
}
