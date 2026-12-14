import { fn_name } from "./fn_name.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_size } from "./list_size.mjs";
import { list_get } from "./list_get.mjs";
import { list_set } from "./list_set.mjs";
import { list_add } from "./list_add.mjs";
export async function list_map_pulled_async(list, lambda$item, limit) {
  "Asks the same question of every item, at most a fixed number at a time, handing the next item to whichever asking finishes first, and answers in the order the items were given";
  ("Pulled rather than grouped. ",
    fn_name("list_map_limited_async"),
    " starts a group, waits for the slowest of it, then starts the next - the right shape when the items cost about the same, and the wrong one when they do not: one dear item holds every other place idle until it is done. Here a place is filled again the moment it frees, so the whole run costs about the sum of the items over the number of places, plus at most the dearest one.");
  ("THE FIRST FAILURE STOPS THE HANDING OUT, and it is thrown only once every asking already started has finished. So no item is started after one has failed, and nothing this started is still running once it has answered - a caller that holds a browser or a file per item gets each of them back.");
  arguments_assert(arguments, 3);
  let answers = [];
  let next = 0;
  let size = list_size(list);
  let failed = false;
  let failure = null;
  async function place() {
    while (less_than(next, size) && not(failed)) {
      let index = next;
      next = next + 1;
      let item = list_get(list, index);
      try {
        let answer = await lambda$item(item);
        list_set(answers, index, answer);
      } catch (e) {
        if (not(failed)) {
          failed = true;
          failure = e;
        }
      }
    }
  }
  let places = [];
  for (let i = 0; less_than(i, limit); i++) {
    let item2 = place();
    list_add(places, item2);
  }
  await Promise.all(places);
  if (failed) {
    throw failure;
  }
  return answers;
}
