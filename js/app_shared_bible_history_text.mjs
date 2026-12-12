import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_clock } from "./emoji_clock.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_bible_history_text() {
  "What the way into the remembered readings is called - said first as what the reader will find there, a way back to where they were, and then, in brackets, by the word history, the name a reader looking for this already knows it by. The human asked for that word at the end.";
  "Lower case in the brackets, because it follows a sentence-case label rather than starting one. Rejected: a capital H - it would read as a second title inside the first.";
  let texts = {
    eng: " Where you were reading (history)",
    urd: " آپ کہاں پڑھ رہے تھے (تاریخچہ)",
    tgl: " Kung saan ka nagbabasa (kasaysayan)",
    spa: " Dónde estabas leyendo (historial)",
    por: " Onde você estava lendo (histórico)",
    ind: " Tempat kamu membaca (riwayat)",
    fra: " Où vous lisiez (historique)",
    jpn: " 読んでいた箇所（履歴）",
    vie: " Chỗ bạn đã đọc (lịch sử)",
    swh: " Ulipokuwa ukisoma (historia)",
    ukr: " Де ви читали (історія)",
    pol: " Gdzie czytałeś (historia)",
    ron: " Unde ați citit (istoric)",
    deu: " Wo Sie gelesen haben (Verlauf)",
    rus: " Где вы читали (история)",
    hin: " आप कहाँ पढ़ रहे थे (इतिहास)",
    ben: " আপনি কোথায় পড়ছিলেন (ইতিহাস)",
    cmn: " 你读到哪里（历史记录）",
    tam: " நீங்கள் வாசித்த இடம் (வரலாறு)",
    hat: " Kote w t ap li (istorik)",
    npi: " तपाईंले कहाँ पढ्दै हुनुहुन्थ्यो (इतिहास)",
    translated_from: {
      urd: " Where you were reading (history)",
      tgl: " Where you were reading (history)",
      spa: " Where you were reading (history)",
      por: " Where you were reading (history)",
      ind: " Where you were reading (history)",
      fra: " Where you were reading (history)",
      jpn: " Where you were reading (history)",
      vie: " Where you were reading (history)",
      swh: " Where you were reading (history)",
      ukr: " Where you were reading (history)",
      pol: " Where you were reading (history)",
      ron: " Where you were reading (history)",
      deu: " Where you were reading (history)",
      rus: " Where you were reading (history)",
      hin: " Where you were reading (history)",
      ben: " Where you were reading (history)",
      cmn: " Where you were reading (history)",
      tam: " Where you were reading (history)",
      hat: " Where you were reading (history)",
      npi: " Where you were reading (history)",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_clock();
  let text = text_combine(left, label);
  return text;
}
