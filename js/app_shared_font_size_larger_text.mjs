import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_font_larger } from "./emoji_font_larger.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_font_size_larger_text() {
  "What the button that grows the writing says, in the language the reader of this app reads.";
  "Said as an instruction rather than as the name of a setting. A reader who cannot make out the words on the screen is the one person who needs this button, and they are reading it at the size that already defeated them - so it says what will happen when they press it, in as few words as that takes.";
  let texts = {
    eng: " Font size larger",
    urd: " لکھائی بڑی کریں",
    tgl: " Palakihin ang titik",
    spa: " Letra más grande",
    por: " Letra maior",
    ind: " Huruf lebih besar",
    fra: " Texte plus grand",
    jpn: " 文字を大きく",
    vie: " Chữ lớn hơn",
    swh: " Herufi kubwa zaidi",
    ukr: " Більший шрифт",
    pol: " Większa czcionka",
    ron: " Text mai mare",
    deu: " Schrift größer",
    rus: " Шрифт крупнее",
    hin: " अक्षर बड़े करें",
    ben: " অক্ষর বড় করুন",
    cmn: " 字体放大",
    tam: " எழுத்தைப் பெரிதாக்கு",
    hat: " Pi gwo lèt",
    npi: " अक्षर ठूलो",
    translated_from: {
      urd: " Font size larger",
      tgl: " Font size larger",
      spa: " Font size larger",
      por: " Font size larger",
      ind: " Font size larger",
      fra: " Font size larger",
      jpn: " Font size larger",
      vie: " Font size larger",
      swh: " Font size larger",
      ukr: " Font size larger",
      pol: " Font size larger",
      ron: " Font size larger",
      deu: " Font size larger",
      rus: " Font size larger",
      hin: " Font size larger",
      ben: " Font size larger",
      cmn: " Font size larger",
      tam: " Font size larger",
      hat: " Font size larger",
      npi: " Font size larger",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_font_larger();
  let text = text_combine(left, label);
  return text;
}
