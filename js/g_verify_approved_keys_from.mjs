import { arguments_assert } from "./arguments_assert.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { list_is } from "./list_is.mjs";
import { add } from "./add.mjs";
import { list_slice } from "./list_slice.mjs";
export function g_verify_approved_keys_from(approval, ordered) {
  "Every passage key the reviewer has approved in one chapter, given the chapter's stored approval and its passage keys in order.";
  "A chapter approved since approvals became a list carries the list itself, and that list is the answer.";
  "AN OLDER CHAPTER CARRIES ONLY ONE KEY, the last one approved. Back then no passage was written until the one before it was approved, so that one key meant every passage up to and including it had been reviewed - and that is how it is read here.";
  arguments_assert(arguments, 2);
  let listed = property_get_or_null(approval, "approved_keys");
  if (list_is(listed)) {
    return listed;
  }
  let last = String(property_get_or_null(approval, "approved") || "");
  let index = ordered.indexOf(last);
  let index_b = add(index, 1);
  let keys = list_slice(ordered, 0, index_b);
  return keys;
}
