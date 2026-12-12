import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_verse_previous_text_get() {
  "What the button back to the verse before this one says, in the language the reader of this app reads.";
  "The whole phrase and not a word of it. The Urdu for the one before is not the same word beside a verse as it is beside a chapter, so a reader whose language changes the word by what follows it gets the wrong one from anything assembled a word at a time, and gets it as fluent writing rather than as a fault anybody can see.";
  "No arrow in it. Which side the arrow stands on and which way it points follow the direction the reader reads in, not the language, and two things that change for different reasons cannot share one piece of writing.";
  let texts = {
    eng: "Previous verse",
    urd: "پچھلی آیت",
    tgl: "Nakaraang talata",
    spa: "Versículo anterior",
    por: "Versículo anterior",
    ind: "Ayat sebelumnya",
    fra: "Verset précédent",
    jpn: "前の節",
    vie: "Câu trước",
    swh: "Mstari uliotangulia",
    ukr: "Попередній вірш",
    pol: "Poprzedni werset",
    ron: "Versetul anterior",
    deu: "Vorheriger Vers",
    rus: "Предыдущий стих",
    hin: "पिछला पद",
    ben: "আগের পদ",
    cmn: "上一节",
    tam: "முந்தைய வசனம்",
    hat: "Vèsè anvan an",
    npi: "अघिल्लो पद",
    translated_from: {
      urd: "Previous verse",
      tgl: "Previous verse",
      spa: "Previous verse",
      por: "Previous verse",
      ind: "Previous verse",
      fra: "Previous verse",
      jpn: "Previous verse",
      vie: "Previous verse",
      swh: "Previous verse",
      ukr: "Previous verse",
      pol: "Previous verse",
      ron: "Previous verse",
      deu: "Previous verse",
      rus: "Previous verse",
      hin: "Previous verse",
      ben: "Previous verse",
      cmn: "Previous verse",
      tam: "Previous verse",
      hat: "Previous verse",
      npi: "Previous verse",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
