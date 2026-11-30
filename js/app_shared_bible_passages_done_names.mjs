import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_passages_done_key } from "./app_shared_bible_passages_done_key.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { null_is } from "./null_is.mjs";
export async function app_shared_bible_passages_done_names(context) {
  "The names of every finished passage, as the app's own function hands them over, or none when the app files no such function.";
  arguments_assert(arguments, 1);
  let key = app_shared_bible_passages_done_key();
  let done = property_get_or_null(context, key);
  if (null_is(done)) {
    let r = [];
    return r;
  }
  let names = await done();
  return names;
}
