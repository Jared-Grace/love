import { app_g_day_state_property } from "./app_g_day_state_property.mjs";
import { null_is } from "./null_is.mjs";
import { not } from "./not.mjs";
export function app_g_day_discern_wanted_is() {
  "whether the prayer to be led is OFFERED on the tap-yourself menu: on every day walk, and never in the ordinary game.";
  "a day always has something next for it to name - somebody still to be reached, then a believer waiting to be gathered, then the water - so the day being on is the whole question.";
  "while gathering it is there for whoever cannot find the others, and nothing asks for it: every believer may be walked up to and gathered without it.";
  let talkable = app_g_day_state_property("talkable");
  let off = null_is(talkable);
  let wanted = not(off);
  return wanted;
}
