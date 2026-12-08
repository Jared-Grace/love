import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_size_browser_or_null } from "./firebase_size_browser_or_null.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { list_map_limited_async } from "./list_map_limited_async.mjs";
export async function app_bible_record_drafts_stored_sizes(paths) {
  "How big storage's copy of each of these videos is, in the order given: { stored } for each, stored being null when there is no copy, or null in place of the whole answer when asking about it failed.";
  "TEN ASKED AT A TIME (human 2026-12-08: check the already-backed-up videos faster). Each question is a short wait on storage, so asked one after another 351 videos were 351 waits in a row; storage cannot hand over every size in one answer, because its list of a folder carries only the names. REJECTED: the phone remembering which videos it already found backed up, never asking again - faster still, but a copy deleted from storage would then never be sent again.";
  arguments_assert(arguments, 1);
  async function ask(path) {
    async function size() {
      let stored = await firebase_size_browser_or_null(path);
      let r = {
        stored,
      };
      return r;
    }
    let answer = await catch_null_async(size);
    return answer;
  }
  let answers = await list_map_limited_async(paths, ask, 10);
  return answers;
}
