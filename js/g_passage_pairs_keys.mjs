import { arguments_assert } from "./arguments_assert.mjs";
import { list_size } from "./list_size.mjs";
import { list_get } from "./list_get.mjs";
import { list_join } from "./list_join.mjs";
import { list_add } from "./list_add.mjs";
import { less_than } from "./less_than.mjs";
export function g_passage_pairs_keys(references) {
  "Every two of a chapter's citations once, earlier one first, joined by a bar: the keys a chapter's passage distances are kept under.";
  "ONE SPELLING OF THE KEY, because the writer checks a draft against these keys and every reader looks a pair up by them; two spellings would let a pair be written under one and looked for under the other, and a lookup that finds nothing must never be mistaken for a pair judged far apart.";
  arguments_assert(arguments, 1);
  let keys = [];
  let count = list_size(references);
  for (let i = 0; less_than(i, count); i++) {
    for (let j = i + 1; less_than(j, count); j++) {
      let item = list_get(references, i);
      let item2 = list_get(references, j);
      let item3 = list_join([item, item2], "|");
      list_add(keys, item3);
    }
  }
  return keys;
}
