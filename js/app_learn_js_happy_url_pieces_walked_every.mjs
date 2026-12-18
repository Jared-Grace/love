import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_happy_url_pieces_walked } from "./app_learn_js_happy_url_pieces_walked.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_happy_walk_browsers } from "./app_learn_js_happy_walk_browsers.mjs";
import { list_map_pulled_failures_async } from "./list_map_pulled_failures_async.mjs";
import { list_empty_is_assert_json } from "./list_empty_is_assert_json.mjs";
export async function app_learn_js_happy_url_pieces_walked_every(
  url,
  page_prepare,
  pieces,
) {
  "$plain url";
  "click through every piece of the code course at a given address as somebody who gets every question right, carrying on past a piece that fails, and say at the end every piece that did - throwing if there was one";
  "For a course people are already being served, where the useful answer is the whole list of what is broken. Before a send one broken lesson is enough to refuse, so that walk stops at its first.";
  "2026-12-18, at the human's asking. A piece that fails is walked once more before it is called broken, because a dropped connection looks the same as a lesson that throws. Ten broken pieces stop the walk, because that many together is usually the site or the connection.";
  arguments_assert(arguments, 3);
  async function piece_walked(piece) {
    let pieces_one = [piece];
    let walked = await app_learn_js_happy_url_pieces_walked(
      url,
      page_prepare,
      pieces_one,
    );
    let steps = property_get(walked, "steps");
    let lesson_id = property_get(piece, "lesson_id");
    let answer = {
      lesson_id,
      steps,
    };
    return answer;
  }
  let browsers = app_learn_js_happy_walk_browsers();
  let tries = 2;
  let failures_max = 10;
  let every = await list_map_pulled_failures_async(
    pieces,
    piece_walked,
    browsers,
    tries,
    failures_max,
  );
  let failures = property_get(every, "failures");
  let retried = property_get(every, "retried");
  let untried = property_get(every, "untried");
  list_empty_is_assert_json(failures, {
    retried,
    untried,
    hint: "these lessons could not be walked to their end, twice each. A lesson under untried was never started, because the walk gave up after ten failures - look at the site and the connection first",
  });
  let lessons = property_get(every, "answers");
  let r = {
    lessons,
    retried,
  };
  return r;
}
