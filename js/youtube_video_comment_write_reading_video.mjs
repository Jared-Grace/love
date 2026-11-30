import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_video_record } from "./youtube_video_record.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { equal } from "./equal.mjs";
import { assert_json } from "./assert_json.mjs";
import { app_bible_record_video_comment_text } from "./app_bible_record_video_comment_text.mjs";
import { youtube_api_post } from "./youtube_api_post.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
export async function youtube_video_comment_write_reading_video(video_id) {
  "$plain video_id";
  ("Leaves the reading channel's app comment ($fn ",
    fn_name("app_bible_record_video_comment_text"),
    ") under one of its own videos, speaking as that channel, and answers the new comment's id.");
  ("★ ONLY ON THE READING CHANNEL'S OWN VIDEO. The video's record is read first and one on another channel is refused, so the comment can never land under someone else's video.");
  ("★ THE WORDS ARE FIXED, NOT AN ARGUMENT, so a call can only ever say what was approved.");
  ("youtube's api cannot pin a comment; pinning, if wanted, is a tap in studio.");
  arguments_assert(arguments, 1);
  let right = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(right);
  let record = await youtube_video_record(video_id);
  let channel_id = property_path_get_2(record, "snippet", "channelId");
  let b = equal(channel_id, right);
  assert_json(b, {
    hint: "only a video on the reading channel gets this comment",
    video_id,
    channel_id,
  });
  let body = {
    snippet: {
      videoId: video_id,
      topLevelComment: {
        snippet: {
          textOriginal: app_bible_record_video_comment_text(),
        },
      },
    },
  };
  let answer = await youtube_api_post(
    "commentThreads",
    {
      part: "snippet",
    },
    body,
  );
  let r = {
    video_id,
    comment_id: property_get_or_null(answer, "id"),
  };
  return r;
}
