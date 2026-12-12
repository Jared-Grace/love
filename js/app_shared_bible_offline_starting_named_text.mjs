import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_bible_offline_starting_named_text(name) {
  "What one language's own line says between the press and the first thing arriving, in the language the reader of this app reads, when several are being fetched beside each other.";
  "The name is said here and left out of the single-row wording, because there the row it sits in already says which language it belongs to. Several lines under one button do not, and a count with no name on it belongs to any of them.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: "Starting the download of ",
      after: "",
    },
    urd: {
      before: "",
      after: " کا ڈاؤن لوڈ شروع ہو رہا ہے",
    },
    tgl: {
      before: "Sinisimulan ang pag-download ng ",
      after: "",
    },
    spa: {
      before: "Iniciando la descarga de ",
      after: "",
    },
    por: {
      before: "Iniciando o download de ",
      after: "",
    },
    ind: {
      before: "Memulai unduhan ",
      after: "",
    },
    fra: {
      before: "Démarrage du téléchargement de ",
      after: "",
    },
    jpn: {
      before: "",
      after: "のダウンロードを開始しています",
    },
    vie: {
      before: "Đang bắt đầu tải ",
      after: "",
    },
    swh: {
      before: "Tunaanza kupakua ",
      after: "",
    },
    ukr: {
      before: "Починаємо завантажувати ",
      after: "",
    },
    pol: {
      before: "Rozpoczynanie pobierania: ",
      after: "",
    },
    ron: {
      before: "Începe descărcarea: ",
      after: "",
    },
    deu: {
      before: "Der Download von ",
      after: " wird gestartet",
    },
    rus: {
      before: "Начинаем загрузку: ",
      after: "",
    },
    hin: {
      before: "",
      after: " का डाउनलोड शुरू हो रहा है",
    },
    ben: {
      before: "",
      after: " ডাউনলোড শুরু হচ্ছে",
    },
    cmn: {
      before: "正在开始下载",
      after: "",
    },
    tam: {
      before: "",
      after: " பதிவிறக்கத்தைத் தொடங்குகிறோம்",
    },
    hat: {
      before: "N ap kòmanse telechaje ",
      after: "",
    },
    npi: {
      before: "",
      after: " को डाउनलोड सुरु गर्दै",
    },
    translated_from: {
      urd: {
        before: "Starting the download of ",
        after: "",
      },
      tgl: {
        before: "Starting the download of ",
        after: "",
      },
      spa: {
        before: "Starting the download of ",
        after: "",
      },
      por: {
        before: "Starting the download of ",
        after: "",
      },
      ind: {
        before: "Starting the download of ",
        after: "",
      },
      fra: {
        before: "Starting the download of ",
        after: "",
      },
      jpn: {
        before: "Starting the download of ",
        after: "",
      },
      vie: {
        before: "Starting the download of ",
        after: "",
      },
      swh: {
        before: "Starting the download of ",
        after: "",
      },
      ukr: {
        before: "Starting the download of ",
        after: "",
      },
      pol: {
        before: "Starting the download of ",
        after: "",
      },
      ron: {
        before: "Starting the download of ",
        after: "",
      },
      deu: {
        before: "Starting the download of ",
        after: "",
      },
      rus: {
        before: "Starting the download of ",
        after: "",
      },
      hin: {
        before: "Starting the download of ",
        after: "",
      },
      ben: {
        before: "Starting the download of ",
        after: "",
      },
      cmn: {
        before: "Starting the download of ",
        after: "",
      },
      tam: {
        before: "Starting the download of ",
        after: "",
      },
      hat: {
        before: "Starting the download of ",
        after: "",
      },
      npi: {
        before: "Starting the download of ",
        after: "",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, name);
  return text;
}
