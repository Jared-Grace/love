import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
export function app_shared_hash_fields_unknown_number_text(name) {
  "What the line at the top of a broken link's screen says when the one thing wrong is a field that should hold a count, in the language the reader of this app reads.";
  "It is said the other way round from its sibling. Nothing is missing from what we have - every number is one we could be asked for - so what went wrong is that the word in the link is not a number at all, and saying we do not have it would send a reader looking for something that was never the trouble.";
  "Asked for as what stands before the name of the field and what stands after it, because urdu does not put the naming where english does.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: "The ",
      after: " in this link is not a number",
    },
    urd: {
      before: "اس لنک میں دیا گیا ",
      after: " عدد نہیں ہے",
    },
    tgl: {
      before: "Hindi numero ang ",
      after: " sa link na ito",
    },
    spa: {
      before: "El dato ",
      after: " de este enlace no es un número",
    },
    por: {
      before: "O dado ",
      after: " deste link não é um número",
    },
    ind: {
      before: "Data ",
      after: " dalam tautan ini bukan angka",
    },
    fra: {
      before: "L'élément ",
      after: " de ce lien n'est pas un nombre",
    },
    jpn: {
      before: "このリンクの",
      after: "は数字ではありません",
    },
    vie: {
      before: "",
      after: " trong đường dẫn này không phải là một con số",
    },
    swh: {
      before: "",
      after: " katika kiungo hiki si namba",
    },
    ukr: {
      before: "У цьому посиланні ",
      after: " — не число",
    },
    pol: {
      before: "W tym linku to nie jest liczba: ",
      after: "",
    },
    ron: {
      before: "În acest link, aceasta nu este un număr: ",
      after: "",
    },
    deu: {
      before: "",
      after: " in diesem Link ist keine Zahl",
    },
    rus: {
      before: "В этой ссылке не число: ",
      after: "",
    },
    hin: {
      before: "इस लिंक में ",
      after: " कोई संख्या नहीं है",
    },
    ben: {
      before: "এই লিঙ্কের ",
      after: " কোনো সংখ্যা নয়",
    },
    cmn: {
      before: "这个链接里的",
      after: "不是数字",
    },
    tam: {
      before: "இந்த இணைப்பில் உள்ள ",
      after: " ஒரு எண் அல்ல",
    },
    hat: {
      before: "",
      after: " ki nan lyen sa a se pa yon nimewo",
    },
    npi: {
      before: "यो लिङ्कमा भएको ",
      after: " अङ्क होइन",
    },
    translated_from: {
      urd: {
        before: "The ",
        after: " in this link is not a number",
      },
      tgl: {
        before: "The ",
        after: " in this link is not a number",
      },
      spa: {
        before: "The ",
        after: " in this link is not a number",
      },
      por: {
        before: "The ",
        after: " in this link is not a number",
      },
      ind: {
        before: "The ",
        after: " in this link is not a number",
      },
      fra: {
        before: "The ",
        after: " in this link is not a number",
      },
      jpn: {
        before: "The ",
        after: " in this link is not a number",
      },
      vie: {
        before: "The ",
        after: " in this link is not a number",
      },
      swh: {
        before: "The ",
        after: " in this link is not a number",
      },
      ukr: {
        before: "The ",
        after: " in this link is not a number",
      },
      pol: {
        before: "The ",
        after: " in this link is not a number",
      },
      ron: {
        before: "The ",
        after: " in this link is not a number",
      },
      deu: {
        before: "The ",
        after: " in this link is not a number",
      },
      rus: {
        before: "The ",
        after: " in this link is not a number",
      },
      hin: {
        before: "The ",
        after: " in this link is not a number",
      },
      ben: {
        before: "The ",
        after: " in this link is not a number",
      },
      cmn: {
        before: "The ",
        after: " in this link is not a number",
      },
      tam: {
        before: "The ",
        after: " in this link is not a number",
      },
      hat: {
        before: "The ",
        after: " in this link is not a number",
      },
      npi: {
        before: "The ",
        after: " in this link is not a number",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, name);
  return text;
}
