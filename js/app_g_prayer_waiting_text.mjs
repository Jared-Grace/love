import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_g_prayer_waiting_text() {
  "What the card says while the player has prayed and the answer has not come yet, in the language the reader of the game reads.";
  "IT NAMES WHO IS BEING WAITED FOR, AND THAT IS NOT DECORATION. A screen that only said waiting would say the game is busy. What is being taught by the wait itself is that the answer is God's to give and not the player's to take, so the sentence has to have Him in it.";
  "THE THREE DOTS CARRY OVER UNCHANGED because they are not writing. They say the same thing to a reader of any language - this has not finished - and a language that would spell that differently spells the words differently too, which is what the words are for.";
  let texts = {
    eng: "Waiting on the Lord...",
    urd: "خداوند کا انتظار...",
    tgl: "Naghihintay sa Panginoon...",
    spa: "Esperando en el Señor...",
    por: "Esperando no Senhor...",
    ind: "Menantikan Tuhan...",
    fra: "En attendant le Seigneur...",
    jpn: "主を待ち望んでいます…",
    vie: "Đang chờ đợi Chúa...",
    swh: "Tunamngoja Bwana...",
    ukr: "Чекаємо на Господа...",
    pol: "Czekam na Pana...",
    ron: "Așteptând pe Domnul...",
    deu: "Warten auf den Herrn...",
    rus: "Ожидание Господа...",
    hin: "प्रभु की बाट जोह रहे हैं...",
    ben: "প্রভুর অপেক্ষায়...",
    cmn: "正在等候主……",
    tam: "கர்த்தருக்காகக் காத்திருக்கிறோம்...",
    hat: "N ap tann Senyè a...",
    npi: "प्रभुलाई पर्खिँदै...",
    translated_from: {
      urd: "Waiting on the Lord...",
      tgl: "Waiting on the Lord...",
      spa: "Waiting on the Lord...",
      por: "Waiting on the Lord...",
      ind: "Waiting on the Lord...",
      fra: "Waiting on the Lord...",
      jpn: "Waiting on the Lord...",
      vie: "Waiting on the Lord...",
      swh: "Waiting on the Lord...",
      ukr: "Waiting on the Lord...",
      pol: "Waiting on the Lord...",
      ron: "Waiting on the Lord...",
      deu: "Waiting on the Lord...",
      rus: "Waiting on the Lord...",
      hin: "Waiting on the Lord...",
      ben: "Waiting on the Lord...",
      cmn: "Waiting on the Lord...",
      tam: "Waiting on the Lord...",
      hat: "Waiting on the Lord...",
      npi: "Waiting on the Lord...",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
