import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { not_equal } from "./not_equal.mjs";
import { assert_json } from "./assert_json.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_video_record } from "./youtube_video_record.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { equal } from "./equal.mjs";
import { property_get } from "./property_get.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { less_than } from "./less_than.mjs";
import { youtube_video_delete } from "./youtube_video_delete.mjs";
export async function youtube_video_delete_replaced_private_reading_video(
  video_id_old,
  video_id_new,
) {
  "$plain video_id_old";
  "$plain video_id_new";
  "Deletes for good a private reading video that a newer private upload of the same chapter has replaced - after a re-recording - speaking as the reading channel, and answers its title as it was just before.";
  ("★ IT CAN ONLY DELETE THE OLDER OF TWO PRIVATE COPIES OF ONE CHAPTER, the same bar as $fn ",
    fn_name("youtube_video_delete_replaced_private_lyric_video"),
    ": both records are read first, and the old one is refused unless both are private, both on the reading channel, both titled the same '<chapter> read aloud', and the old one uploaded first.");
  arguments_assert(arguments, 2);
  let different = not_equal(video_id_old, video_id_new);
  assert_json(different, {
    hint: "name two different videos: the old copy, then the upload that replaces it",
    video_id_old,
    video_id_new,
  });
  let channel_right = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(channel_right);
  let snippets = [];
  for (let video_id of [video_id_old, video_id_new]) {
    let record = await youtube_video_record(video_id);
    let privacy = property_path_get_2(record, "status", "privacyStatus");
    let b = equal(privacy, "private");
    assert_json(b, {
      hint: "both videos must be private; a video anyone can see is taken down by a person",
      video_id,
      privacy,
    });
    let snippet = property_get(record, "snippet");
    let channel_id = property_get(snippet, "channelId");
    let b2 = equal(channel_id, channel_right);
    assert_json(b2, {
      hint: "both videos must be on the reading channel",
      video_id,
      channel_id,
    });
    snippets.push(snippet);
  }
  let [snippet_old, snippet_new] = snippets;
  let title_old = property_get(snippet_old, "title");
  let title_new = property_get(snippet_new, "title");
  let b3 = text_ends_with(title_old, " read aloud");
  assert_json(b3, {
    hint: "only a video titled as a reading is deleted",
    video_id_old,
    title_old,
  });
  let b4 = equal(title_old, title_new);
  assert_json(b4, {
    hint: "the two videos must carry the same title, so the new one is the same chapter",
    title_old,
    title_new,
  });
  let published_old = property_get(snippet_old, "publishedAt");
  let published_new = property_get(snippet_new, "publishedAt");
  let b5 = less_than(published_old, published_new);
  assert_json(b5, {
    hint: "the old video must have been uploaded before the new one",
    published_old,
    published_new,
  });
  await youtube_video_delete(video_id_old);
  let r = {
    video_id_old,
    title_old,
    deleted: true,
  };
  return r;
}
