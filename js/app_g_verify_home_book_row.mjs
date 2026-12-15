import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_centered } from "./html_div_centered.mjs";
import { g_verify_book_name } from "./g_verify_book_name.mjs";
import { html_p_text } from "./html_p_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_shared_font_size_label } from "./app_shared_font_size_label.mjs";
import { html_style_font_size } from "./html_style_font_size.mjs";
import { html_margin_em } from "./html_margin_em.mjs";
import { not_equal } from "./not_equal.mjs";
import { g_verify_chapter_url } from "./g_verify_chapter_url.mjs";
import { app_shared_bible_chapters_render } from "./app_shared_bible_chapters_render.mjs";
export function app_g_verify_home_book_row(
  book,
  cbar,
  chapter_code,
  book_chapters,
) {
  "One book's row in the chapter grid at the top of the verify screen: the book's name in small faded type, then a button for every chapter of it that has a sermon written, with the one being looked at filled in so the eye finds where it is. Clicking any other chapter walks the whole page over to it.";
  arguments_assert(arguments, 4);
  let row = html_div_centered(cbar);
  let text = g_verify_book_name(book);
  let book_label = html_p_text(row, text);
  app_shared_text_deemphasized(book_label);
  let value = app_shared_font_size_label();
  html_style_font_size(book_label, value);
  html_margin_em(book_label, "0");
  function chapter_open(code) {
    if (not_equal(code, chapter_code)) {
      location.href = g_verify_chapter_url(location.pathname, code);
    }
  }
  ("the chapter buttons are the Bible readers' own, so a chapter looks and marks the same here as there");
  app_shared_bible_chapters_render(
    row,
    book_chapters[book],
    chapter_open,
    chapter_code,
  );
}
