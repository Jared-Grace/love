import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_day_state } from "./app_g_day_state.mjs";
import { property_get } from "./property_get.mjs";
import { property_list_empty_is } from "./property_list_empty_is.mjs";
import { null_is } from "./null_is.mjs";
import { not } from "./not.mjs";
export function app_g_day_gathering_is() {
  arguments_assert(arguments, 0);
  ("Whether the day has come to gathering: everybody chosen for today has been reached, and somebody who believed today is still standing where they believed, waiting to be walked to the water.");
  ("False on the ordinary game, while somebody is still to be reached, and once the last believer is in the line.");
  let state = app_g_day_state();
  let talkable = property_get(state, "talkable");
  let off = null_is(talkable);
  if (off) {
    return false;
  }
  let reached = property_list_empty_is(state, "talkable");
  let gathered = property_list_empty_is(state, "converts");
  let gathering = reached && not(gathered);
  return gathering;
}
