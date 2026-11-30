import { property_get } from "./property_get.mjs";
import { list_first_property } from "./list_first_property.mjs";
import { list_size } from "./list_size.mjs";
import { app_learn_js_review_seed_from_items } from "./app_learn_js_review_seed_from_items.mjs";
import { app_learn_js_review_seed_inputs_add } from "./app_learn_js_review_seed_inputs_add.mjs";
import { list_get } from "./list_get.mjs";
import { range } from "./range.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_shuffle_take } from "./list_shuffle_take.mjs";
import { list_map } from "./list_map.mjs";
import { list_map_concat_multiple } from "./list_map_concat_multiple.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
export function app_learn_js_review_seeds_gather(lessons, kind_is) {
  "for each lesson, two quiz kinds kind_is accepts, picked at random, and one random batch item of it, as a JSON-safe seed {lesson_id, kind_index, question, answer}; concatenated and shuffled so a review can be persisted and resumed";
  "The kinds are filtered as positions rather than the list being narrowed, because a seed is rebuilt by its position among all of the lesson's kinds.";
  function each_lesson(lesson) {
    let lesson_id = property_get(lesson, "id");
    let batch = property_get(lesson, "batch");
    let items = batch();
    let kinds = list_first_property(items, "exercises");
    let kind_count = list_size(kinds);
    function each_kind(kind_index) {
      let seed = app_learn_js_review_seed_from_items(
        lesson_id,
        kind_index,
        items,
      );
      app_learn_js_review_seed_inputs_add(lesson, seed);
      return seed;
    }
    function kind_asked(kind_index) {
      let kind = list_get(kinds, kind_index);
      let asked = kind_is(kind);
      return asked;
    }
    let positions = range(kind_count);
    let asked_positions = list_filter(positions, kind_asked);
    ("2026-11-29, at the human's asking: one kind per lesson, picked at random, rather than every kind - review 450 covered 25 lessons and asked about 125 questions, some stepping a whole loop through, and took a walk over 4000 presses. Every lesson still comes up; a kind missed here can come up in the next review, and a question got wrong still comes back as two fresh copies of the same kind. Milestones gather here too, so they shorten the same way. Not picked: leaving stepping out of reviews, which could leave stepping hardly reviewed at all; shortening only fizz buzz, which leaves the other long lessons as they are");
    ("2026-11-30, at the human's asking: two kinds per lesson rather than one, now that a review leaves out the long kinds and every question left is short - so each lesson is seen from two sides, often code to what it writes out and back. A lesson with only one kind asked gives one; none is asked twice to make up two. Not picked: every kind asked, which makes a review of 25 lessons about 75 questions");
    ("A lesson none of whose kinds is asked still gives two of any kind, so every lesson in the range still comes up. A milestone hands in only lessons that have its kind, so this changes nothing there. Such a question is not kept when a half-done review is resumed, since resuming asks kind_is again - one question fewer, never a throw");
    let none_asked = list_empty_is(asked_positions);
    if (none_asked) {
      asked_positions = positions;
    }
    let picked = list_shuffle_take(asked_positions, 2);
    let per_kind = list_map(picked, each_kind);
    return per_kind;
  }
  let all = list_map_concat_multiple(lessons, each_lesson);
  list_shuffle(all);
  return all;
}
