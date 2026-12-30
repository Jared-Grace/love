import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_day_state_property } from "./app_g_day_state_property.mjs";
import { g_distance_walk } from "./g_distance_walk.mjs";
import { list_copy } from "./list_copy.mjs";
import { list_first } from "./list_first.mjs";
import { list_sort_number_mapper } from "./list_sort_number_mapper.mjs";
export function app_g_day_gather_nearest(g, player) {
  arguments_assert(arguments, 2);
  ("The believer waiting to be gathered who is the fewest steps from the player.");
  ("The nearest rather than any of them, because all of them are to be gathered and the order means nothing: a guide that led past one believer to reach another would only make the walk longer.");
  let converts = app_g_day_state_property("converts");
  ("a copy, because sorting rearranges the list it is given and this one belongs to the day");
  let waiting = list_copy(converts);
  function steps(npc) {
    let distance = g_distance_walk(g, player, npc);
    return distance;
  }
  list_sort_number_mapper(waiting, steps);
  let nearest = list_first(waiting);
  return nearest;
}
