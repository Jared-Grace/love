import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_bible_offline_unfinished_text(name) {
  "What one language's row says when its download did not get there, in the language the reader of this app reads.";
  "It asks rather than blames. Nothing the reader did stopped it, and the one thing that would help - looking at the connection - is offered as a question so that saying no to it costs nothing.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before:
        "That download did not finish. Would you like to check your connection and try ",
      after: " again?",
    },
    urd: {
      before: "وہ ڈاؤن لوڈ مکمل نہیں ہوا۔ کیا آپ اپنا کنکشن دیکھ کر ",
      after: " دوبارہ آزمانا چاہیں گے؟",
    },
    tgl: {
      before:
        "Hindi natapos ang pag-download na iyon. Gusto mo bang suriin ang iyong koneksyon at subukan muli ang ",
      after: "?",
    },
    spa: {
      before:
        "Esa descarga no terminó. ¿Quieres revisar tu conexión e intentar ",
      after: " de nuevo?",
    },
    por: {
      before:
        "Esse download não terminou. Quer verificar sua conexão e tentar ",
      after: " de novo?",
    },
    ind: {
      before:
        "Unduhan itu belum selesai. Maukah kamu memeriksa koneksimu dan mencoba ",
      after: " lagi?",
    },
    fra: {
      before:
        "Ce téléchargement n'a pas fini. Voulez-vous vérifier votre connexion et réessayer ",
      after: " ?",
    },
    jpn: {
      before: "ダウンロードが完了しませんでした。接続を確認して、",
      after: "をもう一度試しますか？",
    },
    vie: {
      before:
        "Lần tải đó chưa xong. Bạn có muốn kiểm tra kết nối rồi thử tải lại ",
      after: " không?",
    },
    swh: {
      before:
        "Upakuaji huo haukumaliza. Ungependa kuangalia muunganisho wako na kujaribu ",
      after: " tena?",
    },
    ukr: {
      before:
        "Це завантаження не завершилося. Хочете перевірити з'єднання і ще раз спробувати ",
      after: "?",
    },
    pol: {
      before:
        "To pobieranie się nie zakończyło. Czy chcesz sprawdzić połączenie i ponownie spróbować pobrać: ",
      after: "?",
    },
    ron: {
      before:
        "Descărcarea nu s-a terminat. Doriți să verificați conexiunea și să încercați din nou: ",
      after: "?",
    },
    deu: {
      before:
        "Dieser Download wurde nicht fertig. Möchten Sie Ihre Verbindung prüfen und ",
      after: " erneut versuchen?",
    },
    rus: {
      before:
        "Эта загрузка не завершилась. Хотите проверить подключение и снова попробовать загрузить ",
      after: "?",
    },
    hin: {
      before: "वह डाउनलोड पूरा नहीं हुआ। क्या आप अपना कनेक्शन जाँचकर ",
      after: " फिर से आज़माना चाहेंगे?",
    },
    ben: {
      before: "ওই ডাউনলোডটি শেষ হয়নি। আপনি কি সংযোগ পরীক্ষা করে ",
      after: " আবার চেষ্টা করতে চান?",
    },
    cmn: {
      before: "那次下载没有完成。要检查网络连接后再试一次下载",
      after: "吗？",
    },
    tam: {
      before: "அந்தப் பதிவிறக்கம் முடியவில்லை. உங்கள் இணைப்பைச் சரிபார்த்து ",
      after: " மீண்டும் முயல விரும்புகிறீர்களா?",
    },
    hat: {
      before:
        "Telechajman sa a pa t fini. Èske ou ta renmen tcheke koneksyon w epi eseye ",
      after: " ankò?",
    },
    npi: {
      before: "त्यो डाउनलोड पूरा भएन। के तपाईं आफ्नो इन्टरनेट जाँचेर ",
      after: " फेरि प्रयास गर्न चाहनुहुन्छ?",
    },
    translated_from: {
      urd: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      tgl: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      spa: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      por: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      ind: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      fra: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      jpn: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      vie: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      swh: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      ukr: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      pol: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      ron: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      deu: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      rus: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      hin: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      ben: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      cmn: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      tam: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      hat: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
      npi: {
        before:
          "That download did not finish. Would you like to check your connection and try ",
        after: " again?",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, name);
  return text;
}
