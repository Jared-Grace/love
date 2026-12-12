import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_bible_offline_unfinished_all_text(names) {
  "What the save-them-all button says when some of them did not get there, in the language the reader of this app reads, naming the ones that did not.";
  "The ones that did finish are not listed. What the reader needs is what is still missing, and a list of everything would bury it.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: "These did not finish: ",
      after: ". Would you like to check your connection and try them again?",
    },
    urd: {
      before: "یہ مکمل نہیں ہوئیں: ",
      after: "۔ کیا آپ اپنا کنکشن دیکھ کر انہیں دوبارہ آزمانا چاہیں گے؟",
    },
    tgl: {
      before: "Hindi natapos ang mga ito: ",
      after:
        ". Gusto mo bang suriin ang iyong koneksyon at subukan muli ang mga ito?",
    },
    spa: {
      before: "Estos no terminaron: ",
      after: ". ¿Quieres revisar tu conexión e intentarlo de nuevo?",
    },
    por: {
      before: "Estes não terminaram: ",
      after: ". Quer verificar sua conexão e tentar de novo?",
    },
    ind: {
      before: "Ini belum selesai: ",
      after: ". Maukah kamu memeriksa koneksimu dan mencobanya lagi?",
    },
    fra: {
      before: "Ceux-ci n'ont pas fini : ",
      after: ". Voulez-vous vérifier votre connexion et réessayer ?",
    },
    jpn: {
      before: "次のものが完了しませんでした：",
      after: "。接続を確認して、もう一度試しますか？",
    },
    vie: {
      before: "Những mục này chưa tải xong: ",
      after: ". Bạn có muốn kiểm tra kết nối rồi thử lại không?",
    },
    swh: {
      before: "Hivi havikumaliza: ",
      after: ". Ungependa kuangalia muunganisho wako na kujaribu tena?",
    },
    ukr: {
      before: "Ці не завершилися: ",
      after: ". Хочете перевірити з'єднання і спробувати ще раз?",
    },
    pol: {
      before: "Te pobrania się nie zakończyły: ",
      after: ". Czy chcesz sprawdzić połączenie i spróbować ponownie?",
    },
    ron: {
      before: "Acestea nu s-au terminat: ",
      after: ". Doriți să verificați conexiunea și să încercați din nou?",
    },
    deu: {
      before: "Diese wurden nicht fertig: ",
      after: ". Möchten Sie Ihre Verbindung prüfen und es erneut versuchen?",
    },
    rus: {
      before: "Это не загрузилось до конца: ",
      after: ". Хотите проверить подключение и попробовать снова?",
    },
    hin: {
      before: "ये पूरे नहीं हुए: ",
      after: "। क्या आप अपना कनेक्शन जाँचकर इन्हें फिर से आज़माना चाहेंगे?",
    },
    ben: {
      before: "এগুলি শেষ হয়নি: ",
      after: "। আপনি কি সংযোগ পরীক্ষা করে আবার চেষ্টা করতে চান?",
    },
    cmn: {
      before: "以下未完成：",
      after: "。要检查网络连接后再试一次吗？",
    },
    tam: {
      before: "இவை முடியவில்லை: ",
      after: ". உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயல விரும்புகிறீர்களா?",
    },
    hat: {
      before: "Sa yo pa t fini: ",
      after: ". Èske ou ta renmen tcheke koneksyon w epi eseye yo ankò?",
    },
    npi: {
      before: "यी पूरा भएनन्: ",
      after: "। के तपाईं आफ्नो इन्टरनेट जाँचेर फेरि प्रयास गर्न चाहनुहुन्छ?",
    },
    translated_from: {
      urd: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      tgl: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      spa: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      por: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      ind: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      fra: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      jpn: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      vie: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      swh: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      ukr: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      pol: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      ron: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      deu: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      rus: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      hin: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      ben: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      cmn: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      tam: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      hat: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
      npi: {
        before: "These did not finish: ",
        after: ". Would you like to check your connection and try them again?",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, names);
  return text;
}
