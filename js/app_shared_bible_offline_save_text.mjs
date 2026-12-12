import { app_shared_bible_offline_arrow_text } from "./app_shared_bible_offline_arrow_text.mjs";
import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_bible_offline_save_text(name) {
  "What the button that keeps one language on this device says, in the language the reader of this app reads.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: " Save ",
      after: "",
    },
    urd: {
      before: " ",
      after: " محفوظ کریں",
    },
    tgl: {
      before: " I-save ang ",
      after: "",
    },
    spa: {
      before: " Guardar ",
      after: "",
    },
    por: {
      before: " Guardar ",
      after: "",
    },
    ind: {
      before: " Simpan ",
      after: "",
    },
    fra: {
      before: " Enregistrer ",
      after: "",
    },
    jpn: {
      before: " ",
      after: "を保存",
    },
    vie: {
      before: " Lưu ",
      after: "",
    },
    swh: {
      before: " Hifadhi ",
      after: "",
    },
    ukr: {
      before: " Зберегти ",
      after: "",
    },
    pol: {
      before: " Zapisz: ",
      after: "",
    },
    ron: {
      before: " Salvați: ",
      after: "",
    },
    deu: {
      before: " ",
      after: " speichern",
    },
    rus: {
      before: " Сохранить: ",
      after: "",
    },
    hin: {
      before: " ",
      after: " सहेजें",
    },
    ben: {
      before: " ",
      after: " সংরক্ষণ করুন",
    },
    cmn: {
      before: " 保存",
      after: "",
    },
    tam: {
      before: " ",
      after: " சேமியுங்கள்",
    },
    hat: {
      before: " Sove ",
      after: "",
    },
    npi: {
      before: " ",
      after: " सुरक्षित गर्नुहोस्",
    },
    translated_from: {
      urd: {
        before: " Save ",
        after: "",
      },
      tgl: {
        before: " Save ",
        after: "",
      },
      spa: {
        before: " Save ",
        after: "",
      },
      por: {
        before: " Save ",
        after: "",
      },
      ind: {
        before: " Save ",
        after: "",
      },
      fra: {
        before: " Save ",
        after: "",
      },
      jpn: {
        before: " Save ",
        after: "",
      },
      vie: {
        before: " Save ",
        after: "",
      },
      swh: {
        before: " Save ",
        after: "",
      },
      ukr: {
        before: " Save ",
        after: "",
      },
      pol: {
        before: " Save ",
        after: "",
      },
      ron: {
        before: " Save ",
        after: "",
      },
      deu: {
        before: " Save ",
        after: "",
      },
      rus: {
        before: " Save ",
        after: "",
      },
      hin: {
        before: " Save ",
        after: "",
      },
      ben: {
        before: " Save ",
        after: "",
      },
      cmn: {
        before: " Save ",
        after: "",
      },
      tam: {
        before: " Save ",
        after: "",
      },
      hat: {
        before: " Save ",
        after: "",
      },
      npi: {
        before: " Save ",
        after: "",
      },
    },
  };
  let words = app_shared_text_reader_language_around(parts, name);
  let text = app_shared_bible_offline_arrow_text(words);
  return text;
}
