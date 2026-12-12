import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_link } from "./emoji_link.mjs";
import { text_combine } from "./text_combine.mjs";
export function html_button_share_text() {
  "what the button that hands something on to somebody else says, in the language the reader of this app reads, with the little chain link in front of it";
  let texts = {
    eng: " Share",
    urd: " شیئر کریں",
    tgl: " Ibahagi",
    spa: " Compartir",
    por: " Compartilhar",
    ind: " Bagikan",
    fra: " Partager",
    jpn: " 共有",
    vie: " Chia sẻ",
    swh: " Shiriki",
    ukr: " Поділитися",
    pol: " Udostępnij",
    ron: " Distribuiți",
    deu: " Teilen",
    rus: " Поделиться",
    hin: " शेयर करें",
    ben: " শেয়ার করুন",
    cmn: " 分享",
    tam: " பகிர்",
    hat: " Pataje",
    npi: " सेयर गर्नुहोस्",
    translated_from: {
      urd: " Share",
      tgl: " Share",
      spa: " Share",
      por: " Share",
      ind: " Share",
      fra: " Share",
      jpn: " Share",
      vie: " Share",
      swh: " Share",
      ukr: " Share",
      pol: " Share",
      ron: " Share",
      deu: " Share",
      rus: " Share",
      hin: " Share",
      ben: " Share",
      cmn: " Share",
      tam: " Share",
      hat: " Share",
      npi: " Share",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_link();
  let c = text_combine(left, label);
  return c;
}
