import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_happy_lesson_steps_max } from "./app_learn_js_happy_lesson_steps_max.mjs";
import { app_learn_js_happy_walk_browsers } from "./app_learn_js_happy_walk_browsers.mjs";
import { app_learn_js_lesson_hash_key } from "./app_learn_js_lesson_hash_key.mjs";
import { app_learn_js_hash_complete_key } from "./app_learn_js_hash_complete_key.mjs";
import { app_learn_js_hash_complete_before_word } from "./app_learn_js_hash_complete_before_word.mjs";
import { html_hash_symbol } from "./html_hash_symbol.mjs";
import { text_split_first } from "./text_split_first.mjs";
import { url_hash_object } from "./url_hash_object.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { property_get } from "./property_get.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { hash_to_url } from "./hash_to_url.mjs";
import { text_combine } from "./text_combine.mjs";
import { null_is } from "./null_is.mjs";
import { log } from "./log.mjs";
import { page_route_fonts_google_cached } from "./page_route_fonts_google_cached.mjs";
import { phone_test_width } from "./phone_test_width.mjs";
import { phone_test_height } from "./phone_test_height.mjs";
import { playwright_happy_walk_until } from "./playwright_happy_walk_until.mjs";
import { assert_json } from "./assert_json.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
import { list_take_last } from "./list_take_last.mjs";
import { list_first } from "./list_first.mjs";
import { list_size } from "./list_size.mjs";
import { list_map_pulled_async } from "./list_map_pulled_async.mjs";
import { list_flat } from "./list_flat.mjs";
import { app_learn_js_happy_trail_assert } from "./app_learn_js_happy_trail_assert.mjs";
import { multiply } from "./multiply.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export async function app_learn_js_happy_url_pieces_walked_minutes(
  url,
  page_prepare,
  pieces,
  minutes_max,
) {
  "$plain url";
  "click through the code course at a given address as somebody who gets every question right, in pieces walked side by side, each in a browser of its own - every piece a lesson to start at and the lesson to stop at, read off the address the course is showing - with the page handed to page_prepare first, before it is opened, and the trails joined in the order the pieces were given; a piece still walking after minutes_max minutes is called frozen";
  "A piece with no lesson to start at starts in an empty browser at the address as given, which is the FIRST-TIME path, the one every learner takes. A piece with one starts at a link that marks every lesson before it finished, the same link a lesson walked by itself is opened at. A piece with no lesson to stop at walks to the note that says there are no more lessons.";
  "2026-12-13: walked in one browser, the public course took its whole allowance of 62160 presses in nineteen hours and stopped at lesson 438 of 674, still moving forward. Lessons that step a program through a loop cost five to seven hundred presses each, and the course had come to be mostly made of the time those take. Shared out, the walk costs about the sum of its lessons over the number of browsers.";
  "A PIECE STOPS AT THE ADDRESS, before pressing anything there, so the screen it stops at is the first screen the next piece walks. The review that stands after a lesson keeps that lesson's name in the address, so it is walked by the piece before it - and the link the next piece starts at marks it done, so it is walked once.";
  "Each piece is held to the allowance for one lesson rather than to the whole course's: a lesson walked by itself has nothing around it to borrow from, and a piece going round in a circle should be called that within the hour, not after the whole course's allowance.";
  "THE FIRST PIECE TO FAIL STOPS THE REST at their next press, and nothing new is started, so a red walk says why within one lesson of where it went wrong rather than once everything else has been walked.";
  "A FROZEN PAGE IS CAUGHT BY THE CLOCK, NOT THE PRESSES. 2026-12-28: a page in a loop that never ended held the walk before a deploy for fourteen hours, because the press it was on never finished and so never counted. When the minutes run out the browser is closed, which ends the wait the walk is stuck in, and the piece fails naming its lesson.";
  arguments_assert(arguments, 4);
  let steps_max = app_learn_js_happy_lesson_steps_max();
  let browsers = app_learn_js_happy_walk_browsers();
  let lesson_key = app_learn_js_lesson_hash_key();
  let complete = app_learn_js_hash_complete_key();
  let before = app_learn_js_hash_complete_before_word();
  let symbol = html_hash_symbol();
  let bare = text_split_first(url, symbol);
  let tail_size = 12;
  let aborted = false;
  let left = multiply(minutes_max, 60);
  let milliseconds_max = multiply(left, 1000);
  function lesson_of(address) {
    let hash = url_hash_object(address);
    let at = property_get_or_null(hash, lesson_key);
    return at;
  }
  async function piece_walk(piece) {
    let lesson_id = property_get(piece, "lesson_id");
    let until_id = property_get(piece, "until_id");
    let start = url;
    let linked = null_not_is(lesson_id);
    if (linked) {
      let hash = {
        [complete]: before,
        [lesson_key]: lesson_id,
      };
      let hash_url = hash_to_url(hash);
      start = text_combine(bare, hash_url);
    }
    let to_end = null_is(until_id);
    log(app_learn_js_happy_url_pieces_walked_minutes.name, {
      starting: lesson_id,
      until_id,
    });
    let piece_walked = null;
    let frozen = false;
    let address_last = null;
    async function on_page(page) {
      "the walk is taken on a screen the size of a phone, because a phone is what the course is held on - and the walk measures every screen it reaches, so a part too wide for a phone is caught there rather than by a learner scrolling sideways";
      function time_up() {
        frozen = true;
        address_last = page.url();
        let browser = page.context().browser();
        function ignored() {}
        browser.close().catch(ignored);
      }
      let timer = setTimeout(time_up, milliseconds_max);
      try {
        await page_prepare(page);
        ("2026-12-26: the fonts are fetched once for the whole walk rather than by every lesson's empty browser - three walks stopped at about lesson 430 with pages that never finished opening");
        await page_route_fonts_google_cached(page);
        await page.goto(start);
        let size = {
          width: phone_test_width(),
          height: phone_test_height(),
        };
        await page.setViewportSize(size);
        function stop() {
          if (aborted) {
            return true;
          }
          if (to_end) {
            return false;
          }
          let address = page.url();
          let at = lesson_of(address);
          let arrived = equal(at, until_id);
          return arrived;
        }
        piece_walked = await playwright_happy_walk_until(page, steps_max, stop);
      } catch (e) {
        if (not(frozen)) {
          throw e;
        }
      } finally {
        clearTimeout(timer);
      }
      let b3 = not(frozen);
      assert_json(b3, {
        lesson_id,
        until_id,
        minutes_max,
        address_last,
        hint: "this piece was still walking when its minutes ran out - most likely the page went into a loop that never ends, so the press it was on never finished. Open the address it was last at and see whether the page answers",
      });
    }
    ("The page is prepared before it is opened, not after: a route laid down once the first address has loaded would let that whole first load come from the wrong place.");
    await playwright_test_blank(on_page);
    let piece_trail = property_get(piece_walked, "trail");
    if (aborted) {
      return piece_trail;
    }
    let ended = property_get(piece_walked, "ended");
    let stopped = property_get(piece_walked, "stopped");
    let tail = list_take_last(piece_trail, tail_size);
    let reached = stopped || ended;
    assert_json(reached, {
      lesson_id,
      until_id,
      steps_max,
      tail,
      hint: "this piece took its whole allowance of presses without reaching where it stops - either the lesson is dearer than the dearest one measured, or a screen leads back to itself and the walk is going round in a circle, or the lesson it stops at is not the one this course opens next",
    });
    if (not(to_end)) {
      let b = not(ended);
      assert_json(b, {
        lesson_id,
        until_id,
        tail,
        hint: "this piece reached the end of the course without ever opening the lesson it stops at - so the pieces were cut in an order the course being walked does not have. The lessons are read off this folder and the course off the build being walked, so the two are likely from different commits",
      });
    }
    if (linked) {
      let first = list_first(piece_trail);
      let first_url = property_get(first, "url");
      let first_at = lesson_of(first_url);
      let b2 = equal(first_at, lesson_id);
      assert_json(b2, {
        lesson_id,
        first_url,
        hint: "the link to this lesson opened somewhere else, so the build being walked does not show it - the lessons are read off this folder and the course off the build being walked, so the two are likely from different commits",
      });
    }
    log(app_learn_js_happy_url_pieces_walked_minutes.name, {
      walked: lesson_id,
      until_id,
      steps: list_size(piece_trail),
    });
    return piece_trail;
  }
  async function piece_walk_guarded(piece) {
    try {
      let guarded_trail = await piece_walk(piece);
      return guarded_trail;
    } catch (e) {
      aborted = true;
      throw e;
    }
  }
  let trails = await list_map_pulled_async(
    pieces,
    piece_walk_guarded,
    browsers,
  );
  let trail = list_flat(trails);
  app_learn_js_happy_trail_assert(trail);
  let walked = {
    steps: list_size(trail),
    trail,
  };
  return walked;
}
