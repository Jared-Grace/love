import { arguments_assert } from "./arguments_assert.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { undefined_is } from "./undefined_is.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { list_join } from "./list_join.mjs";
import { not } from "./not.mjs";
export function error_text_with_causes(e) {
  arguments_assert(arguments, 1);
  ("$plain e");
  ("Writes an error out as text together with every cause it carries, each after the one it explains.");
  ("A failed network ask says only 'fetch failed' at its top and keeps the real reason - a refused connection, a timeout, a reset - one level down, under cause. Writing out the top alone throws away the one part that says what to do next.");
  let parts = [];
  let seen = [];
  let here = e;
  while (
    null_not_is(here) &&
    not(undefined_is(here)) &&
    not(list_includes(seen, here))
  ) {
    list_add(seen, here);
    let item = String(here);
    list_add(parts, item);
    here = here.cause;
  }
  let text = list_join(parts, " <- ");
  return text;
}
