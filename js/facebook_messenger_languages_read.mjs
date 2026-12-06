import { fn_name } from "./fn_name.mjs";
import { facebook_messenger_list_languages_read } from "./facebook_messenger_list_languages_read.mjs";
import { facebook_messenger_profile_languages_read } from "./facebook_messenger_profile_languages_read.mjs";
export async function facebook_messenger_languages_read(thread_id) {
  "$plain thread_id";
  "Opens messenger conversation number thread_id, scrolls up until a message you sent names the languages its passage was in - a next-passage link, or the reply app's ending like ur,en,original - and keeps those languages as that person's, in the private profiles file. Answers the newest link and the languages, or null for both when none of yours names any.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  ("★ THE LAST PASSAGE SENT IS THE CHOICE: the newest message of yours that names languages says what this person reads in now - which of the two ways it names them is read by `$fn ",
    fn_name("facebook_messenger_languages_last"),
    "`.");
  ("★ NOTHING IS KEPT WHEN NONE IS FOUND: no passage is not a choice of no languages, so whatever was kept before stays.");
  ("★ THE PROFILE IS THE WAY IN WHEN THE CHAT LIST FAILS: on 2026-12-06 the list loaded only about 16 chats, an older conversation's ending was never read, and the human saw ur,pa,en,original there. The profile's Message button reached it at once - see `$fn ",
    fn_name("facebook_messenger_profile_languages_read"),
    "`. It runs only after the chat list's browser has closed, because the page profile takes one browser at a time.");
  let listed = await facebook_messenger_list_languages_read(thread_id);
  if (listed.found) {
    return listed;
  }
  let r = await facebook_messenger_profile_languages_read(thread_id);
  return r;
}
