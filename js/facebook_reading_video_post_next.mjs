import { arguments_assert } from "./arguments_assert.mjs";
import { facebook_reading_posted_path } from "./facebook_reading_posted_path.mjs";
import { file_read_json_exists_ensure } from "./file_read_json_exists_ensure.mjs";
import { folder_private_path } from "./folder_private_path.mjs";
import { folder_read_recursive_paths_async } from "./folder_read_recursive_paths_async.mjs";
import { not } from "./not.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_read } from "./file_read.mjs";
import { youtube_channel_jewish_bible_reading } from "./youtube_channel_jewish_bible_reading.mjs";
import { facebook_reading_youtube_kept_path } from "./facebook_reading_youtube_kept_path.mjs";
import { facebook_youtube_public_kept } from "./facebook_youtube_public_kept.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { path_basename } from "./path_basename.mjs";
import { facebook_reading_post_text } from "./facebook_reading_post_text.mjs";
import { facebook_bible_chapter_url } from "./facebook_bible_chapter_url.mjs";
import { facebook_reel_video_post_generic } from "./facebook_reel_video_post_generic.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { facebook_posted_history_add } from "./facebook_posted_history_add.mjs";
import { youtube_video_address } from "./youtube_video_address.mjs";
import { facebook_reel_comment } from "./facebook_reel_comment.mjs";
import { app_bible_record_video_comment_text } from "./app_bible_record_video_comment_text.mjs";
export async function facebook_reading_video_post_next() {
  arguments_assert(arguments, 0);
  ("Posts to facebook the oldest read-aloud psalm video that is public on the Jewish Bible Reading youtube channel and not posted to facebook yet, then comments the chapter's bible link and the same video's youtube link, and records it - one scheduled run is one post.");
  ("★ IT TAKES NOTHING ON PURPOSE: it is run by a timer, and it finds its own next one from youtube and the record, so it cannot drift from what is actually public.");
  ("★ NOT LABELLED AS AI. A read-aloud video is a person reading on a phone, so the AI label the song posts carry would be false on it (asked 2026-12-01).");
  ("★ PSALMS ONLY FOR NOW. The channel is meant for other Old Testament chapters too, but the human asked for the psalms read aloud.");
  ("A title is matched to its film by the first line of the description file written beside it in the private bible_record_videos folder; the film's name is its chapter code, such as PSA001.mp4.");
  let ledger_path = facebook_reading_posted_path();
  let ledger = await file_read_json_exists_ensure(ledger_path);
  let folder = folder_private_path("bible_record_videos");
  let paths = await folder_read_recursive_paths_async(folder);
  let by_title = {};
  for (let description_path of paths) {
    let b = description_path.endsWith(".mp4.description.txt");
    if (not(b)) {
      continue;
    }
    let film = description_path.slice(0, -".description.txt".length);
    let there = await file_exists(film);
    if (not(there)) {
      continue;
    }
    let text = await file_read(description_path);
    let title = text.split("\n")[0].trim();
    by_title[title] = film;
  }
  let channel_id = youtube_channel_jewish_bible_reading();
  let kept_path = facebook_reading_youtube_kept_path();
  let listed = await facebook_youtube_public_kept(
    channel_id,
    kept_path,
    "Psalm",
  );
  let videos = listed.videos;
  let youtube_error = listed.youtube_error;
  let missing = [];
  for (let v of videos) {
    if (not_equal(ledger[v.title], undefined)) {
      continue;
    }
    let film = by_title[v.title];
    if (equal(film, undefined)) {
      missing.push(v.title);
      continue;
    }
    let name = await path_basename(film);
    let chapter_code = name.split(".")[0];
    let text = await facebook_reading_post_text(v.title, chapter_code);
    let link = facebook_bible_chapter_url(chapter_code);
    let r = await facebook_reel_video_post_generic(film, text, link, false);
    ledger[v.title] = {
      video_id: v.video_id,
      file_path: film,
      posted_at: new Date().toISOString(),
    };
    await file_overwrite_json(ledger_path, ledger);
    let history = await facebook_posted_history_add({
      kind: "reading",
      title: v.title,
      video_id: v.video_id,
      file_path: film,
      url: r.reel_url ?? null,
    });
    ("★ THE YOUTUBE LINK COMES AFTER THE RECORD IS WRITTEN, so a comment that fails or hangs can never make the next run post the same film again; its failure is youtube_comment_error, for the log.");
    let youtube_comment = null;
    let youtube_comment_error = null;
    if (not_equal(r.reel_url, undefined)) {
      try {
        let address = youtube_video_address(v.video_id);
        youtube_comment = await facebook_reel_comment(r.reel_url, address);
      } catch (e) {
        youtube_comment_error = e.message;
      }
    }
    ("★ THEN THE APP, IN THE SAME WORDS AS THE YOUTUBE COMMENT (asked 2026-12-01): how to get the free app and record a reading video oneself. One text for both places, so they cannot drift apart.");
    let app_comment = null;
    let app_comment_error = null;
    if (not_equal(r.reel_url, undefined)) {
      try {
        let words = app_bible_record_video_comment_text();
        app_comment = await facebook_reel_comment(r.reel_url, words);
      } catch (e) {
        app_comment_error = e.message;
      }
    }
    let posted = {
      history,
      posted: v.title,
      file_path: film,
      missing,
      steps: r.steps,
      cover: r.cover,
      cover_error: r.cover_error,
      comment: r.comment,
      comment_error: r.comment_error,
      youtube_comment,
      youtube_comment_error,
      app_comment,
      app_comment_error,
      youtube_error,
    };
    return posted;
  }
  let none = {
    posted: null,
    missing,
    youtube_error,
  };
  return none;
}
