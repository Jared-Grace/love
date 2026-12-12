import { arguments_assert } from "./arguments_assert.mjs";
import { ebible_licence_words } from "./ebible_licence_words.mjs";
import { ebible_licence_words_unread } from "./ebible_licence_words_unread.mjs";
import { equal } from "./equal.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_licence_words_reader(licence) {
  arguments_assert(arguments, 1);
  ("$plain licence");
  ("the licence is the terms a translation is offered on, as its catalogue names them. It is data to look up and nothing that runs.");
  ("The terms of a translation as the reader of this app is shown them on its card.");
  ("A LICENCE THAT WAS RECOGNISED KEEPS ITS OWN NAME IN EVERY LANGUAGE, because that name is what somebody would search for or check against, and it is written the way its holder writes it.");
  ("ONLY THE ANSWER FOR TERMS NOTHING RECOGNISED IS TRANSLATED. That one is a sentence to the reader rather than a name, so a reader of Urdu is owed it in Urdu. It is translated here and not where it is spelled, because a gate over the generated files finds the English words by matching them, and the files are written for every reader at once.");
  ("THE ENGLISH IS WRITTEN OUT AGAIN rather than handed on from where it is spelled, because the gate that checks every language is there reads the sayings off the page and cannot read a value worked out while the app runs. The rejected reading was handing on the spelled words, which keeps one spelling and leaves the saying unreadable to that gate.");
  let words = ebible_licence_words(licence);
  let unread = ebible_licence_words_unread();
  let not_read = equal(words, unread);
  if (not_read) {
    let texts = {
      eng: "Terms not read",
      urd: "شرائط پڑھی نہیں گئیں",
      tgl: "Hindi nabasa ang mga tuntunin",
      spa: "No se pudieron leer los términos",
      por: "Não foi possível ler os termos",
      ind: "Ketentuan tidak dapat dibaca",
      fra: "Conditions non lues",
      jpn: "条件を読み込めませんでした",
      vie: "Chưa đọc được điều khoản",
      swh: "Masharti hayakusomwa",
      ukr: "Умови не прочитано",
      pol: "Nie udało się odczytać warunków",
      ron: "Termenii nu au putut fi citiți",
      deu: "Bedingungen nicht gelesen",
      rus: "Условия не прочитаны",
      hin: "शर्तें पढ़ी नहीं जा सकीं",
      ben: "শর্তগুলি পড়া যায়নি",
      cmn: "未能读取条款",
      tam: "விதிமுறைகள் படிக்கப்படவில்லை",
      hat: "Kondisyon yo poko li",
      npi: "सर्तहरू पढ्न सकिएन",
      translated_from: {
        urd: "Terms not read",
        tgl: "Terms not read",
        spa: "Terms not read",
        por: "Terms not read",
        ind: "Terms not read",
        fra: "Terms not read",
        jpn: "Terms not read",
        vie: "Terms not read",
        swh: "Terms not read",
        ukr: "Terms not read",
        pol: "Terms not read",
        ron: "Terms not read",
        deu: "Terms not read",
        rus: "Terms not read",
        hin: "Terms not read",
        ben: "Terms not read",
        cmn: "Terms not read",
        tam: "Terms not read",
        hat: "Terms not read",
        npi: "Terms not read",
      },
    };
    let said = app_shared_text_reader_language(texts);
    return said;
  }
  return words;
}
