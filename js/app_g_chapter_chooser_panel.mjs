import { arguments_assert } from "./arguments_assert.mjs";
import { html_document_body } from "./html_document_body.mjs";
import { html_div } from "./html_div.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_g_verify_column_max_width } from "./app_g_verify_column_max_width.mjs";
import { html_style_max_width } from "./html_style_max_width.mjs";
import { html_style_margin } from "./html_style_margin.mjs";
import { app_shared_content_edge_gap } from "./app_shared_content_edge_gap.mjs";
import { html_style_padding_x } from "./html_style_padding_x.mjs";
import { html_style_padding_y } from "./html_style_padding_y.mjs";
import { html_remove } from "./html_remove.mjs";
export function app_g_chapter_chooser_panel() {
  "A sheet laid over the whole verify page for a picker to be drawn on, handed back with the way to take it away again.";
  "IT HANGS FROM THE BODY, NOT FROM THE PAGE'S OWN COLUMN, because the page draws itself again whenever a verse is written - a picker drawn inside the column would vanish under the reviewer's finger the moment a new line arrived.";
  arguments_assert(arguments, 0);
  let body = html_document_body();
  let overlay = html_div(body);
  html_style_assign(overlay, {
    position: "fixed",
    inset: "0",
    background: "white",
    overflowY: "auto",
    zIndex: "1000",
  });
  let content = html_div(overlay);
  let style_value = app_g_verify_column_max_width();
  html_style_max_width(content, style_value);
  html_style_margin(content, "0 auto");
  let edge_gap = app_shared_content_edge_gap();
  html_style_padding_x(content, edge_gap);
  html_style_padding_y(content, "2em");
  function close() {
    html_remove(overlay);
  }
  let r = {
    content,
    close,
  };
  return r;
}
