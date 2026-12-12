import { app_shared_bible_offline_arrow_text } from "./app_shared_bible_offline_arrow_text.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_offline_try_again_text() {
  "What the button offering a download another go says, in the language the reader of this app reads.";
  "One language's row and the button that saves all of them both offer this, and they offer the same thing, so they say it in the same words.";
  let texts = {
    eng: " Try again",
    urd: " دوبارہ کوشش کریں",
    tgl: " Subukang muli",
    spa: " Intentar de nuevo",
    por: " Tentar de novo",
    ind: " Coba lagi",
    fra: " Réessayer",
    jpn: " もう一度試す",
    vie: " Thử lại",
    swh: " Jaribu tena",
    ukr: " Спробувати ще раз",
    pol: " Spróbuj ponownie",
    ron: " Încercați din nou",
    deu: " Erneut versuchen",
    rus: " Попробовать снова",
    hin: " फिर से कोशिश करें",
    ben: " আবার চেষ্টা করুন",
    cmn: " 重试",
    tam: " மீண்டும் முயலுங்கள்",
    hat: " Eseye ankò",
    npi: " फेरि प्रयास गर्नुहोस्",
    translated_from: {
      urd: " Try again",
      tgl: " Try again",
      spa: " Try again",
      por: " Try again",
      ind: " Try again",
      fra: " Try again",
      jpn: " Try again",
      vie: " Try again",
      swh: " Try again",
      ukr: " Try again",
      pol: " Try again",
      ron: " Try again",
      deu: " Try again",
      rus: " Try again",
      hin: " Try again",
      ben: " Try again",
      cmn: " Try again",
      tam: " Try again",
      hat: " Try again",
      npi: " Try again",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let text = app_shared_bible_offline_arrow_text(label);
  return text;
}
