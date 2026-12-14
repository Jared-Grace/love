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
import { not_equal } from "./not_equal.mjs";
import { app_shared_notes_review } from "./app_shared_notes_review.mjs";
export async function g_doctrine_issues_preview() {
  arguments_assert(arguments, 0);
  ("The New Testament questions Christians divide over, on the sandbox app at hash g_doctrine_issues: each one shut under its question, and opened to show what the text plainly says, what it leaves open, each side with its verses, and what the game does now, with a box to say what is wrong.");
  ("★ THE AIM IS FAITHFULNESS TO THE TEXT, NOT NEUTRALITY. A divide only marks where the words may not settle a question; what they plainly say is taught, and what they leave open is not decided by the game. So the two parts read first are clear and open, and the sides come after.");
  let root = html_body_div();
  html_font_sans_serif_set_html();
  html_style_overflow_wrap(root, "anywhere");
  html_p_text(
    root,
    "Doctrinal questions: what the text says, and what it leaves open.",
  );
  let status = html_p_text(root, "Reading...");
  let listed = html_div(root);
  let issues = await app_shared_api_named(fn_name("file_read_json"), [
    "data/g_doctrine_issues.json",
  ]);
  html_text_content_set(status, issues.length + " questions.");
  for (let issue of issues) {
    let id = property_get(issue, "id");
    let area = property_get(issue, "area");
    let question = property_get(issue, "question");
    let title = area + ": " + question;
    let fold = app_shared_container_blue_collapsible(listed, title, noop);
    let block = property_get(fold, "body");
    let collapsed_set = property_get(fold, "collapsed_set");
    collapsed_set(true);
    html_p_text(block, "Clear in the text:");
    let clear = property_get(issue, "text_clear");
    for (let line of clear) {
      html_p_text(block, "• " + line);
    }
    html_p_text(block, "Left open:");
    let open = property_get(issue, "text_open");
    html_p_text(block, open);
    html_p_text(block, "Sides:");
    let readings = property_get(issue, "readings");
    for (let reading of readings) {
      let reading_name = property_get(reading, "name");
      let passages = property_get(reading, "passages");
      app_shared_text_quiet(block, reading_name + ": " + passages.join(", "));
    }
    let author_reading = property_get(issue, "author_reading");
    if (not_equal(author_reading, null)) {
      html_p_text(block, "Your reading:");
      html_p_text(block, author_reading);
    }
    let game_now = property_get(issue, "game_now");
    if (not_equal(game_now, null)) {
      html_p_text(block, "The game now:");
      html_p_text(block, game_now);
    }
    let names = ["clear", "open", "sides", "mine", "game"];
    app_shared_notes_review(
      block,
      fn_name("g_doctrine_issues_preview"),
      id,
      question,
      names,
    );
  }
}
