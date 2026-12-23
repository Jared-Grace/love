import { arguments_assert } from "./arguments_assert.mjs";
export function facebook_post_overdue_hours() {
  arguments_assert(arguments, 0);
  ("Answers how many hours after its timer starts a scheduled facebook post should be up: past that, a post still missing has failed or never ran.");
  ("★ FOUR: up to two hours of random wait, then up to an hour of upload, then its comments. The daily check reports a post missing past this, and the catch-up posts it - one number, so the two cannot disagree about when a post is late.");
  let r = 4;
  return r;
}
