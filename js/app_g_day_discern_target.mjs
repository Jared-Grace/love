import { fn_name } from "./fn_name.mjs";
import { app_g_day_discern_pool } from "./app_g_day_discern_pool.mjs";
import { app_g_day_gathering_is } from "./app_g_day_gathering_is.mjs";
import { app_g_day_gather_nearest } from "./app_g_day_gather_nearest.mjs";
import { app_g_day_water_choose } from "./app_g_day_water_choose.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { list_random_item } from "./list_random_item.mjs";
export function app_g_day_discern_target(g, player) {
  "what the day's prayer to be led names next - a PERSON while anybody is still to be reached, then the nearest BELIEVER still waiting to be gathered, and the WATER once they are all walking behind the player";
  "the three are asked in one place because each is the player asking to be led to whatever is next; that the last thing is a place rather than a person is the day ending, not a second kind of praying";
  ("being led to a believer is a help and never a rule, unlike the other person this names: what may be tapped and walked on while gathering is left alone by ",
    fn_name("app_g_day_travel_blocked_is"),
    " and ",
    fn_name("app_g_day_tap_action_if"));
  let pool = app_g_day_discern_pool();
  let anybody = list_empty_not_is(pool);
  if (anybody) {
    let person = list_random_item(pool);
    return person;
  }
  let gathering = app_g_day_gathering_is();
  if (gathering) {
    let believer = app_g_day_gather_nearest(g, player);
    return believer;
  }
  let water = app_g_day_water_choose(g, player);
  return water;
}
