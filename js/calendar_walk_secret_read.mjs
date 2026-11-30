import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { file_read } from "./file_read.mjs";
import { calendar_walk_secret_path } from "./calendar_walk_secret_path.mjs";
export async function calendar_walk_secret_read() {
  arguments_assert(arguments, 0);
  ("The calendar walk secret, read from the private folder; see ",
    fn_name("calendar_walk_secret_path"),
    ". Throws if it was never made - calendar_walk_secret_put makes it and hands it to the live server.");
  let file_path = calendar_walk_secret_path();
  let text = await file_read(file_path);
  let r = text.trim();
  return r;
}
