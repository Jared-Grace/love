import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { assert_json } from "./assert_json.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_video_record } from "./youtube_video_record.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { equal } from "./equal.mjs";
import { youtube_video_described_write } from "./youtube_video_described_write.mjs";
export async function youtube_video_described_write_private_reading_video(
  video_id,
  file_path,
) {
  "$plain video_id";
  "$plain file_path";
  "Gives a reading video that is still private the title and description written beside its film, speaking as the Jewish Bible Reading channel.";
  ("★ IT WRITES ONLY ON A PRIVATE VIDEO OF THE READING CHANNEL, the same bar as $fn ",
    fn_name("youtube_video_described_write_private_lyric_video"),
    ": the video's record is read first, and one that is not private, or is on another channel, is refused before anything is written.");
  arguments_assert(arguments, 2);
  let film = text_ends_with(file_path, ".mp4");
  assert_json(film, {
    hint: "only the words beside an .mp4 are written",
    file_path,
  });
  let right = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(right);
  let record = await youtube_video_record(video_id);
  let privacy = property_path_get_2(record, "status", "privacyStatus");
  let b = equal(privacy, "private");
  assert_json(b, {
    hint: "only a private video is written to; a video anyone can see asks a person first",
    video_id,
    privacy,
  });
  let channel_id = property_path_get_2(record, "snippet", "channelId");
  let b2 = equal(channel_id, right);
  assert_json(b2, {
    hint: "only a video on the reading channel is written to",
    video_id,
    channel_id,
  });
  let described = await youtube_video_described_write(video_id, file_path);
  return described;
}
