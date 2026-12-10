import { app_shared_text_reader_language_copy } from "./app_shared_text_reader_language_copy.mjs";
export function app_shared_bible_sermon_copy_text() {
  "what the button that copies the sermon alone says, in the language the reader of this app reads, with the little clipboard in front of it";
  let texts = {
    eng: " Copy sermon",
    urd: " واعظ کاپی کریں",
    tgl: " Kopyahin ang sermon",
    spa: " Copiar sermón",
    por: " Copiar sermão",
    ind: " Salin khotbah",
    fra: " Copier le sermon",
    jpn: " 説教をコピー",
    vie: " Sao chép bài giảng",
    swh: " Nakili mahubiri",
    ukr: " Копіювати проповідь",
    pol: " Kopiuj kazanie",
    ron: " Copiați predica",
    deu: " Predigt kopieren",
    rus: " Копировать проповедь",
    hin: " उपदेश कॉपी करें",
    ben: " উপদেশ কপি করুন",
    cmn: " 复制讲道",
    tam: " பிரசங்கத்தை நகலெடுங்கள்",
    hat: " Kopye predikasyon an",
    translated_from: {
      urd: " Copy sermon",
      tgl: " Copy sermon",
      spa: " Copy sermon",
      por: " Copy sermon",
      ind: " Copy sermon",
      fra: " Copy sermon",
      jpn: " Copy sermon",
      vie: " Copy sermon",
      swh: " Copy sermon",
      ukr: " Copy sermon",
      pol: " Copy sermon",
      ron: " Copy sermon",
      deu: " Copy sermon",
      rus: " Copy sermon",
      hin: " Copy sermon",
      ben: " Copy sermon",
      cmn: " Copy sermon",
      tam: " Copy sermon",
      hat: " Copy sermon",
    },
  };
  let c = app_shared_text_reader_language_copy(texts);
  return c;
}
