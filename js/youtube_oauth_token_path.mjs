import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { global_function_property_exists } from "./global_function_property_exists.mjs";
import { global_function_property_get } from "./global_function_property_get.mjs";
import { folder_secret_join_json } from "./folder_secret_join_json.mjs";
export function youtube_oauth_token_path() {
  "Where the permission to edit the channel is kept once it has been given.";
  "It sits beside the sign-in it was bought with, outside every repo, for the same reason that one does: this repo is public and its commands sweep the whole working folder without being told what is in it. A token is a live key to the channel, so it is treated as one.";
  ("★ ONE FILE PER CHANNEL. With no channel said for this run it is the first file, which holds the lyric channel's permission and always has; once $fn ",
    fn_name("youtube_oauth_channel_use"),
    " has named a channel, the file is named after that channel.");
  arguments_assert(arguments, 0);
  let name = "youtube_token";
  let said = global_function_property_exists(
    youtube_oauth_token_path,
    "channel",
  );
  if (said) {
    let channel_id = global_function_property_get(
      youtube_oauth_token_path,
      "channel",
    );
    name = name + "_" + channel_id;
  }
  let file_path = folder_secret_join_json(name);
  return file_path;
}
