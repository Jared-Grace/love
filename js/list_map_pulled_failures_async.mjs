import { arguments_assert } from "./arguments_assert.mjs";
import { list_size } from "./list_size.mjs";
import { list_add } from "./list_add.mjs";
import { list_map_pulled_async } from "./list_map_pulled_async.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
export async function list_map_pulled_failures_async(
  list,
  lambda$item,
  limit,
  tries,
  failures_max,
) {
  "Asks the same question of every item, at most a fixed number at a time, and carries on past the ones that fail, handing back every failure together at the end";
  "An item that fails is asked again until it has been asked tries times, and only then counted as a failure. One that failed and then answered is named apart, under retried, with what went wrong before it answered, so a passing trouble is neither called a failure nor lost.";
  "Once failures_max items have failed no new item is started, and the ones never started are named under untried. That many failing together is usually one cause standing behind all of them, and asking the rest would only say it again.";
  arguments_assert(arguments, 5);
  let failures = [];
  let retried = [];
  let untried = [];
  async function item_ask(item) {
    let a = list_size(failures);
    let stopped = greater_than_equal(a, failures_max);
    if (stopped) {
      list_add(untried, item);
      return null;
    }
    let errors = [];
    while (less_than(list_size(errors), tries)) {
      try {
        let answer = await lambda$item(item);
        let a2 = list_size(errors);
        let again = greater_than(a2, 0);
        if (again) {
          list_add(retried, {
            item,
            errors,
          });
        }
        return answer;
      } catch (e) {
        let message = String(e);
        list_add(errors, message);
      }
    }
    list_add(failures, {
      item,
      errors,
    });
    return null;
  }
  let answers = await list_map_pulled_async(list, item_ask, limit);
  let r = {
    answers,
    failures,
    retried,
    untried,
  };
  return r;
}
