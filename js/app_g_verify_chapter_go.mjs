import { arguments_assert } from "./arguments_assert.mjs";
import { not_equal } from "./not_equal.mjs";
import { location_pathname } from "./location_pathname.mjs";
import { g_verify_chapter_url } from "./g_verify_chapter_url.mjs";
import { window_go } from "./window_go.mjs";
export function app_g_verify_chapter_go(chapter_code, chapter_code_current) {
  "Walks the whole verify page over to another chapter; the chapter already open is left as it is.";
  arguments_assert(arguments, 2);
  if (not_equal(chapter_code, chapter_code_current)) {
    let base = location_pathname();
    let url = g_verify_chapter_url(base, chapter_code);
    window_go(url);
  }
}
