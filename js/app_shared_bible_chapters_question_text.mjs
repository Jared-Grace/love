import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
export function app_shared_bible_chapters_question_text(book_name) {
  arguments_assert(arguments, 1);
  ("$plain book_name");
  ("the book name is a book's name as this app's bible spells it; it is only shown.");
  ("What the chapter picker asks above the chapters of one book, in the language the reader of this app reads.");
  ("IT NAMES THE BOOK INSIDE THE QUESTION, so the reader is told both what is being asked and which book they are in, in one line rather than a bare name over the numbers.");
  let parts = {
    eng: {
      before: "Which chapter from the book of ",
      after: " do you want to choose?",
    },
    urd: {
      before: "آپ ",
      after: " کی کتاب سے کون سا باب چننا چاہتے ہیں؟",
    },
    tgl: {
      before: "Anong kabanata ng aklat ng ",
      after: " ang gusto mong piliin?",
    },
    spa: {
      before: "¿Qué capítulo del libro de ",
      after: " quieres elegir?",
    },
    por: {
      before: "Qual capítulo do livro de ",
      after: " você quer escolher?",
    },
    ind: {
      before: "Pasal mana dari kitab ",
      after: " yang ingin kamu pilih?",
    },
    fra: {
      before: "Quel chapitre du livre de ",
      after: " voulez-vous choisir ?",
    },
    jpn: {
      before: "",
      after: "のどの章を選びますか？",
    },
    vie: {
      before: "Bạn muốn chọn chương nào trong sách ",
      after: "?",
    },
    swh: {
      before: "Ungependa kuchagua sura ipi ya kitabu cha ",
      after: "?",
    },
    ukr: {
      before: "Який розділ книги ",
      after: " ви хочете вибрати?",
    },
    pol: {
      before: "Który rozdział z księgi ",
      after: " chcesz wybrać?",
    },
    ron: {
      before: "Ce capitol din cartea ",
      after: " doriți să alegeți?",
    },
    deu: {
      before: "Welches Kapitel aus dem Buch ",
      after: " möchten Sie wählen?",
    },
    rus: {
      before: "Какую главу из книги ",
      after: " вы хотите выбрать?",
    },
    hin: {
      before: "",
      after: " पुस्तक का कौन-सा अध्याय आप चुनना चाहते हैं?",
    },
    ben: {
      before: "",
      after: " বইয়ের কোন অধ্যায়টি আপনি বেছে নিতে চান?",
    },
    cmn: {
      before: "你想选",
      after: "的哪一章？",
    },
    tam: {
      before: "",
      after: " புத்தகத்தின் எந்த அதிகாரத்தைத் தேர்ந்தெடுக்க விரும்புகிறீர்கள்?",
    },
    hat: {
      before: "Ki chapit nan liv ",
      after: " ou vle chwazi?",
    },
    npi: {
      before: "तपाईं ",
      after: " पुस्तकको कुन अध्याय छान्न चाहनुहुन्छ?",
    },
    translated_from: {
      urd: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      tgl: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      spa: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      por: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      ind: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      fra: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      jpn: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      vie: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      swh: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      ukr: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      pol: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      ron: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      deu: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      rus: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      hin: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      ben: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      cmn: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      tam: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      hat: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
      npi: {
        before: "Which chapter from the book of ",
        after: " do you want to choose?",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, book_name);
  return text;
}
