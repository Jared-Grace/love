import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_bible_offline_freeing_text(name) {
  "What stands in place of the button while one language's space is being given back, in the language the reader of this app reads.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: "Freeing the space ",
      after: " uses",
    },
    urd: {
      before: "",
      after: " کی جگہ خالی کی جا رہی ہے",
    },
    tgl: {
      before: "Binabakante ang espasyong ginagamit ng ",
      after: "",
    },
    spa: {
      before: "Liberando el espacio que usa ",
      after: "",
    },
    por: {
      before: "Liberando o espaço que ",
      after: " usa",
    },
    ind: {
      before: "Mengosongkan ruang yang dipakai ",
      after: "",
    },
    fra: {
      before: "Libération de l'espace utilisé par ",
      after: "",
    },
    jpn: {
      before: "",
      after: "が使っている容量を解放しています",
    },
    vie: {
      before: "Đang giải phóng dung lượng mà ",
      after: " đang dùng",
    },
    swh: {
      before: "Tunafuta nafasi ambayo ",
      after: " inatumia",
    },
    ukr: {
      before: "Звільняємо місце, яке займає ",
      after: "",
    },
    pol: {
      before: "Zwalnianie miejsca zajmowanego przez: ",
      after: "",
    },
    ron: {
      before: "Se eliberează spațiul ocupat de: ",
      after: "",
    },
    deu: {
      before: "Der Speicher, den ",
      after: " belegt, wird freigegeben",
    },
    rus: {
      before: "Освобождается место, которое занимает ",
      after: "",
    },
    hin: {
      before: "",
      after: " जितनी जगह लेती है, उसे खाली किया जा रहा है",
    },
    ben: {
      before: "",
      after: " যে জায়গা নেয় তা খালি করা হচ্ছে",
    },
    cmn: {
      before: "正在释放",
      after: "占用的空间",
    },
    tam: {
      before: "",
      after: " பயன்படுத்தும் இடம் விடுவிக்கப்படுகிறது",
    },
    hat: {
      before: "N ap libere espas ",
      after: " ap itilize a",
    },
    npi: {
      before: "",
      after: " ले लिएको ठाउँ खाली गर्दै",
    },
    translated_from: {
      urd: {
        before: "Freeing the space ",
        after: " uses",
      },
      tgl: {
        before: "Freeing the space ",
        after: " uses",
      },
      spa: {
        before: "Freeing the space ",
        after: " uses",
      },
      por: {
        before: "Freeing the space ",
        after: " uses",
      },
      ind: {
        before: "Freeing the space ",
        after: " uses",
      },
      fra: {
        before: "Freeing the space ",
        after: " uses",
      },
      jpn: {
        before: "Freeing the space ",
        after: " uses",
      },
      vie: {
        before: "Freeing the space ",
        after: " uses",
      },
      swh: {
        before: "Freeing the space ",
        after: " uses",
      },
      ukr: {
        before: "Freeing the space ",
        after: " uses",
      },
      pol: {
        before: "Freeing the space ",
        after: " uses",
      },
      ron: {
        before: "Freeing the space ",
        after: " uses",
      },
      deu: {
        before: "Freeing the space ",
        after: " uses",
      },
      rus: {
        before: "Freeing the space ",
        after: " uses",
      },
      hin: {
        before: "Freeing the space ",
        after: " uses",
      },
      ben: {
        before: "Freeing the space ",
        after: " uses",
      },
      cmn: {
        before: "Freeing the space ",
        after: " uses",
      },
      tam: {
        before: "Freeing the space ",
        after: " uses",
      },
      hat: {
        before: "Freeing the space ",
        after: " uses",
      },
      npi: {
        before: "Freeing the space ",
        after: " uses",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, name);
  return text;
}
