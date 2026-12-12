import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
export function app_shared_scripture_reference_god_says(reference) {
  "the citation shown above a passage the player may CHOOSE to say — 'God says in John 3:16' rather than a bare 'John 3:16'. the player is picking words to speak to somebody, so the line names WHO is speaking them; a bare book-chapter-verse reads as a filing address, and a player who has never opened a Bible has no reason to know that the address is the point. it also says the one thing the passage buttons are for: the words are God's, not the player's own — which is why the verse is gold and this line is not.";
  "said in the language the reader reads, and asked for as what stands before the address and what stands after it. english puts the naming of the speaker and the joining word both in front; urdu puts the speaking after the address, so a sentence with the joining word fixed in the middle would come out backwards with every word in it right.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: "God says in ",
      after: "",
    },
    urd: {
      before: "خدا ",
      after: " میں فرماتا ہے",
    },
    tgl: {
      before: "Sinasabi ng Diyos sa ",
      after: "",
    },
    spa: {
      before: "Dios dice en ",
      after: "",
    },
    por: {
      before: "Deus diz em ",
      after: "",
    },
    ind: {
      before: "Allah berfirman dalam ",
      after: "",
    },
    fra: {
      before: "Dieu dit dans ",
      after: "",
    },
    jpn: {
      before: "",
      after: "で神はこう言われます",
    },
    vie: {
      before: "Đức Chúa Trời phán trong ",
      after: "",
    },
    swh: {
      before: "Mungu anasema katika ",
      after: "",
    },
    ukr: {
      before: "Бог каже в ",
      after: "",
    },
    pol: {
      before: "Bóg mówi w ",
      after: "",
    },
    ron: {
      before: "Dumnezeu spune în ",
      after: "",
    },
    deu: {
      before: "Gott sagt in ",
      after: "",
    },
    rus: {
      before: "Бог говорит в ",
      after: "",
    },
    hin: {
      before: "परमेश्वर ",
      after: " में कहता है",
    },
    ben: {
      before: "ঈশ্বর ",
      after: " পদে বলেন",
    },
    cmn: {
      before: "神在",
      after: "中说",
    },
    tam: {
      before: "",
      after: "-இல் தேவன் சொல்கிறார்",
    },
    hat: {
      before: "Bondye di nan ",
      after: "",
    },
    npi: {
      before: "परमेश्‍वर ",
      after: " मा भन्नुहुन्छ",
    },
    translated_from: {
      urd: {
        before: "God says in ",
        after: "",
      },
      tgl: {
        before: "God says in ",
        after: "",
      },
      spa: {
        before: "God says in ",
        after: "",
      },
      por: {
        before: "God says in ",
        after: "",
      },
      ind: {
        before: "God says in ",
        after: "",
      },
      fra: {
        before: "God says in ",
        after: "",
      },
      jpn: {
        before: "God says in ",
        after: "",
      },
      vie: {
        before: "God says in ",
        after: "",
      },
      swh: {
        before: "God says in ",
        after: "",
      },
      ukr: {
        before: "God says in ",
        after: "",
      },
      pol: {
        before: "God says in ",
        after: "",
      },
      ron: {
        before: "God says in ",
        after: "",
      },
      deu: {
        before: "God says in ",
        after: "",
      },
      rus: {
        before: "God says in ",
        after: "",
      },
      hin: {
        before: "God says in ",
        after: "",
      },
      ben: {
        before: "God says in ",
        after: "",
      },
      cmn: {
        before: "God says in ",
        after: "",
      },
      tam: {
        before: "God says in ",
        after: "",
      },
      hat: {
        before: "God says in ",
        after: "",
      },
      npi: {
        before: "God says in ",
        after: "",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, reference);
  return text;
}
