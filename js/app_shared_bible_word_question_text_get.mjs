import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_filled } from "./app_shared_text_reader_language_filled.mjs";
export function app_shared_bible_word_question_text_get(word) {
  arguments_assert(arguments, 1);
  ("$plain word");
  ("the word is a Bible word as the reader tapped it, and is only asked about.");
  ("The question handed to an AI about one Bible word, in the language the reader of this app reads.");
  ("IT IS ASKED IN THE READER'S LANGUAGE because an AI answers in the language it is asked in, so a reader of Urdu asking in English would be handed an answer in English.");
  let texts = {
    eng: 'What does the word "{word}" mean in the Bible?',
    urd: 'بائبل میں لفظ "{word}" کا کیا مطلب ہے؟',
    tgl: 'Ano ang ibig sabihin ng salitang "{word}" sa Biblia?',
    spa: '¿Qué significa la palabra "{word}" en la Biblia?',
    por: 'O que a palavra "{word}" significa na Bíblia?',
    ind: 'Apa arti kata "{word}" dalam Alkitab?',
    fra: "Que veut dire le mot « {word} » dans la Bible ?",
    jpn: "聖書で「{word}」という言葉は何を意味しますか？",
    vie: 'Từ "{word}" có nghĩa gì trong Kinh Thánh?',
    swh: 'Neno "{word}" lina maana gani katika Biblia?',
    ukr: 'Що означає слово "{word}" у Біблії?',
    pol: 'Co znaczy słowo "{word}" w Biblii?',
    ron: 'Ce înseamnă cuvântul "{word}" în Biblie?',
    deu: 'Was bedeutet das Wort "{word}" in der Bibel?',
    rus: "Что значит слово «{word}» в Библии?",
    hin: 'बाइबल में शब्द "{word}" का क्या अर्थ है?',
    ben: 'বাইবেলে "{word}" শব্দটির অর্থ কী?',
    cmn: "词“{word}”在圣经里是什么意思？",
    tam: 'வேதாகமத்தில் "{word}" என்ற வார்த்தையின் பொருள் என்ன?',
    hat: 'Kisa mo "{word}" vle di nan Bib la?',
    npi: 'बाइबलमा "{word}" शब्दको अर्थ के हो?',
    translated_from: {
      urd: 'What does the word "{word}" mean in the Bible?',
      tgl: 'What does the word "{word}" mean in the Bible?',
      spa: 'What does the word "{word}" mean in the Bible?',
      por: 'What does the word "{word}" mean in the Bible?',
      ind: 'What does the word "{word}" mean in the Bible?',
      fra: 'What does the word "{word}" mean in the Bible?',
      jpn: 'What does the word "{word}" mean in the Bible?',
      vie: 'What does the word "{word}" mean in the Bible?',
      swh: 'What does the word "{word}" mean in the Bible?',
      ukr: 'What does the word "{word}" mean in the Bible?',
      pol: 'What does the word "{word}" mean in the Bible?',
      ron: 'What does the word "{word}" mean in the Bible?',
      deu: 'What does the word "{word}" mean in the Bible?',
      rus: 'What does the word "{word}" mean in the Bible?',
      hin: 'What does the word "{word}" mean in the Bible?',
      ben: 'What does the word "{word}" mean in the Bible?',
      cmn: 'What does the word "{word}" mean in the Bible?',
      tam: 'What does the word "{word}" mean in the Bible?',
      hat: 'What does the word "{word}" mean in the Bible?',
      npi: 'What does the word "{word}" mean in the Bible?',
    },
  };
  let v = app_shared_text_reader_language_filled(texts, {
    word,
  });
  return v;
}
