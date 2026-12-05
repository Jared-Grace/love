import { arguments_assert } from "./arguments_assert.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_oauth_channel_use } from "./youtube_oauth_channel_use.mjs";
import { youtube_video_record } from "./youtube_video_record.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { property_delete_if_exists } from "./property_delete_if_exists.mjs";
import { property_set } from "./property_set.mjs";
import { youtube_video_record_write } from "./youtube_video_record_write.mjs";
export async function youtube_video_public_now_write_reading_video(video_id) {
  "$plain video_id";
  "Makes one video on the Jewish Bible Reading channel public now, dropping any scheduled publish time it still holds, and answers its privacy and schedule before and after.";
  "★ THE SCHEDULE MUST GO. A scheduled video carries publishAt, and YouTube refuses a public video that still names a publish time (\"invalid scheduled publishing time\"), so setting privacy alone fails on a video whose schedule has passed.";
  "do NOT grant: one call makes a video public.";
  arguments_assert(arguments, 1);
  let channel_id = youtube_channel_jewish_bible_reading();
  youtube_oauth_channel_use(channel_id);
  let record = await youtube_video_record(video_id);
  let status = property_get(record, "status");
  let privacy_before = property_get(status, "privacyStatus");
  let publish_at_before = property_get_or_null(status, "publishAt");
  property_delete_if_exists(status, "publishAt");
  property_set(status, "privacyStatus", "public");
  let answer = await youtube_video_record_write(record);
  let status_after = property_get(answer, "status");
  let privacy_after = property_get(status_after, "privacyStatus");
  let publish_at_after = property_get_or_null(status_after, "publishAt");
  let r = {
    video_id,
    privacy_before,
    publish_at_before,
    privacy_after,
    publish_at_after,
  };
  return r;
}
