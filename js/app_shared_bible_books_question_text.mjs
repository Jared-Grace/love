import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_books_question_text() {
  arguments_assert(arguments, 0);
  ("What the book picker asks above the books, in the language the reader of this app reads.");
  ("IT IS A QUESTION, NOT A LABEL. A reader who has never used a bible app is told what this screen wants from them in a whole sentence, and the same sentence shape runs on through the chapter and the verse, so each step says what it is asking.");
  let texts = {
    eng: "What book of the Bible do you want to choose?",
    urd: "آپ بائبل کی کون سی کتاب چننا چاہتے ہیں؟",
    tgl: "Anong aklat ng Biblia ang gusto mong piliin?",
    spa: "¿Qué libro de la Biblia quieres elegir?",
    por: "Qual livro da Bíblia você quer escolher?",
    ind: "Kitab Alkitab mana yang ingin kamu pilih?",
    fra: "Quel livre de la Bible voulez-vous choisir ?",
    jpn: "聖書のどの書を選びますか？",
    vie: "Bạn muốn chọn sách nào trong Kinh Thánh?",
    swh: "Ungependa kuchagua kitabu kipi cha Biblia?",
    ukr: "Яку книгу Біблії ви хочете вибрати?",
    pol: "Którą księgę Biblii chcesz wybrać?",
    ron: "Ce carte a Bibliei doriți să alegeți?",
    deu: "Welches Buch der Bibel möchten Sie wählen?",
    rus: "Какую книгу Библии вы хотите выбрать?",
    hin: "आप बाइबल की कौन-सी पुस्तक चुनना चाहते हैं?",
    ben: "আপনি বাইবেলের কোন বইটি বেছে নিতে চান?",
    cmn: "你想选圣经的哪一卷书？",
    tam: "வேதாகமத்தின் எந்தப் புத்தகத்தைத் தேர்ந்தெடுக்க விரும்புகிறீர்கள்?",
    hat: "Ki liv nan Bib la ou vle chwazi?",
    npi: "तपाईं बाइबलको कुन पुस्तक छान्न चाहनुहुन्छ?",
    translated_from: {
      urd: "What book of the Bible do you want to choose?",
      tgl: "What book of the Bible do you want to choose?",
      spa: "What book of the Bible do you want to choose?",
      por: "What book of the Bible do you want to choose?",
      ind: "What book of the Bible do you want to choose?",
      fra: "What book of the Bible do you want to choose?",
      jpn: "What book of the Bible do you want to choose?",
      vie: "What book of the Bible do you want to choose?",
      swh: "What book of the Bible do you want to choose?",
      ukr: "What book of the Bible do you want to choose?",
      pol: "What book of the Bible do you want to choose?",
      ron: "What book of the Bible do you want to choose?",
      deu: "What book of the Bible do you want to choose?",
      rus: "What book of the Bible do you want to choose?",
      hin: "What book of the Bible do you want to choose?",
      ben: "What book of the Bible do you want to choose?",
      cmn: "What book of the Bible do you want to choose?",
      tam: "What book of the Bible do you want to choose?",
      hat: "What book of the Bible do you want to choose?",
      npi: "What book of the Bible do you want to choose?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
