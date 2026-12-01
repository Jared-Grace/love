import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { path_base } from "./path_base.mjs";
import { path_without_extension } from "./path_without_extension.mjs";
import { youtube_video_record } from "./youtube_video_record.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { facebook_bible_chapter_name } from "./facebook_bible_chapter_name.mjs";
import { equal } from "./equal.mjs";
import { assert_json } from "./assert_json.mjs";
import { app_bible_record_chapter_read_text } from "./app_bible_record_chapter_read_text.mjs";
import { youtube_api_post } from "./youtube_api_post.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
export async function youtube_video_comment_read_write_reading_video(
  video_id,
  file_path,
) {
  "$plain video_id";
  "$plain file_path";
  ("Leaves a comment under one reading video linking its chapter on the site ($fn ",
    fn_name("app_bible_record_chapter_read_text"),
    "), speaking as the reading channel, and answers the new comment's id. The chapter is the film's own name, as in $fn ",
    fn_name("app_bible_record_chapter_video_description_file_write"),
    ".");
  ("★ THE VIDEO MUST BE THAT CHAPTER'S. The video's record is read first: one on another channel, or whose title is not '<chapter> read aloud' for the film's chapter, is refused - so a Psalm 2 link can never land under Psalm 1.");
  arguments_assert(arguments, 2);
  let right = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(right);
  let p = path_base(file_path);
  let chapter_code = path_without_extension(p);
  let record = await youtube_video_record(video_id);
  let channel_id = property_path_get_2(record, "snippet", "channelId");
  let title = property_path_get_2(record, "snippet", "title");
  let expected = facebook_bible_chapter_name(chapter_code) + " read aloud";
  let b = equal(channel_id, right) && equal(title, expected);
  assert_json(b, {
    hint: "only the reading channel's video of this very chapter gets its link",
    video_id,
    channel_id,
    title,
    expected,
  });
  let body = {
    snippet: {
      videoId: video_id,
      topLevelComment: {
        snippet: {
          textOriginal: app_bible_record_chapter_read_text(chapter_code),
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
