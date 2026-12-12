import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_overlay_card_closable } from "./app_shared_overlay_card_closable.mjs";
import { property_get } from "./property_get.mjs";
import { html_button_share_text } from "./html_button_share_text.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { html_div } from "./html_div.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { list_join_newline_2 } from "./list_join_newline_2.mjs";
import { window_share } from "./window_share.mjs";
import { equal } from "./equal.mjs";
import { emoji_x_red } from "./emoji_x_red.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { clipboard_copy } from "./clipboard_copy.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_copy } from "./emoji_copy.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { emoji_link } from "./emoji_link.mjs";
import { app_shared_bible_share_card_extras } from "./app_shared_bible_share_card_extras.mjs";
import { app_shared_bible_share_card_apps } from "./app_shared_bible_share_card_apps.mjs";
export function app_shared_bible_share_card({ url, text, single, extras }) {
  "the card every press of Share opens: two copies - the verse alone, and the verse with its link - then Facebook, Messenger and WhatsApp, each opening with the verse link ready, then the phone's own share sheet. single says whether one verse or several are being shared, which is all the copy buttons' words depend on.";
  '2026-11-29, asked for by the human after the phone refused every share but the first in a page ("InvalidStateError") until a refresh: the card works however many times it is opened. The human asked for the two copies by name: "copy passage/verse only" and "copy passage/verse with link".';
  "Facebook used to open a new post with the link and its preview in it; since 2026-12-09 it copies the verse alone and opens Facebook, because a post carrying a link seemed to reach fewer people.";
  'Read and rejected: "passage" in the copy buttons\' words - "verses" says the same thing in plain words and is one word in every language below, where "passage" has no common translation in several.';
  arguments_assert(arguments, 1);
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
  let copy_texts = {
    eng: "Copy verses",
    urd: "آیات کاپی کریں",
    tgl: "Kopyahin ang mga talata",
    spa: "Copiar versículos",
    por: "Copiar versículos",
    ind: "Salin ayat-ayat",
    fra: "Copier les versets",
    jpn: "節をコピー",
    vie: "Sao chép các câu",
    swh: "Nakili mistari",
    ukr: "Копіювати вірші",
    pol: "Kopiuj wersety",
    ron: "Copiați versetele",
    deu: "Verse kopieren",
    rus: "Копировать стихи",
    hin: "पद कॉपी करें",
    ben: "পদ কপি করুন",
    cmn: "复制经文",
    tam: "வசனங்களை நகலெடுங்கள்",
    hat: "Kopye vèsè yo",
    npi: "पदहरू कपी गर्नुहोस्",
    translated_from: {
      urd: "Copy verses",
      tgl: "Copy verses",
      spa: "Copy verses",
      por: "Copy verses",
      ind: "Copy verses",
      fra: "Copy verses",
      jpn: "Copy verses",
      vie: "Copy verses",
      swh: "Copy verses",
      ukr: "Copy verses",
      pol: "Copy verses",
      ron: "Copy verses",
      deu: "Copy verses",
      rus: "Copy verses",
      hin: "Copy verses",
      ben: "Copy verses",
      cmn: "Copy verses",
      tam: "Copy verses",
      hat: "Copy verses",
      npi: "Copy verses",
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
    vie: "Sao chép các câu kèm đường dẫn",
    swh: "Nakili mistari pamoja na kiungo",
    ukr: "Копіювати вірші з посиланням",
    pol: "Kopiuj wersety z linkiem",
    ron: "Copiați versetele cu link",
    deu: "Verse mit Link kopieren",
    rus: "Копировать стихи со ссылкой",
    hin: "लिंक के साथ पद कॉपी करें",
    ben: "লিঙ্কসহ পদ কপি করুন",
    cmn: "复制经文和链接",
    tam: "இணைப்புடன் வசனங்களை நகலெடுங்கள்",
    hat: "Kopye vèsè yo ak lyen an",
    npi: "लिङ्कसहित पदहरू कपी गर्नुहोस्",
    translated_from: {
      urd: "Copy verses with link",
      tgl: "Copy verses with link",
      spa: "Copy verses with link",
      por: "Copy verses with link",
      ind: "Copy verses with link",
      fra: "Copy verses with link",
      jpn: "Copy verses with link",
      vie: "Copy verses with link",
      swh: "Copy verses with link",
      ukr: "Copy verses with link",
      pol: "Copy verses with link",
      ron: "Copy verses with link",
      deu: "Copy verses with link",
      rus: "Copy verses with link",
      hin: "Copy verses with link",
      ben: "Copy verses with link",
      cmn: "Copy verses with link",
      tam: "Copy verses with link",
      hat: "Copy verses with link",
      npi: "Copy verses with link",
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
      translated_from: {
        urd: "Copy verse",
        tgl: "Copy verse",
        spa: "Copy verse",
        por: "Copy verse",
        ind: "Copy verse",
        fra: "Copy verse",
        jpn: "Copy verse",
      },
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
      translated_from: {
        urd: "Copy verse with link",
        tgl: "Copy verse with link",
        spa: "Copy verse with link",
        por: "Copy verse with link",
        ind: "Copy verse with link",
        fra: "Copy verse with link",
        jpn: "Copy verse with link",
      },
    };
  }
  let more_texts = {
    eng: "More apps",
    urd: "مزید ایپس",
    tgl: "Iba pang app",
    spa: "Más apps",
    por: "Mais apps",
    ind: "Aplikasi lain",
    fra: "Autres applis",
    jpn: "その他のアプリ",
    vie: "Thêm ứng dụng",
    swh: "Programu zaidi",
    ukr: "Більше застосунків",
    pol: "Więcej aplikacji",
    ron: "Mai multe aplicații",
    deu: "Weitere Apps",
    rus: "Другие приложения",
    hin: "और ऐप",
    ben: "আরও অ্যাপ",
    cmn: "更多应用",
    tam: "மேலும் ஆப்கள்",
    hat: "Plis aplikasyon",
    npi: "थप एपहरू",
    translated_from: {
      urd: "More apps",
      tgl: "More apps",
      spa: "More apps",
      por: "More apps",
      ind: "More apps",
      fra: "More apps",
      jpn: "More apps",
      vie: "More apps",
      swh: "More apps",
      ukr: "More apps",
      pol: "More apps",
      ron: "More apps",
      deu: "More apps",
      rus: "More apps",
      hin: "More apps",
      ben: "More apps",
      cmn: "More apps",
      tam: "More apps",
      hat: "More apps",
      npi: "More apps",
    },
  };
  async function more() {
    "the phone's own share sheet, for any app not on the card. The phone refuses it after the first in a page until a refresh (InvalidStateError on the human's phone, 2026-11-29), and nothing a page does closes it, so a refusal is said with an X rather than left looking dead - every other button still works.";
    let done = await window_share(url);
    let refused = equal(done, "refused");
    if (refused) {
      let x = emoji_x_red();
      app_shared_toast(x);
    }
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
  ("2026-11-29, the order and the pictures the human asked for: the copies first, then the apps, then the phone's own sheet.");
  let copy_label = app_shared_text_reader_language(copy_texts);
  let copy_emoji = emoji_copy();
  app_shared_button(choices, copy_emoji + " " + copy_label, copy_alone);
  let link_label = app_shared_text_reader_language(link_texts);
  let link_emoji = emoji_link();
  app_shared_button(choices, link_emoji + " " + link_label, copy_with_link);
  app_shared_bible_share_card_extras(choices, extras);
  app_shared_bible_share_card_apps(choices, url, text, with_link);
  let more_label = app_shared_text_reader_language(more_texts);
  app_shared_button(choices, "📱 " + more_label, more);
}
