import { folder_user_path } from "./folder_user_path.mjs";
import { text_combine } from "./text_combine.mjs";
export function facebook_reading_posted_path() {
  "Where the record of read-aloud chapter videos already posted to facebook is kept, keyed by youtube title - outside the repo, because it is a fact about one account and not code.";
  let left = folder_user_path();
  let r = text_combine(left, "facebook-reading-posted.json");
  return r;
}
