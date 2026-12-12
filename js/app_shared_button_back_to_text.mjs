import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { text_combine } from "./text_combine.mjs";
import { app_shared_button_back_arrow } from "./app_shared_button_back_arrow.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_button_back_to_text(destination) {
  "What a way out says when it can name where it leads, in the language the reader of this app reads - so a reader can see what pressing it will hand them before they press it.";
  "English says back to and then the place; Urdu says the place and then the words that mean back to it, so each language gets what stands before the place and what stands after it.";
  "The arrow is not written out per language, because it is the same arrow the plain way out wears and it already faces the way back for whoever is reading. Only the words differ between languages; which way an arrow points differs by which way the reader reads, and the two are asked separately.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: " Back to ",
      after: "",
    },
    urd: {
      before: " ",
      after: " پر واپس",
    },
    tgl: {
      before: " Bumalik sa ",
      after: "",
    },
    spa: {
      before: " Volver a ",
      after: "",
    },
    por: {
      before: " Voltar para ",
      after: "",
    },
    ind: {
      before: " Kembali ke ",
      after: "",
    },
    fra: {
      before: " Retour à ",
      after: "",
    },
    jpn: {
      before: " ",
      after: "に戻る",
    },
    vie: {
      before: " Quay lại ",
      after: "",
    },
    swh: {
      before: " Rudi kwenye ",
      after: "",
    },
    ukr: {
      before: " Назад: ",
      after: "",
    },
    pol: {
      before: " Wróć do: ",
      after: "",
    },
    ron: {
      before: " Înapoi la: ",
      after: "",
    },
    deu: {
      before: " Zurück zu ",
      after: "",
    },
    rus: {
      before: " Назад: ",
      after: "",
    },
    hin: {
      before: " ",
      after: " पर वापस",
    },
    ben: {
      before: " ",
      after: "-এ ফিরে যান",
    },
    cmn: {
      before: " 返回",
      after: "",
    },
    tam: {
      before: " ",
      after: "-க்குத் திரும்புங்கள்",
    },
    hat: {
      before: " Retounen nan ",
      after: "",
    },
    npi: {
      before: " ",
      after: " मा फर्कनुहोस्",
    },
    translated_from: {
      urd: {
        before: " Back to ",
        after: "",
      },
      tgl: {
        before: " Back to ",
        after: "",
      },
      spa: {
        before: " Back to ",
        after: "",
      },
      por: {
        before: " Back to ",
        after: "",
      },
      ind: {
        before: " Back to ",
        after: "",
      },
      fra: {
        before: " Back to ",
        after: "",
      },
      jpn: {
        before: " Back to ",
        after: "",
      },
      vie: {
        before: " Back to ",
        after: "",
      },
      swh: {
        before: " Back to ",
        after: "",
      },
      ukr: {
        before: " Back to ",
        after: "",
      },
      pol: {
        before: " Back to ",
        after: "",
      },
      ron: {
        before: " Back to ",
        after: "",
      },
      deu: {
        before: " Back to ",
        after: "",
      },
      rus: {
        before: " Back to ",
        after: "",
      },
      hin: {
        before: " Back to ",
        after: "",
      },
      ben: {
        before: " Back to ",
        after: "",
      },
      cmn: {
        before: " Back to ",
        after: "",
      },
      tam: {
        before: " Back to ",
        after: "",
      },
      hat: {
        before: " Back to ",
        after: "",
      },
      npi: {
        before: " Back to ",
        after: "",
      },
    },
  };
  let words = app_shared_text_reader_language_around(parts, destination);
  let arrow = app_shared_button_back_arrow();
  let text = text_combine(arrow, words);
  return text;
}
