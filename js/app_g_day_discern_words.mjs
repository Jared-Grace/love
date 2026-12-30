import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_day_gathering_is } from "./app_g_day_gathering_is.mjs";
import { g_prayer_discern } from "./g_prayer_discern.mjs";
import { g_prayer_gather } from "./g_prayer_gather.mjs";
export function app_g_day_discern_words() {
  arguments_assert(arguments, 0);
  ("The words on the day's prayer button: asking to be led to a waiting believer while the day is gathering, and asking who to go to next the rest of the time.");
  let gathering = app_g_day_gathering_is();
  if (gathering) {
    let gather = g_prayer_gather();
    return gather;
  }
  let discern = g_prayer_discern();
  return discern;
}
