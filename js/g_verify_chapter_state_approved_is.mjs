import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
export function g_verify_chapter_state_approved_is(chapter_state) {
  arguments_assert(arguments, 1);
  ("Whether a chapter is finished in review: every passage written, at least one written, and none left that the reviewer has not approved. Read off the answer the chapter's standing gives, so the page moving on to the next chapter and the green in the choosers say finished about the same chapters.");
  let latest_key = property_get(chapter_state, "latest");
  let left = property_get(chapter_state, "action");
  let unreviewed = property_get(chapter_state, "unreviewed");
  let r =
    equal(left, "done") &&
    not_equal(latest_key, null) &&
    equal(unreviewed.length, 0);
  return r;
}
