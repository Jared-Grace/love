import { g_passage_reference } from "./g_passage_reference.mjs";
import { list_add } from "./list_add.mjs";
import { list_includes } from "./list_includes.mjs";
export function g_passages_combine(passages, more) {
  "Every passage of the first list, then every passage of the second whose citation the first does not already hold - one list with no citation twice.";
  "SAME CITATION IS SAME PASSAGE. Two lists built by different reads hold different objects for one passage, so they are told apart by how they are cited, which is the one spelling every other seam matches on.";
  let r = [];
  let cited = [];
  for (let passage of passages) {
    list_add(r, passage);
    let reference = g_passage_reference(passage);
    list_add(cited, reference);
  }
  for (let passage2 of more) {
    let reference2 = g_passage_reference(passage2);
    let already = list_includes(cited, reference2);
    if (already) {
      continue;
    }
    list_add(r, passage2);
    list_add(cited, reference2);
  }
  return r;
}
