import { arguments_assert } from "./arguments_assert.mjs";
import { html_hash_symbol } from "./html_hash_symbol.mjs";
import { text_split_first } from "./text_split_first.mjs";
import { text_prefix_without_inner } from "./text_prefix_without_inner.mjs";
import { hash_text_object } from "./hash_text_object.mjs";
export function url_hash_object(url) {
  "$plain url";
  "A whole address's hash end read apart into the words it names and what it says for each, the same way a page here reads its own; an address with no hash mark names nothing.";
  "It takes the whole address because that is what a browser test holds - page.url() - so the cut at the first hash mark is made once here rather than spelled again at each place a test reads one.";
  arguments_assert(arguments, 1);
  let symbol = html_hash_symbol();
  let before = text_split_first(url, symbol);
  let hash_url = text_prefix_without_inner(url, before);
  let hash = hash_text_object(hash_url);
  return hash;
}
