import { arguments_assert } from "./arguments_assert.mjs";
import { html_body_div } from "./html_body_div.mjs";
import { html_font_sans_serif_set_html } from "./html_font_sans_serif_set_html.mjs";
import { html_style_overflow_wrap } from "./html_style_overflow_wrap.mjs";
import { html_p_text } from "./html_p_text.mjs";
import { html_div } from "./html_div.mjs";
import { app_shared_api_named } from "./app_shared_api_named.mjs";
import { fn_name } from "./fn_name.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_container_blue_collapsible } from "./app_shared_container_blue_collapsible.mjs";
import { noop } from "./noop.mjs";
import { app_shared_text_quiet } from "./app_shared_text_quiet.mjs";
import { app_shared_notes_review } from "./app_shared_notes_review.mjs";
export async function g_ot_flags_preview() {
  arguments_assert(arguments, 0);
  ("The Old Testament sermon questions only the human can answer, on the sandbox app at hash g_ot_flags: each one shut under its question, and opened to show the verse and the lines the game says now, with a box for the answer.");
  ("★ THE ANSWER IS A NOTE, NOT A BUTTON. Most of these are not yes or no - a speaker named for some verses and not others, a gloss worded another way - so what is owed is the words of the decision, filed where the next pass reads them.");
  let root = html_body_div();
  html_font_sans_serif_set_html();
  html_style_overflow_wrap(root, "anywhere");
  html_p_text(root, "Old Testament sermons: questions waiting on you.");
  let status = html_p_text(root, "Reading...");
  let listed = html_div(root);
  let items = await app_shared_api_named(fn_name("g_ot_flags_review"), []);
  html_text_content_set(status, items.length + " questions.");
  for (let item of items) {
    let id = property_get(item, "id");
    let area = property_get(item, "area");
    let question = property_get(item, "question");
    let title = area + ": " + question;
    let fold = app_shared_container_blue_collapsible(listed, title, noop);
    let block = property_get(fold, "body");
    let collapsed_set = property_get(fold, "collapsed_set");
    collapsed_set(true);
    let places = property_get(item, "places");
    for (let place of places) {
      let chapter = property_get(place, "chapter");
      let verses = property_get(place, "verses");
      html_p_text(block, chapter + " " + verses);
      let scripture = property_get(place, "scripture");
      app_shared_text_quiet(block, scripture);
      let lines = property_get(place, "lines");
      for (let line of lines) {
        html_p_text(block, "• " + line);
      }
    }
    let names = ["answer"];
    app_shared_notes_review(
      block,
      fn_name("g_ot_flags_preview"),
      id,
      question,
      names,
    );
  }
}
