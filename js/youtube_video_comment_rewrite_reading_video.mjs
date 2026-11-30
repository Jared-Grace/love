import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_api_get } from "./youtube_api_get.mjs";
import { property_get } from "./property_get.mjs";
import { list_single } from "./list_single.mjs";
import { property_path_get } from "./property_path_get.mjs";
import { equal } from "./equal.mjs";
import { assert_json } from "./assert_json.mjs";
import { app_bible_record_video_comment_text } from "./app_bible_record_video_comment_text.mjs";
import { youtube_api_put } from "./youtube_api_put.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
export async function youtube_video_comment_rewrite_reading_video(comment_id) {
  "$plain comment_id";
  ("Replaces the words of one comment the reading channel left with the current $fn ",
    fn_name("app_bible_record_video_comment_text"),
    ", speaking as that channel, so a reworded comment does not need a second one posted beside the first.");
  ("★ ONLY A COMMENT THE READING CHANNEL WROTE. The comment is read first and one written by anyone else is refused, so no other person's words can be overwritten.");
  ("★ THE WORDS ARE FIXED, NOT AN ARGUMENT, so a call can only ever say what was approved.");
  arguments_assert(arguments, 1);
  let right = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(right);
  let found = await youtube_api_get("comments", {
    part: "snippet",
    id: comment_id,
  });
  let items = property_get(found, "items");
  let one = list_single(items);
  let author = property_path_get(one, ["snippet", "authorChannelId", "value"]);
  let b = equal(author, right);
  assert_json(b, {
    hint: "only a comment the reading channel wrote is rewritten",
    comment_id,
    author,
  });
  let body = {
    id: comment_id,
    snippet: {
      textOriginal: app_bible_record_video_comment_text(),
    },
  };
  let answer = await youtube_api_put(
    "comments",
    {
      part: "snippet",
    },
    body,
  );
  let r = {
    comment_id,
    text_after: property_path_get_2(answer, "snippet", "textOriginal"),
  };
  return r;
}
