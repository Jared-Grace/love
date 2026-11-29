import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_overlay_card_closable } from "./app_shared_overlay_card_closable.mjs";
import { property_get } from "./property_get.mjs";
import { html_button_share_text } from "./html_button_share_text.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { html_div } from "./html_div.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { list_join_newline_2 } from "./list_join_newline_2.mjs";
import { window_open_url_prefix_query } from "./window_open_url_prefix_query.mjs";
import { clipboard_copy } from "./clipboard_copy.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_share_card(url, text, single) {
  "the card Share opens when the phone's own share sheet will not: Facebook, Messenger and WhatsApp each open with the verse link ready, and two copies - the verse alone, and the verse with its link. single says whether one verse or several are being shared, which is all the copy buttons' words depend on.";
  '2026-11-29, asked for by the human after the phone refused every share but the first in a page ("InvalidStateError") until a refresh: the card works however many times it is opened. The human asked for the two copies by name: "copy passage/verse only" and "copy passage/verse with link".';
  "Facebook opens a new post with the link and its preview in it - the human asked whether it would be a status, and it is. Messenger sends it to one person. WhatsApp carries the verse words as well as the link, because a WhatsApp message shows no preview text of its own the way a Facebook post does.";
  'Read and rejected: "passage" in the copy buttons\' words - "verses" says the same thing in plain words and is one word in every language below, where "passage" has no common translation in several.';
  arguments_assert(arguments, 3);
  let overlay = app_shared_overlay_card_closable();
  let title = property_get(overlay, "title");
  let share_text = html_button_share_text();
  html_text_set(title, share_text);
  let body = property_get(overlay, "body");
  let choices = html_div(body);
  html_style_assign(choices, {
    display: "flex",
    "flex-direction": "column",
    gap: "0.5em",
    "margin-bottom": "0.5em",
  });
  let with_link = list_join_newline_2([text, url]);
  function facebook() {
    window_open_url_prefix_query(
      "https://www.facebook.com/sharer/sharer.php?u=",
      url,
    );
  }
  function messenger() {
    window_open_url_prefix_query("fb-messenger://share/?link=", url);
  }
  function whatsapp() {
    window_open_url_prefix_query("https://wa.me/?text=", with_link);
  }
  let copy_texts = {
    eng: "Copy verses",
    urd: "آیات کاپی کریں",
    tgl: "Kopyahin ang mga talata",
    spa: "Copiar versículos",
    por: "Copiar versículos",
    ind: "Salin ayat-ayat",
    fra: "Copier les versets",
    jpn: "節をコピー",
    translated_from: {
      urd: "Copy verses",
      tgl: "Copy verses",
      spa: "Copy verses",
      por: "Copy verses",
      ind: "Copy verses",
      fra: "Copy verses",
      jpn: "Copy verses",
    },
  };
  let link_texts = {
    eng: "Copy verses with link",
    urd: "لنک کے ساتھ آیات کاپی کریں",
    tgl: "Kopyahin ang mga talata kasama ang link",
    spa: "Copiar versículos con enlace",
    por: "Copiar versículos com link",
    ind: "Salin ayat-ayat dengan tautan",
    fra: "Copier les versets avec le lien",
    jpn: "リンク付きで節をコピー",
    translated_from: {
      urd: "Copy verses with link",
      tgl: "Copy verses with link",
      spa: "Copy verses with link",
      por: "Copy verses with link",
      ind: "Copy verses with link",
      fra: "Copy verses with link",
      jpn: "Copy verses with link",
    },
  };
  if (single) {
    copy_texts = {
      eng: "Copy verse",
      urd: "آیت کاپی کریں",
      tgl: "Kopyahin ang talata",
      spa: "Copiar versículo",
      por: "Copiar versículo",
      ind: "Salin ayat",
      fra: "Copier le verset",
      jpn: "節をコピー",
    };
    link_texts = {
      eng: "Copy verse with link",
      urd: "لنک کے ساتھ آیت کاپی کریں",
      tgl: "Kopyahin ang talata kasama ang link",
      spa: "Copiar versículo con enlace",
      por: "Copiar versículo com link",
      ind: "Salin ayat dengan tautan",
      fra: "Copier le verset avec le lien",
      jpn: "リンク付きで節をコピー",
    };
  }
  async function copy_alone() {
    await clipboard_copy(text);
    let check = emoji_check();
    app_shared_toast(check);
  }
  async function copy_with_link() {
    await clipboard_copy(with_link);
    let check2 = emoji_check();
    app_shared_toast(check2);
  }
  app_shared_button(choices, "Facebook", facebook);
  app_shared_button(choices, "Messenger", messenger);
  app_shared_button(choices, "WhatsApp", whatsapp);
  let copy_label = app_shared_text_reader_language(copy_texts);
  app_shared_button(choices, copy_label, copy_alone);
  let link_label = app_shared_text_reader_language(link_texts);
  app_shared_button(choices, link_label, copy_with_link);
}
