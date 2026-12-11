import { facebook_video_post_generic } from "./facebook_video_post_generic.mjs";
export async function facebook_video_post(file_path, text, cover_path) {
  "$plain file_path";
  "$plain text";
  "$plain cover_path";
  "Posts one film with words above it to the facebook profile the page profile is signed in to, public and labelled as made with AI, and answers the steps it took.";
  let r = await facebook_video_post_generic(file_path, text, cover_path, true);
  return r;
}
