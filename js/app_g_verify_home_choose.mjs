import { arguments_assert } from "./arguments_assert.mjs";
import { greater_than } from "./greater_than.mjs";
import { list_first } from "./list_first.mjs";
import { property_get } from "./property_get.mjs";
import { not_equal } from "./not_equal.mjs";
import { property_set } from "./property_set.mjs";
import { storage_session_specify_set } from "./storage_session_specify_set.mjs";
import { g_sermon_passage_verses_key } from "./g_sermon_passage_verses_key.mjs";
import { equal } from "./equal.mjs";
export function app_g_verify_home_choose({
  unreviewed,
  held,
  storage_key,
  passages,
  pending,
  open_passage,
  open_pending,
}) {
  "Which verse the verify page opens on its own once it has drawn the list: the first one written and not yet reviewed if that is news, otherwise the one chosen last time, otherwise the first.";
  "THE FIRST UNREVIEWED VERSE, NOT THE LATEST ONE WRITTEN. Passages are written ahead of review, so the newest one keeps changing while the reviewer works; jumping to it would pull them forward past verses they have not read. Approving a verse makes the next unreviewed one the news, so review walks forward one verse at a time.";
  "IT IS ONLY JUMPED TO ONCE. The keeper remembers which one it already jumped to, so a look-again a few seconds later does not drag the reader off whatever they moved to since.";
  arguments_assert(arguments, 1);
  let target = null;
  if (greater_than(unreviewed.length, 0)) {
    target = list_first(unreviewed);
  }
  let selected_key = property_get(held, "selected_key");
  let advanced_for = property_get(held, "advanced_for");
  let news = not_equal(target, null) && not_equal(target, advanced_for);
  if (news) {
    selected_key = target;
    property_set(held, "selected_key", target);
    storage_session_specify_set(storage_key, target);
    property_set(held, "advanced_for", target);
  }
  let initial = null;
  function passage_chosen(passage) {
    let left = g_sermon_passage_verses_key(passage);
    let same = equal(left, selected_key);
    if (same) {
      initial = passage;
    }
  }
  passages.forEach(passage_chosen);
  let found = not_equal(initial, null);
  if (found) {
    open_passage(initial);
    return;
  }
  let waiting = not_equal(pending, null) && equal(selected_key, pending);
  if (waiting) {
    open_pending(pending);
    return;
  }
  let first = list_first(passages);
  open_passage(first);
}
