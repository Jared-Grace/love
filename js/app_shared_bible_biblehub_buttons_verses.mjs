import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { list_size } from "./list_size.mjs";
import { app_shared_bible_biblehub_buttons } from "./app_shared_bible_biblehub_buttons.mjs";
import { list_first } from "./list_first.mjs";
import { html_button_biblehub_kinds } from "./html_button_biblehub_kinds.mjs";
import { html_div } from "./html_div.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { property_get } from "./property_get.mjs";
import { html_button_biblehub_open } from "./html_button_biblehub_open.mjs";
export function app_shared_bible_biblehub_buttons_verses(
  parent,
  chapter_name,
  book_name,
  verse_numbers,
) {
  "the ways out to biblehub for the verses on the screen. biblehub has a page per verse, so a passage of several verses gets a line per way out, its name and then a button for each verse (human 2026-12-04: passage 6-8 shows interlinear 6 7 8, likewise parallel and commentary). Written once for every app that shows a passage, not only the recorder (human 2026-12-04).";
  "ONE VERSE KEEPS THE ROW IT ALWAYS HAD - three buttons named by what they open - since a line holding one verse button would only add a tap's worth of reading.";
  arguments_assert(arguments, 4);
  let left = list_size(verse_numbers);
  if (equal(left, 1)) {
    let verse_number2 = list_first(verse_numbers);
    app_shared_bible_biblehub_buttons(
      parent,
      chapter_name,
      book_name,
      verse_number2,
    );
    return;
  }
  let kinds = html_button_biblehub_kinds();
  for (let kind of kinds) {
    let line = html_div(parent);
    let text = property_get(kind, "button_text");
    html_span_text(line, text);
    for (let verse_number of verse_numbers) {
      html_button_biblehub_open({
        parent: line,
        book_name,
        chapter_name,
        verse_number,
        button_text: verse_number,
        folder: property_get(kind, "folder"),
        ending: property_get(kind, "ending"),
      });
    }
  }
}
