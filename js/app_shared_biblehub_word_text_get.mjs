import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_biblehub_word_text_get() {
  "What the button that opens a Bible word on BibleHub says, in the language the reader of this app reads.";
  let texts = {
    eng: "Open word in BibleHub",
    urd: "BibleHub پر لفظ کھولیں",
    tgl: "Buksan ang salita sa BibleHub",
    spa: "Abrir la palabra en BibleHub",
    por: "Abrir a palavra no BibleHub",
    ind: "Buka kata ini di BibleHub",
    fra: "Ouvrir le mot dans BibleHub",
    jpn: "BibleHubで単語を開く",
    vie: "Mở từ này trên BibleHub",
    swh: "Fungua neno katika BibleHub",
    ukr: "Відкрити слово в BibleHub",
    pol: "Otwórz słowo w BibleHub",
    ron: "Deschideți cuvântul în BibleHub",
    deu: "Wort in BibleHub öffnen",
    rus: "Открыть слово в BibleHub",
    hin: "शब्द को BibleHub में खोलें",
    ben: "শব্দটি BibleHub-এ খুলুন",
    cmn: "在 BibleHub 中打开这个词",
    tam: "வார்த்தையை BibleHub-இல் திறங்கள்",
    hat: "Louvri mo a nan BibleHub",
    translated_from: {
      urd: "Open word in BibleHub",
      tgl: "Open word in BibleHub",
      spa: "Open word in BibleHub",
      por: "Open word in BibleHub",
      ind: "Open word in BibleHub",
      fra: "Open word in BibleHub",
      jpn: "Open word in BibleHub",
      vie: "Open word in BibleHub",
      swh: "Open word in BibleHub",
      ukr: "Open word in BibleHub",
      pol: "Open word in BibleHub",
      ron: "Open word in BibleHub",
      deu: "Open word in BibleHub",
      rus: "Open word in BibleHub",
      hin: "Open word in BibleHub",
      ben: "Open word in BibleHub",
      cmn: "Open word in BibleHub",
      tam: "Open word in BibleHub",
      hat: "Open word in BibleHub",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
