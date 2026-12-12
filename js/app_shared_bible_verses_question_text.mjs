import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_filled } from "./app_shared_text_reader_language_filled.mjs";
export function app_shared_bible_verses_question_text(book_name, chapter_name) {
  arguments_assert(arguments, 2);
  ("$plain book_name");
  ("$plain chapter_name");
  ("the book name is a book's name as this app's bible spells it, and the chapter name is the chapter's number written out; both are only shown.");
  ("What the verse picker asks above the verses of one chapter, in the language the reader of this app reads.");
  ("EACH LANGUAGE WRITES ITS WHOLE SENTENCE WITH NAMED GAPS, and the book and the chapter are filled in by name. English names the chapter before the book and Urdu names the book before the chapter, so gaps found by name rather than by position put each one where its own language wants it. Rejected: a before and after around one dropped-in book, which had to build the chapter into each half and so was a saying worked out rather than written.");
  let texts = {
    eng: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
    urd: "آپ {book} کی کتاب کے باب {chapter} سے کون سی آیت چننا چاہتے ہیں؟",
    tgl: "Anong talata mula sa kabanata {chapter} ng aklat ng {book} ang gusto mong piliin?",
    spa: "¿Qué versículo del capítulo {chapter} del libro de {book} quieres elegir?",
    por: "Qual versículo do capítulo {chapter} do livro de {book} você quer escolher?",
    ind: "Ayat mana dari pasal {chapter} kitab {book} yang ingin kamu pilih?",
    fra: "Quel verset du chapitre {chapter} du livre de {book} voulez-vous choisir ?",
    jpn: "{book} {chapter}章のどの節を選びますか？",
    vie: "Bạn muốn chọn câu nào trong chương {chapter} của sách {book}?",
    swh: "Ungependa kuchagua mstari upi wa sura ya {chapter} ya kitabu cha {book}?",
    ukr: "Який вірш з розділу {chapter} книги {book} ви хочете вибрати?",
    pol: "Który werset z rozdziału {chapter} księgi {book} chcesz wybrać?",
    ron: "Ce verset din capitolul {chapter} al cărții {book} doriți să alegeți?",
    deu: "Welchen Vers aus Kapitel {chapter} des Buches {book} möchten Sie wählen?",
    rus: "Какой стих из главы {chapter} книги {book} вы хотите выбрать?",
    hin: "{book} पुस्तक के अध्याय {chapter} का कौन-सा पद आप चुनना चाहते हैं?",
    ben: "{book} বইয়ের {chapter} অধ্যায়ের কোন পদটি আপনি বেছে নিতে চান?",
    cmn: "你想选{book}第{chapter}章的哪一节？",
    tam: "{book} புத்தகத்தின் {chapter}-ஆம் அதிகாரத்திலிருந்து எந்த வசனத்தைத் தேர்ந்தெடுக்க விரும்புகிறீர்கள்?",
    hat: "Ki vèsè nan chapit {chapter} nan liv {book} ou vle chwazi?",
    npi: "तपाईं {book} पुस्तकको अध्याय {chapter} बाट कुन पद छान्न चाहनुहुन्छ?",
    translated_from: {
      urd: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      tgl: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      spa: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      por: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      ind: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      fra: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      jpn: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      vie: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      swh: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      ukr: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      pol: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      ron: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      deu: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      rus: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      hin: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      ben: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      cmn: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      tam: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      hat: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
      npi: "Which verse from chapter {chapter} of the book of {book} do you want to choose?",
    },
  };
  let text = app_shared_text_reader_language_filled(texts, {
    chapter: chapter_name,
    book: book_name,
  });
  return text;
}
