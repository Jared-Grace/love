import { subtract } from "./subtract.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_lyric_videos } from "./youtube_channel_lyric_videos.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_video_record } from "./youtube_video_record.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { assert_json } from "./assert_json.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { ebible_chapter_code_pad } from "./ebible_chapter_code_pad.mjs";
import { giveaway_chapter_identifier } from "./giveaway_chapter_identifier.mjs";
import { giveaway_archive_item_read_or_null } from "./giveaway_archive_item_read_or_null.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { giveaway_archive_item_url } from "./giveaway_archive_item_url.mjs";
import { youtube_api_post } from "./youtube_api_post.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
export async function youtube_video_comment_write_lyric_video_download(
  video_id,
) {
  arguments_assert(arguments, 1);
  ("$plain video_id");
  ("Leaves the songs channel's download comment under one of its own Psalm lyric videos, speaking as that channel: a link to the psalm's archive.org box, where the song and its video can be downloaded free. Answers the new comment's id.");
  ("★ ONLY ON THE SONGS CHANNEL'S OWN VIDEO. The video's record is read first and one on another channel is refused, so the comment can never land under someone else's video.");
  ("★ ONLY ONCE THE BOX HOLDS THIS VERY VIDEO (human 2026-12-30: link the box page, post only once the box holds that song's video). The passage and song number are read off the title, the file name the box gives that song's video is spelled from them, and the box is asked for it; missing, nothing is posted, so the link never leads somewhere the video is not.");
  ("★ THE WORDS ARE FIXED, NOT AN ARGUMENT, so a call can only ever say what was approved; only the box's address varies, and it is worked out from the title.");
  let right = youtube_channel_lyric_videos();
  youtube_oauth_channel_use(right);
  let record = await youtube_video_record(video_id);
  let channel_id = property_path_get_2(record, "snippet", "channelId");
  let b = equal(channel_id, right);
  assert_json(b, {
    hint: "only a video on the songs channel gets this comment",
    video_id,
    channel_id,
  });
  let title = property_path_get_2(record, "snippet", "title");
  let found = title.match(/^Psalm (\d+):(\d+)-(\d+) .*?(?:, song (\d+))?$/);
  let b2 = not_equal(found, null);
  assert_json(b2, {
    hint: "the title does not name a psalm passage",
    video_id,
    title,
  });
  let chapter = found[1];
  let verse_first = found[2].padStart(3, "0");
  let verse_last = found[3].padStart(3, "0");
  let song = equal(found[4], undefined) ? 1 : Number(found[4]);
  let difference = subtract(song, 1);
  let take = String(difference).padStart(2, "0");
  let chapter_code = ebible_chapter_code_pad("PSA", chapter);
  let identifier = giveaway_chapter_identifier(chapter_code);
  let file_name =
    chapter_code +
    "_" +
    verse_first +
    "-" +
    verse_last +
    "_engbsb_lyric_video_take" +
    take +
    ".mp4";
  let live = await giveaway_archive_item_read_or_null(identifier);
  let held = equal(live, null) ? [] : (live.files ?? []);
  let names_held = list_map_property(held, "name");
  let b3 = names_held.includes(file_name);
  assert_json(b3, {
    hint: "the box does not hold this video yet, so nothing was posted",
    video_id,
    identifier,
    file_name,
  });
  let url = giveaway_archive_item_url(identifier);
  let text = "Download this song and video free: " + url;
  let body = {
    snippet: {
      videoId: video_id,
      topLevelComment: {
        snippet: {
          textOriginal: text,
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
    file_name,
    comment_id: property_get_or_null(answer, "id"),
  };
  return r;
}
