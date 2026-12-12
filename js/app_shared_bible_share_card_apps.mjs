import { arguments_assert } from "./arguments_assert.mjs";
import { clipboard_copy } from "./clipboard_copy.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { window_open } from "./window_open.mjs";
import { window_open_url_prefix_query } from "./window_open_url_prefix_query.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
export function app_shared_bible_share_card_apps(
  choices,
  url,
  text,
  with_link,
) {
  "the share card's three apps: Facebook opened with the verse alone copied, ready to paste into a new post; Messenger a message to one person, WhatsApp a message carrying the verse words as well, because a WhatsApp message shows no preview text of its own the way a Facebook post does.";
  "Each app's name is the same in every language the readers offer - each app calls itself by its own name in Urdu and Japanese as well - so its saying is written out once per language with the same word, which is what lets the check on untranslated words see it was decided rather than missed. The pictures are the nearest emoji, since none of the three has one of its own: a blue book, a speech bubble, a green circle.";
  arguments_assert(arguments, 4);
  async function facebook() {
    "2026-12-09, asked for by the human: Facebook seemed to show a post carrying a link to fewer people than a verse by itself, so Facebook gets the verse alone and no link; a reader who wants the link copies the verse with its link from the card. Facebook lets no page put words into a new post - its share address takes a link and nothing else - so the verse is copied first and Facebook is opened, ready for it to be pasted.";
    await clipboard_copy(text);
    let check = emoji_check();
    app_shared_toast(check);
    window_open("https://www.facebook.com/");
  }
  function messenger() {
    window_open_url_prefix_query("fb-messenger://share/?link=", url);
  }
  function whatsapp() {
    window_open_url_prefix_query("https://wa.me/?text=", with_link);
  }
  let facebook_label = app_shared_text_reader_language({
    eng: "Facebook",
    urd: "Facebook",
    tgl: "Facebook",
    spa: "Facebook",
    por: "Facebook",
    ind: "Facebook",
    fra: "Facebook",
    jpn: "Facebook",
    vie: "Facebook",
    swh: "Facebook",
    ukr: "Facebook",
    pol: "Facebook",
    ron: "Facebook",
    deu: "Facebook",
    rus: "Facebook",
    hin: "Facebook",
    ben: "Facebook",
    cmn: "Facebook",
    tam: "Facebook",
    hat: "Facebook",
    npi: "Facebook",
    translated_from: {
      urd: "Facebook",
      tgl: "Facebook",
      spa: "Facebook",
      por: "Facebook",
      ind: "Facebook",
      fra: "Facebook",
      jpn: "Facebook",
      vie: "Facebook",
      swh: "Facebook",
      ukr: "Facebook",
      pol: "Facebook",
      ron: "Facebook",
      deu: "Facebook",
      rus: "Facebook",
      hin: "Facebook",
      ben: "Facebook",
      cmn: "Facebook",
      tam: "Facebook",
      hat: "Facebook",
      npi: "Facebook",
    },
  });
  app_shared_button(choices, "📘 " + facebook_label, facebook);
  let messenger_label = app_shared_text_reader_language({
    eng: "Messenger",
    urd: "Messenger",
    tgl: "Messenger",
    spa: "Messenger",
    por: "Messenger",
    ind: "Messenger",
    fra: "Messenger",
    jpn: "Messenger",
    vie: "Messenger",
    swh: "Messenger",
    ukr: "Messenger",
    pol: "Messenger",
    ron: "Messenger",
    deu: "Messenger",
    rus: "Messenger",
    hin: "Messenger",
    ben: "Messenger",
    cmn: "Messenger",
    tam: "Messenger",
    hat: "Messenger",
    npi: "Messenger",
    translated_from: {
      urd: "Messenger",
      tgl: "Messenger",
      spa: "Messenger",
      por: "Messenger",
      ind: "Messenger",
      fra: "Messenger",
      jpn: "Messenger",
      vie: "Messenger",
      swh: "Messenger",
      ukr: "Messenger",
      pol: "Messenger",
      ron: "Messenger",
      deu: "Messenger",
      rus: "Messenger",
      hin: "Messenger",
      ben: "Messenger",
      cmn: "Messenger",
      tam: "Messenger",
      hat: "Messenger",
      npi: "Messenger",
    },
  });
  app_shared_button(choices, "💬 " + messenger_label, messenger);
  let whatsapp_label = app_shared_text_reader_language({
    eng: "WhatsApp",
    urd: "WhatsApp",
    tgl: "WhatsApp",
    spa: "WhatsApp",
    por: "WhatsApp",
    ind: "WhatsApp",
    fra: "WhatsApp",
    jpn: "WhatsApp",
    vie: "WhatsApp",
    swh: "WhatsApp",
    ukr: "WhatsApp",
    pol: "WhatsApp",
    ron: "WhatsApp",
    deu: "WhatsApp",
    rus: "WhatsApp",
    hin: "WhatsApp",
    ben: "WhatsApp",
    cmn: "WhatsApp",
    tam: "WhatsApp",
    hat: "WhatsApp",
    npi: "WhatsApp",
    translated_from: {
      urd: "WhatsApp",
      tgl: "WhatsApp",
      spa: "WhatsApp",
      por: "WhatsApp",
      ind: "WhatsApp",
      fra: "WhatsApp",
      jpn: "WhatsApp",
      vie: "WhatsApp",
      swh: "WhatsApp",
      ukr: "WhatsApp",
      pol: "WhatsApp",
      ron: "WhatsApp",
      deu: "WhatsApp",
      rus: "WhatsApp",
      hin: "WhatsApp",
      ben: "WhatsApp",
      cmn: "WhatsApp",
      tam: "WhatsApp",
      hat: "WhatsApp",
      npi: "WhatsApp",
    },
  });
  app_shared_button(choices, "🟢 " + whatsapp_label, whatsapp);
}
