import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { html_loading } from "./html_loading.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { catch_value_async } from "./catch_value_async.mjs";
import { g_sermon_write_download_or_empty } from "./g_sermon_write_download_or_empty.mjs";
import { g_verify_status_read } from "./g_verify_status_read.mjs";
import { g_verify_chapter_next_browser } from "./g_verify_chapter_next_browser.mjs";
import { g_verify_chapters_available_browser } from "./g_verify_chapters_available_browser.mjs";
import { g_verify_done_browser } from "./g_verify_done_browser.mjs";
export async function app_g_verify_home_loading_load(chapter_code) {
  "Everything the verify page has to fetch before it can draw anything: the chapter being written, how the writing is going, where the chapter has got to, and the list of chapters there are.";
  "ALL OF IT IS READ OFF THE BUCKET, which anyone may read, so the page works away from the machine that writes the sermons.";
  "EACH READ IS GIVEN A STANDING-IN ANSWER rather than being allowed to fail, because the chapter may not have been started yet and an empty page is the right thing to show when it has not.";
  "THE CHAPTER BEING LOOKED AT IS PUT INTO THE LIST IF IT IS NOT THERE, so the chooser can always show where you are even before anything has been written for it.";
  arguments_assert(arguments, 1);
  let chapter = null;
  let status = null;
  let chapter_state = null;
  let chapter_codes = [];
  let done = null;
  async function initial_load() {
    async function chapter_get() {
      let r2 = await g_sermon_write_download_or_empty(chapter_code);
      return r2;
    }
    chapter = await catch_value_async(chapter_get, {
      chapter_code: chapter_code,
      passages: [],
    });
    async function status_get() {
      let r3 = await g_verify_status_read(chapter_code);
      return r3;
    }
    status = await catch_value_async(status_get, {
      busy: false,
      verse: "",
      note: "",
    });
    async function state_get() {
      let r4 = await g_verify_chapter_next_browser(chapter_code);
      return r4;
    }
    chapter_state = await catch_value_async(state_get, {
      approved: "",
      approved_keys: [],
      unreviewed: [],
      latest: null,
      next: null,
      action: "wait",
    });
    let object = await catch_value_async(g_verify_chapters_available_browser, {
      chapters: [],
    });
    chapter_codes = property_get(object, "chapters");
    done = await catch_value_async(g_verify_done_browser, {
      chapters: [],
      books: [],
      progress: [],
    });
  }
  await html_loading(initial_load);
  let included = list_includes(chapter_codes, chapter_code);
  if (not(included)) {
    chapter_codes = chapter_codes.concat([chapter_code]).sort();
  }
  let r = {
    chapter,
    status,
    chapter_state,
    chapter_codes,
    done,
  };
  return r;
}
