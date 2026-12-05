import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_video_record } from "./youtube_video_record.mjs";
export async function youtube_video_record_reading_video(video_id) {
  "$plain video_id";
  "Reads one video's record on the Jewish Bible Reading channel, speaking as that channel, so a private or scheduled video shows its status and publishAt.";
  "★ IT SPEAKS AS THE READING CHANNEL. The plain reader uses the lyric channel's permission, which cannot see a private video on the reading channel.";
  arguments_assert(arguments, 1);
  let channel_id = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(channel_id);
  let r = await youtube_video_record(video_id);
  return r;
}
