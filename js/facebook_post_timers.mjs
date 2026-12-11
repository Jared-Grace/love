import { arguments_assert } from "./arguments_assert.mjs";
export function facebook_post_timers() {
  arguments_assert(arguments, 0);
  ("Answers the scheduled facebook posts of each day, earliest first: the kind each one records in the history of posts, the hour its timer starts on this machine's clock, whether it posts a film, and its order - how many timers of the same kind start before it that day.");
  ("★ THE HOURS ARE SPELLED IN THE CRONTAB AS WELL, so a move there must move here.");
  ("★ A KIND MAY RUN MORE THAN ONCE A DAY. The read-aloud runs morning and evening, with the song between them, so the three films are far apart (asked 2026-12-11). A timer counts as posted when today's history holds more posts of its kind than its order.");
  let timers = [
    {
      kind: "chapter",
      hour: 7,
      film: false,
    },
    {
      kind: "reading",
      hour: 8,
      film: true,
    },
    {
      kind: "psalm",
      hour: 12,
      film: true,
    },
    {
      kind: "sermon",
      hour: 14,
      film: false,
    },
    {
      kind: "reading",
      hour: 17,
      film: true,
    },
  ];
  let seen = {};
  for (let timer of timers) {
    let order = seen[timer.kind] ?? 0;
    timer.order = order;
    seen[timer.kind] = order + 1;
  }
  return timers;
}
