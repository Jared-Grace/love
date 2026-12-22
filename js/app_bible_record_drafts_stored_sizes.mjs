import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_drafts_stored_sizes_progress } from "./app_bible_record_drafts_stored_sizes_progress.mjs";
import { noop } from "./noop.mjs";
export async function app_bible_record_drafts_stored_sizes(paths) {
  ("How big storage's copy of each of these videos is, in the order given - the same as ",
    fn_name("app_bible_record_drafts_stored_sizes_progress"),
    ", telling no one as it goes.");
  arguments_assert(arguments, 1);
  let answers = await app_bible_record_drafts_stored_sizes_progress(
    paths,
    noop,
  );
  return answers;
}
