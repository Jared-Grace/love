import { app_shared_text_reader_language_copy } from "./app_shared_text_reader_language_copy.mjs";
export function html_button_copy_text() {
  "what the button that takes a copy of something says, in the language the reader of this app reads, with the little clipboard in front of it";
  let texts = {
    eng: " Copy",
    urd: " کاپی کریں",
    tgl: " Kopyahin",
    spa: " Copiar",
    por: " Copiar",
    ind: " Salin",
    fra: " Copier",
    jpn: " コピー",
    vie: " Sao chép",
    swh: " Nakili",
    ukr: " Копіювати",
    pol: " Kopiuj",
    ron: " Copiați",
    deu: " Kopieren",
    rus: " Копировать",
    hin: " कॉपी करें",
    ben: " কপি করুন",
    cmn: " 复制",
    tam: " நகலெடு",
    hat: " Kopye",
    translated_from: {
      urd: " Copy",
      tgl: " Copy",
      spa: " Copy",
      por: " Copy",
      ind: " Copy",
      fra: " Copy",
      jpn: " Copy",
      vie: " Copy",
      swh: " Copy",
      ukr: " Copy",
      pol: " Copy",
      ron: " Copy",
      deu: " Copy",
      rus: " Copy",
      hin: " Copy",
      ben: " Copy",
      cmn: " Copy",
      tam: " Copy",
      hat: " Copy",
    },
  };
  let c = app_shared_text_reader_language_copy(texts);
  return c;
}
