import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_bible_offline_free_text(name) {
  "What the button that gives back the space one saved language is using says, in the language the reader of this app reads.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: "Free the space ",
      after: " uses",
    },
    urd: {
      before: "",
      after: " کی جگہ خالی کریں",
    },
    tgl: {
      before: "Bakantehin ang espasyong ginagamit ng ",
      after: "",
    },
    spa: {
      before: "Liberar el espacio que usa ",
      after: "",
    },
    por: {
      before: "Liberar o espaço que ",
      after: " usa",
    },
    ind: {
      before: "Kosongkan ruang yang dipakai ",
      after: "",
    },
    fra: {
      before: "Libérer l'espace utilisé par ",
      after: "",
    },
    jpn: {
      before: "",
      after: "が使っている容量を解放する",
    },
    vie: {
      before: "Giải phóng dung lượng mà ",
      after: " đang dùng",
    },
    swh: {
      before: "Futa nafasi ambayo ",
      after: " inatumia",
    },
    ukr: {
      before: "Звільнити місце, яке займає ",
      after: "",
    },
    pol: {
      before: "Zwolnij miejsce zajmowane przez: ",
      after: "",
    },
    ron: {
      before: "Eliberați spațiul ocupat de: ",
      after: "",
    },
    deu: {
      before: "Den Speicher freigeben, den ",
      after: " belegt",
    },
    rus: {
      before: "Освободить место, которое занимает ",
      after: "",
    },
    hin: {
      before: "",
      after: " जितनी जगह लेती है, उसे खाली करें",
    },
    ben: {
      before: "",
      after: " যে জায়গা নেয় তা খালি করুন",
    },
    cmn: {
      before: "释放",
      after: "占用的空间",
    },
    tam: {
      before: "",
      after: " பயன்படுத்தும் இடத்தை விடுவியுங்கள்",
    },
    hat: {
      before: "Libere espas ",
      after: " ap itilize a",
    },
    npi: {
      before: "",
      after: " ले लिएको ठाउँ खाली गर्नुहोस्",
    },
    translated_from: {
      urd: {
        before: "Free the space ",
        after: " uses",
      },
      tgl: {
        before: "Free the space ",
        after: " uses",
      },
      spa: {
        before: "Free the space ",
        after: " uses",
      },
      por: {
        before: "Free the space ",
        after: " uses",
      },
      ind: {
        before: "Free the space ",
        after: " uses",
      },
      fra: {
        before: "Free the space ",
        after: " uses",
      },
      jpn: {
        before: "Free the space ",
        after: " uses",
      },
      vie: {
        before: "Free the space ",
        after: " uses",
      },
      swh: {
        before: "Free the space ",
        after: " uses",
      },
      ukr: {
        before: "Free the space ",
        after: " uses",
      },
      pol: {
        before: "Free the space ",
        after: " uses",
      },
      ron: {
        before: "Free the space ",
        after: " uses",
      },
      deu: {
        before: "Free the space ",
        after: " uses",
      },
      rus: {
        before: "Free the space ",
        after: " uses",
      },
      hin: {
        before: "Free the space ",
        after: " uses",
      },
      ben: {
        before: "Free the space ",
        after: " uses",
      },
      cmn: {
        before: "Free the space ",
        after: " uses",
      },
      tam: {
        before: "Free the space ",
        after: " uses",
      },
      hat: {
        before: "Free the space ",
        after: " uses",
      },
      npi: {
        before: "Free the space ",
        after: " uses",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, name);
  return text;
}
