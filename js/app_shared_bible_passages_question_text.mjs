import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_filled } from "./app_shared_text_reader_language_filled.mjs";
export function app_shared_bible_passages_question_text(
  book_name,
  chapter_name,
) {
  arguments_assert(arguments, 2);
  ("$plain book_name");
  ("$plain chapter_name");
  ("the book name is a book's name as this app's bible spells it, and the chapter name is the chapter's number written out; both are only shown.");
  ("What the picker asks above the passages of one chapter, in an app that goes passage by passage, in the language the reader of this app reads. Each language writes its whole sentence with named gaps, for the reason the verse picker's question gives.");
  let texts = {
    eng: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
    urd: "آپ {book} کی کتاب کے باب {chapter} سے کون سا حصہ چننا چاہتے ہیں؟",
    tgl: "Anong bahagi mula sa kabanata {chapter} ng aklat ng {book} ang gusto mong piliin?",
    spa: "¿Qué pasaje del capítulo {chapter} del libro de {book} quieres elegir?",
    por: "Qual passagem do capítulo {chapter} do livro de {book} você quer escolher?",
    ind: "Perikop mana dari pasal {chapter} kitab {book} yang ingin kamu pilih?",
    fra: "Quel passage du chapitre {chapter} du livre de {book} voulez-vous choisir ?",
    jpn: "{book} {chapter}章のどの箇所を選びますか？",
    vie: "Bạn muốn chọn đoạn nào trong chương {chapter} của sách {book}?",
    swh: "Ungependa kuchagua kifungu kipi cha sura ya {chapter} ya kitabu cha {book}?",
    ukr: "Який уривок з розділу {chapter} книги {book} ви хочете вибрати?",
    pol: "Który fragment z rozdziału {chapter} księgi {book} chcesz wybrać?",
    ron: "Ce pasaj din capitolul {chapter} al cărții {book} doriți să alegeți?",
    deu: "Welchen Abschnitt aus Kapitel {chapter} des Buches {book} möchten Sie wählen?",
    rus: "Какой отрывок из главы {chapter} книги {book} вы хотите выбрать?",
    hin: "{book} पुस्तक के अध्याय {chapter} का कौन-सा अंश आप चुनना चाहते हैं?",
    ben: "{book} বইয়ের {chapter} অধ্যায়ের কোন অংশটি আপনি বেছে নিতে চান?",
    cmn: "你想选{book}第{chapter}章的哪一段？",
    tam: "{book} புத்தகத்தின் {chapter}-ஆம் அதிகாரத்திலிருந்து எந்தப் பகுதியைத் தேர்ந்தெடுக்க விரும்புகிறீர்கள்?",
    hat: "Ki pasaj nan chapit {chapter} nan liv {book} ou vle chwazi?",
    npi: "तपाईं {book} पुस्तकको अध्याय {chapter} बाट कुन खण्ड छान्न चाहनुहुन्छ?",
    translated_from: {
      urd: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      tgl: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      spa: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      por: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      ind: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      fra: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      jpn: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      vie: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      swh: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      ukr: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      pol: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      ron: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      deu: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      rus: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      hin: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      ben: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      cmn: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      tam: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      hat: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
      npi: "Which passage from chapter {chapter} of the book of {book} do you want to choose?",
    },
  };
  let text = app_shared_text_reader_language_filled(texts, {
    chapter: chapter_name,
    book: book_name,
  });
  return text;
}
