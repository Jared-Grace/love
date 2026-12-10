import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_word_search_google_text_get() {
  "What the button that looks a Bible word up on Google says, in the language the reader of this app reads.";
  let texts = {
    eng: "🔍 Search Google",
    urd: "🔍 گوگل پر تلاش کریں",
    tgl: "🔍 Maghanap sa Google",
    spa: "🔍 Buscar en Google",
    por: "🔍 Pesquisar no Google",
    ind: "🔍 Cari di Google",
    fra: "🔍 Rechercher sur Google",
    jpn: "🔍 Googleで検索",
    vie: "🔍 Tìm trên Google",
    swh: "🔍 Tafuta kwenye Google",
    ukr: "🔍 Шукати в Google",
    pol: "🔍 Szukaj w Google",
    ron: "🔍 Căutați pe Google",
    deu: "🔍 Bei Google suchen",
    rus: "🔍 Искать в Google",
    hin: "🔍 Google पर खोजें",
    ben: "🔍 Google-এ খুঁজুন",
    cmn: "🔍 用 Google 搜索",
    tam: "🔍 Google-இல் தேடுங்கள்",
    hat: "🔍 Chèche sou Google",
    translated_from: {
      urd: "🔍 Search Google",
      tgl: "🔍 Search Google",
      spa: "🔍 Search Google",
      por: "🔍 Search Google",
      ind: "🔍 Search Google",
      fra: "🔍 Search Google",
      jpn: "🔍 Search Google",
      vie: "🔍 Search Google",
      swh: "🔍 Search Google",
      ukr: "🔍 Search Google",
      pol: "🔍 Search Google",
      ron: "🔍 Search Google",
      deu: "🔍 Search Google",
      rus: "🔍 Search Google",
      hin: "🔍 Search Google",
      ben: "🔍 Search Google",
      cmn: "🔍 Search Google",
      tam: "🔍 Search Google",
      hat: "🔍 Search Google",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
