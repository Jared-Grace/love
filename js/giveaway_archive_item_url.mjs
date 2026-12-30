import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function giveaway_archive_item_url(identifier) {
  arguments_assert(arguments, 1);
  ("$plain identifier");
  ("The page one archive.org box is shown at, where every file in it can be downloaded.");
  ("The identifier is left exactly as it is, for the reason $fn ",
    fn_name("giveaway_archive_file_url"),
    " gives: it holds only letters, digits and an underscore.");
  let r = "https://archive.org/details/" + identifier;
  return r;
}
