import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { folder_private_path } from "./folder_private_path.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { file_exists } from "./file_exists.mjs";
import { assert_json } from "./assert_json.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { youtube_studio_upload_private } from "./youtube_studio_upload_private.mjs";
export async function youtube_studio_upload_private_reading_video(file_path) {
  "$plain file_path";
  "Puts one joined reading video up as private on the Jewish Bible Reading channel, and answers the new video's id.";
  ("★ IT TAKES ONLY A READING VIDEO AND NAMES THE CHANNEL ITSELF, which is what lets it be granted: the file must be an .mp4 that exists in the private bible_record_videos folder, where $fn ",
    fn_name("app_bible_record_chapter_video_write"),
    " writes, and the channel is the reading one. Private, so nothing is seen until a person says so.");
  arguments_assert(arguments, 1);
  let folder = folder_private_path("bible_record_videos");
  let inside = text_starts_with(file_path, folder + "/");
  let film = text_ends_with(file_path, ".mp4");
  let there = await file_exists(file_path);
  assert_json(inside && film && there, {
    hint: "only an .mp4 that exists in the bible_record_videos folder is uploaded",
    file_path,
  });
  let channel_id = youtube_channel_jewish_bible_reading();
  let uploaded = await youtube_studio_upload_private(channel_id, file_path);
  return uploaded;
}
