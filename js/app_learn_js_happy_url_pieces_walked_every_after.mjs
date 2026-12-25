import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_happy_url_pieces_walked } from "./app_learn_js_happy_url_pieces_walked.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_happy_walk_browsers } from "./app_learn_js_happy_walk_browsers.mjs";
import { list_map_pulled_failures_async } from "./list_map_pulled_failures_async.mjs";
import { list_empty_is_assert_json } from "./list_empty_is_assert_json.mjs";
export async function app_learn_js_happy_url_pieces_walked_every_after(
  url,
  page_prepare,
  pieces,
  piece_after,
) {
  "$plain url";
  "click through every piece of the code course at a given address as somebody who gets every question right, carrying on past a piece that fails, handing each piece that walked to its end to a step of the caller's as soon as it does, and say at the end every piece that did not - throwing if there was one";
  "For a course people are already being served, where the useful answer is the whole list of what is broken. Before a send one broken lesson is enough to refuse, so that walk stops at its first.";
  "2026-12-18, at the human's asking. A piece that fails is walked once more before it is called broken, because a dropped connection looks the same as a lesson that throws. Ten broken pieces stop the walk, because that many together is usually the site or the connection.";
  "2026-12-25: the step after each piece is what lets a walk that stops part way - the course is long enough to use up a whole day's allowance - be picked up again without being told where. It is handed the piece's answer the moment that piece is done, because the pieces run side by side and finish in no fixed order, so the end of the walk is too late to learn which of them finished.";
  arguments_assert(arguments, 4);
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
    await piece_after(answer);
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
