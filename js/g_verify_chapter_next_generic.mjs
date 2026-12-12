import { list_map } from "./list_map.mjs";
import { g_sermon_passage_verses_key } from "./g_sermon_passage_verses_key.mjs";
import { property_list_map } from "./property_list_map.mjs";
import { property_get } from "./property_get.mjs";
import { g_verify_approved_keys_from } from "./g_verify_approved_keys_from.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { list_filter } from "./list_filter.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
('"Where does this chapter stand?" for any approval-gated content kind. The three');
("getters are what differs per kind: the ordered passage list, the authored store,");
("and the approval store.");
("WRITING NO LONGER WAITS FOR REVIEW. The next passage is offered as soon as the one before it is written, so passages are written ahead of the reviewer, and review is told apart by the approved list rather than by holding the writer back: approved_keys is every passage the human has approved, and unreviewed is every passage written but not yet approved, in order.");
export async function g_verify_chapter_next_generic(
  chapter_code,
  passages_get,
  written_get,
  approval_get,
) {
  let list = await passages_get(chapter_code);
  let ordered = list_map(list, g_sermon_passage_verses_key);
  let object = await written_get(chapter_code);
  let written = property_list_map(
    object,
    "passages",
    g_sermon_passage_verses_key,
  );
  let object2 = await approval_get(chapter_code);
  let approved = String(property_get(object2, "approved") || "");
  let approved_keys = g_verify_approved_keys_from(object2, ordered);
  function unreviewed_is(k) {
    let r0 = list_includes(written, k) && not(list_includes(approved_keys, k));
    return r0;
  }
  let unreviewed = list_filter(ordered, unreviewed_is);
  let latest_index = -1;
  function note_written(k, i) {
    if (list_includes(written, k)) {
      latest_index = i;
    }
  }
  ordered.forEach(note_written);
  let latest = greater_than_equal(latest_index, 0)
    ? ordered[latest_index]
    : null;
  let b = subtract(ordered.length, 1);
  let next = less_than(latest_index, b) ? ordered[latest_index + 1] : null;
  let action = null;
  let b2 = subtract(ordered.length, 1);
  if (greater_than_equal(latest_index, b2)) {
    action = "done";
  } else action = "write:" + ordered[latest_index + 1];
  let r = {
    chapter: chapter_code,
    approved,
    approved_keys,
    unreviewed,
    latest,
    next,
    action,
  };
  return r;
}
