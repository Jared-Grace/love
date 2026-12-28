import { g_sermon_write_download_or_empty } from "./g_sermon_write_download_or_empty.mjs";
import { g_verify_status_read } from "./g_verify_status_read.mjs";
import { g_verify_chapter_next_browser } from "./g_verify_chapter_next_browser.mjs";
import { g_verify_chapters_available_browser } from "./g_verify_chapters_available_browser.mjs";
import { g_verify_chapter_state_approved_is } from "./g_verify_chapter_state_approved_is.mjs";
import { g_verify_chapter_here_url } from "./g_verify_chapter_here_url.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { not_equal } from "./not_equal.mjs";
import { g_chapter_code_next } from "./g_chapter_code_next.mjs";
import { list_includes } from "./list_includes.mjs";
import { json_to } from "./json_to.mjs";
import { app_g_verify_home_editing_now } from "./app_g_verify_home_editing_now.mjs";
import { not } from "./not.mjs";
export async function app_g_verify_home_refresh(
  poll,
  chapter_code,
  chapter_advance_armed,
  shown_json,
  render,
) {
  arguments_assert(arguments, 5);
  if (document.hidden) {
    poll();
    return;
  }
  try {
    let fresh_chapter = await g_sermon_write_download_or_empty(chapter_code);
    let fresh_status = await g_verify_status_read(chapter_code);
    let fresh_state = await g_verify_chapter_next_browser(chapter_code);
    if (chapter_advance_armed) {
      let fully_approved = g_verify_chapter_state_approved_is(fresh_state);
      if (fully_approved) {
        let next_chapter = g_chapter_code_next(chapter_code);
        let object = await g_verify_chapters_available_browser();
        let codes = property_get(object, "chapters");
        if (list_includes(codes, next_chapter)) {
          location.href = g_verify_chapter_here_url(next_chapter);
          return;
        }
      }
    }
    let fresh_json = json_to({
      chapter: fresh_chapter,
      status: fresh_status,
      chapter_state: fresh_state,
    });
    let b = app_g_verify_home_editing_now(document);
    if (not_equal(fresh_json, shown_json) && not(b)) {
      render(fresh_chapter, fresh_status, fresh_state);
    }
  } catch (ignore) {
    ignore;
  }
  poll();
}
