import { arguments_assert } from "./arguments_assert.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
import { path_basename } from "./path_basename.mjs";
import { video_frame_write } from "./video_frame_write.mjs";
import { facebook_reel_newest_url } from "./facebook_reel_newest_url.mjs";
import { facebook_video_post_generic } from "./facebook_video_post_generic.mjs";
import { facebook_reel_new_wait } from "./facebook_reel_new_wait.mjs";
import { facebook_reel_cover_set } from "./facebook_reel_cover_set.mjs";
import { facebook_reel_comment } from "./facebook_reel_comment.mjs";
export async function facebook_reel_video_post_generic(
  file_path,
  text,
  link,
  ai,
) {
  "$plain file_path";
  "$plain text";
  "$plain link";
  "$plain ai";
  "Posts one film to facebook with text above it, labelled as made with AI exactly when ai is true; once the reel shows, sets its cover to the frame two seconds in and comments link on it. Answers what the post answered, with reel_url, cover, comment, and cover_error or comment_error for a step that could not be done.";
  "★ THE COVER AND THE COMMENT COME AFTER POSTING, AND NEITHER'S FAILURE FAILS THE POST: once the post is up it must be recorded by the caller, or the next run would post the same film again.";
  "★ EACH VIDEO GETS ITS OWN COVER FILE, NAMED AFTER IT, so a later run can never put one film's frame on another's reel.";
  arguments_assert(arguments, 4);
  let cover_path = folder_gitignore_join(
    "facebook_reel_cover_" + (await path_basename(file_path)) + ".jpg",
  );
  await video_frame_write(file_path, 2, cover_path);
  let before_url = await facebook_reel_newest_url();
  let r = await facebook_video_post_generic(file_path, text, cover_path, ai);
  let reel_url = null;
  try {
    reel_url = await facebook_reel_new_wait(before_url);
  } catch (e) {
    r.cover_error = e.message;
    r.comment_error = e.message;
    return r;
  }
  r.reel_url = reel_url;
  try {
    r.cover = await facebook_reel_cover_set(reel_url, cover_path);
  } catch (e) {
    r.cover_error = e.message;
  }
  try {
    r.comment = await facebook_reel_comment(reel_url, link);
  } catch (e) {
    r.comment_error = e.message;
  }
  return r;
}
