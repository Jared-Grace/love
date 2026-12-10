import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_word_ask_ai_text_get() {
  "What the quiet label in front of the buttons that ask an AI about a Bible word says, in the language the reader of this app reads.";
  let texts = {
    eng: "Ask an AI:",
    urd: "کسی AI سے پوچھیں:",
    tgl: "Magtanong sa isang AI:",
    spa: "Pregunta a una IA:",
    por: "Pergunte a uma IA:",
    ind: "Tanya AI:",
    fra: "Demander à une IA :",
    jpn: "AIに聞く：",
    vie: "Hỏi AI:",
    swh: "Uliza AI:",
    ukr: "Запитати ШІ:",
    pol: "Zapytaj AI:",
    ron: "Întrebați un AI:",
    deu: "Eine KI fragen:",
    rus: "Спросить ИИ:",
    hin: "किसी AI से पूछें:",
    ben: "কোনো AI-কে জিজ্ঞাসা করুন:",
    cmn: "问 AI：",
    tam: "ஒரு AI-யிடம் கேளுங்கள்:",
    hat: "Mande yon AI:",
    translated_from: {
      urd: "Ask an AI:",
      tgl: "Ask an AI:",
      spa: "Ask an AI:",
      por: "Ask an AI:",
      ind: "Ask an AI:",
      fra: "Ask an AI:",
      jpn: "Ask an AI:",
      vie: "Ask an AI:",
      swh: "Ask an AI:",
      ukr: "Ask an AI:",
      pol: "Ask an AI:",
      ron: "Ask an AI:",
      deu: "Ask an AI:",
      rus: "Ask an AI:",
      hin: "Ask an AI:",
      ben: "Ask an AI:",
      cmn: "Ask an AI:",
      tam: "Ask an AI:",
      hat: "Ask an AI:",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
