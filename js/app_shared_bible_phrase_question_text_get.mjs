import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_filled } from "./app_shared_text_reader_language_filled.mjs";
export function app_shared_bible_phrase_question_text_get(word) {
  arguments_assert(arguments, 1);
  ("$plain word");
  ("the word is several Bible words in a row as the reader picked them, and is only asked about.");
  ("The question handed to an AI about a phrase of the Bible, in the language the reader of this app reads.");
  let texts = {
    eng: 'What does the phrase "{word}" mean in the Bible?',
    urd: 'بائبل میں فقرے "{word}" کا کیا مطلب ہے؟',
    tgl: 'Ano ang ibig sabihin ng pariralang "{word}" sa Biblia?',
    spa: '¿Qué significa la frase "{word}" en la Biblia?',
    por: 'O que a frase "{word}" significa na Bíblia?',
    ind: 'Apa arti frasa "{word}" dalam Alkitab?',
    fra: "Que veut dire l'expression « {word} » dans la Bible ?",
    jpn: "聖書で「{word}」という語句は何を意味しますか？",
    vie: 'Cụm từ "{word}" có nghĩa gì trong Kinh Thánh?',
    swh: 'Maneno "{word}" yana maana gani katika Biblia?',
    ukr: 'Що означає фраза "{word}" у Біблії?',
    pol: 'Co znaczy zwrot "{word}" w Biblii?',
    ron: 'Ce înseamnă expresia "{word}" în Biblie?',
    deu: 'Was bedeutet der Ausdruck "{word}" in der Bibel?',
    rus: "Что значит выражение «{word}» в Библии?",
    hin: 'बाइबल में वाक्यांश "{word}" का क्या अर्थ है?',
    ben: 'বাইবেলে "{word}" কথাটির অর্থ কী?',
    cmn: "短语“{word}”在圣经里是什么意思？",
    tam: 'வேதாகமத்தில் "{word}" என்ற சொற்றொடரின் பொருள் என்ன?',
    hat: 'Kisa fraz "{word}" vle di nan Bib la?',
    npi: 'बाइबलमा "{word}" वाक्यांशको अर्थ के हो?',
    translated_from: {
      urd: 'What does the phrase "{word}" mean in the Bible?',
      tgl: 'What does the phrase "{word}" mean in the Bible?',
      spa: 'What does the phrase "{word}" mean in the Bible?',
      por: 'What does the phrase "{word}" mean in the Bible?',
      ind: 'What does the phrase "{word}" mean in the Bible?',
      fra: 'What does the phrase "{word}" mean in the Bible?',
      jpn: 'What does the phrase "{word}" mean in the Bible?',
      vie: 'What does the phrase "{word}" mean in the Bible?',
      swh: 'What does the phrase "{word}" mean in the Bible?',
      ukr: 'What does the phrase "{word}" mean in the Bible?',
      pol: 'What does the phrase "{word}" mean in the Bible?',
      ron: 'What does the phrase "{word}" mean in the Bible?',
      deu: 'What does the phrase "{word}" mean in the Bible?',
      rus: 'What does the phrase "{word}" mean in the Bible?',
      hin: 'What does the phrase "{word}" mean in the Bible?',
      ben: 'What does the phrase "{word}" mean in the Bible?',
      cmn: 'What does the phrase "{word}" mean in the Bible?',
      tam: 'What does the phrase "{word}" mean in the Bible?',
      hat: 'What does the phrase "{word}" mean in the Bible?',
      npi: 'What does the phrase "{word}" mean in the Bible?',
    },
  };
  let v = app_shared_text_reader_language_filled(texts, {
    word,
  });
  return v;
}
