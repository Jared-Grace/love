import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_verse_next_text_get() {
  "What the button on to the verse after this one says, in the language the reader of this app reads.";
  "Its neighbour going the other way says why this is a whole phrase rather than a word beside a word. The Urdu here is the pair that proves it: the two sayings differ in their first word, and that word is chosen by the verse and not by the going-on.";
  let texts = {
    eng: "Next verse",
    urd: "اگلی آیت",
    tgl: "Susunod na talata",
    spa: "Versículo siguiente",
    por: "Próximo versículo",
    ind: "Ayat berikutnya",
    fra: "Verset suivant",
    jpn: "次の節",
    vie: "Câu tiếp theo",
    swh: "Mstari unaofuata",
    ukr: "Наступний вірш",
    pol: "Następny werset",
    ron: "Versetul următor",
    deu: "Nächster Vers",
    rus: "Следующий стих",
    hin: "अगला पद",
    ben: "পরের পদ",
    cmn: "下一节",
    tam: "அடுத்த வசனம்",
    hat: "Vèsè apre a",
    npi: "अर्को पद",
    translated_from: {
      urd: "Next verse",
      tgl: "Next verse",
      spa: "Next verse",
      por: "Next verse",
      ind: "Next verse",
      fra: "Next verse",
      jpn: "Next verse",
      vie: "Next verse",
      swh: "Next verse",
      ukr: "Next verse",
      pol: "Next verse",
      ron: "Next verse",
      deu: "Next verse",
      rus: "Next verse",
      hin: "Next verse",
      ben: "Next verse",
      cmn: "Next verse",
      tam: "Next verse",
      hat: "Next verse",
      npi: "Next verse",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
