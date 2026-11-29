import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { ebible_languages_rows } from "./ebible_languages_rows.mjs";
import { function_new_getter_rewrite } from "./function_new_getter_rewrite.mjs";
import { function_literals_route_own } from "./function_literals_route_own.mjs";
export async function ebible_languages_more_rows_write(languages) {
  "Lays the given languages down as the generated half of the list, in the short form of three words each.";
  "Both writers come through here rather than each rendering the file its own way, because the file is read back by a single reader that expects one shape, and two renderers are two chances to lay it down differently.";
  let meaning = text_combine_multiple([
    "Every language eBible gives away on terms this repo may ship that the hand-written list does not already carry, one translation each, three words to a language: what it is called, the folder its chapters sit in, and its short code. Read back into whole records by ",
    fn_name("ebible_languages_from_rows"),
    " - an edit made here is thrown away the next time it is generated.",
  ]);
  let rows = ebible_languages_rows(languages);
  await function_new_getter_rewrite(
    fn_name("ebible_languages_more_rows"),
    meaning,
    rows,
  );
  ("The rows are plain words, so a folder a getter already holds is typed out again; routing it back afterwards keeps the duplicate gate green after every rerun, by ",
    fn_name("function_literals_route_own"),
    ".");
  await function_literals_route_own(fn_name("ebible_languages_more_rows"));
  let count = rows.length;
  let written = {
    count,
  };
  return written;
}
