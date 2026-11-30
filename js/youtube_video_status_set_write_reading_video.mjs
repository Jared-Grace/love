import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_video_status_set_write } from "./youtube_video_status_set_write.mjs";
export async function youtube_video_status_set_write_reading_video(
  video_id,
  property_name,
  value,
) {
  "$plain video_id";
  "$plain property_name";
  "$plain value";
  ("Changes one status setting of a video on the Jewish Bible Reading channel, speaking as that channel, through $fn ",
    fn_name("youtube_video_status_set_write"),
    ".");
  ("do NOT grant, for the reason $fn ",
    fn_name("youtube_video_status_set_write"),
    " gives: one call can make a video public.");
  ("★ IT SPEAKS AS THE READING CHANNEL. The plain setter uses the lyric channel's permission, which cannot change a video on the reading channel.");
  arguments_assert(arguments, 3);
  let channel_id = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(channel_id);
  let r = await youtube_video_status_set_write(video_id, property_name, value);
  return r;
}
