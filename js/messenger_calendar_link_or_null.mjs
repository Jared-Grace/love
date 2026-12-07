import { messenger_calendar_link_code } from "./messenger_calendar_link_code.mjs";
import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { facebook_messenger_profiles_file } from "./facebook_messenger_profiles_file.mjs";
import { file_exists } from "./file_exists.mjs";
import { not } from "./not.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { equal } from "./equal.mjs";
export async function messenger_calendar_link_or_null(thread_id) {
  "$plain thread_id";
  arguments_assert(arguments, 1);
  ("The booking link already made for whoever conversation number thread_id is with, or nothing when none has been made yet. It only reads; making one is ",
    fn_name("calendar_invite_messenger_chat"),
    "'s job, because that writes to the live calendar.");
  let profiles_file = facebook_messenger_profiles_file();
  let present = await file_exists(profiles_file);
  if (not(present)) {
    return null;
  }
  let profiles = await file_read_json(profiles_file);
  let kept = property_get_or_null(profiles, thread_id);
  if (not(kept)) {
    return null;
  }
  let link = property_get_or_null(kept, messenger_calendar_link_code());
  let b = equal(typeof link, "string");
  if (not(b) || equal(link, "")) {
    return null;
  }
  return link;
}
