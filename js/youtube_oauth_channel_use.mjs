import { arguments_assert } from "./arguments_assert.mjs";
import { global_function_property_set } from "./global_function_property_set.mjs";
import { youtube_oauth_token_path } from "./youtube_oauth_token_path.mjs";
export function youtube_oauth_channel_use(channel_id) {
  "$plain channel_id";
  "From here on in this run, every youtube call speaks as channel channel_id: its permission is kept in its own file, beside the first one.";
  "★ A SIGN-IN SPEAKS FOR ONE CHANNEL. The human owns more than one channel, and a permission given on the consent page is for the one channel picked there; the first file holds the lyric channel's. So a second channel needs a second file, and every call already written - title, words, private or public, delete - reaches it unchanged once this has been said.";
  "★ SAID ONCE AT THE TOP OF A COMMAND, BY A WRAPPER THAT NAMES ITS CHANNEL. A token for one channel cannot change another channel's video - youtube refuses it - so a wrapper that said the wrong channel fails loudly rather than editing the wrong video.";
  arguments_assert(arguments, 1);
  global_function_property_set(youtube_oauth_token_path, "channel", channel_id);
}
