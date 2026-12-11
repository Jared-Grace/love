import { arguments_assert } from "./arguments_assert.mjs";
export function facebook_post_timers() {
  arguments_assert(arguments, 0);
  ("Answers the scheduled facebook posts of each day: the kind each one records in the history of posts, the hour its timer starts on this machine's clock, and whether it posts a film.");
  ("★ THE HOURS ARE SPELLED IN THE CRONTAB AS WELL, so a move there must move here.");
  let r = [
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
  return r;
}
