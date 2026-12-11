import { fn_name } from "./fn_name.mjs";
import { app_shared_bible_verse_hash_key } from "./app_shared_bible_verse_hash_key.mjs";
import { html_hash_property_set } from "./html_hash_property_set.mjs";
import { app_shared_bible_mode_verse } from "./app_shared_bible_mode_verse.mjs";
import { app_shared_bible_mode_switch } from "./app_shared_bible_mode_switch.mjs";
import { app_bible } from "./app_bible.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
export function app_bible_verse_switch_button(
  context,
  { actions },
  chapter_code,
  verse_number,
) {
  "chapter view: focus this one verse in verse mode, mirroring verse view's whole-chapter button";
  ("chapter_code is not read here and stays all the same - this function is handed to ",
    fn_name("app_shared_bible_read"),
    " as a value, so the four places belong to that caller and dropping one would slide the verse number into the slot before it");
  async function to_verse_view() {
    let property_name = app_shared_bible_verse_hash_key();
    html_hash_property_set(property_name, verse_number);
    let mode = app_shared_bible_mode_verse();
    await app_shared_bible_mode_switch(context, mode, app_bible);
  }
  ("2026-12-11: it stands in the whole row, so it shows with several verses picked too. The row hangs under the last verse picked, so this verse means that last one - the human kept unpicking the first verse of a range just to reach this button for the last.");
  app_shared_button(actions, "🔎 This verse", to_verse_view);
}
