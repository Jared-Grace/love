import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_hours_default_start() {
  arguments_assert(arguments, 0);
  ("The day a host's free hours start when no set of theirs has started yet, so the set in force always has a date and editing it never moves one (human, 2026-12-11: \"what about ther'es a default start date of 1 Dec 2026?\").");
  let v = "2026-12-01";
  return v;
}
