import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_language_prompt_one_text() {
  "What a list of languages asks the reader when only one can be chosen, in the language the reader of this app reads.";
  let texts = {
    eng: "Which language do you want the Bible verses to be translated into?",
    urd: "آپ بائبل کی آیات کا ترجمہ کس زبان میں چاہتے ہیں؟",
    tgl: "Sa anong wika mo gustong maisalin ang mga talata ng Biblia?",
    spa: "¿A qué idioma quieres que se traduzcan los versículos de la Biblia?",
    por: "Para qual idioma você quer que os versículos da Bíblia sejam traduzidos?",
    ind: "Ke bahasa apa kamu ingin ayat-ayat Alkitab diterjemahkan?",
    fra: "Dans quelle langue voulez-vous que les versets de la Bible soient traduits ?",
    jpn: "聖書の節をどの言語に翻訳しますか？",
    vie: "Bạn muốn các câu Kinh Thánh được dịch sang ngôn ngữ nào?",
    swh: "Ungependa mistari ya Biblia itafsiriwe katika lugha ipi?",
    ukr: "Якою мовою ви хочете бачити переклад біблійних віршів?",
    pol: "Na jaki język chcesz tłumaczyć wersety Biblii?",
    ron: "În ce limbă doriți să fie traduse versetele Bibliei?",
    deu: "In welche Sprache sollen die Bibelverse übersetzt werden?",
    rus: "На какой язык вы хотите перевести стихи Библии?",
    hin: "आप बाइबल के पदों का अनुवाद किस भाषा में चाहते हैं?",
    ben: "আপনি বাইবেলের পদগুলি কোন ভাষায় অনুবাদ করাতে চান?",
    cmn: "你想把经文翻译成哪种语言？",
    tam: "வேதாகம வசனங்கள் எந்த மொழியில் மொழிபெயர்க்கப்பட வேண்டும் என்று விரும்புகிறீர்கள்?",
    hat: "Nan ki lang ou vle yo tradui vèsè Bib yo?",
    translated_from: {
      urd: "Which language do you want the Bible verses to be translated into?",
      tgl: "Which language do you want the Bible verses to be translated into?",
      spa: "Which language do you want the Bible verses to be translated into?",
      por: "Which language do you want the Bible verses to be translated into?",
      ind: "Which language do you want the Bible verses to be translated into?",
      fra: "Which language do you want the Bible verses to be translated into?",
      jpn: "Which language do you want the Bible verses to be translated into?",
      vie: "Which language do you want the Bible verses to be translated into?",
      swh: "Which language do you want the Bible verses to be translated into?",
      ukr: "Which language do you want the Bible verses to be translated into?",
      pol: "Which language do you want the Bible verses to be translated into?",
      ron: "Which language do you want the Bible verses to be translated into?",
      deu: "Which language do you want the Bible verses to be translated into?",
      rus: "Which language do you want the Bible verses to be translated into?",
      hin: "Which language do you want the Bible verses to be translated into?",
      ben: "Which language do you want the Bible verses to be translated into?",
      cmn: "Which language do you want the Bible verses to be translated into?",
      tam: "Which language do you want the Bible verses to be translated into?",
      hat: "Which language do you want the Bible verses to be translated into?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
