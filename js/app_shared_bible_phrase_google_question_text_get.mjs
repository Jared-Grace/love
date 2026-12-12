import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_filled } from "./app_shared_text_reader_language_filled.mjs";
export function app_shared_bible_phrase_google_question_text_get(
  word,
  reference,
  verse,
) {
  "$plain word";
  "$plain reference";
  "$plain verse";
  "the word is several Bible words in a row as the reader picked them, the reference names their verse or verses and the verse is the words of those verses; all three are only asked about.";
  "The question handed to Google and the AIs about a phrase in its place, in the language the reader of this app reads.";
  "IT SAYS HERE RATHER THAN IN THIS VERSE because a phrase may run over the end of one verse into the next.";
  arguments_assert(arguments, 3);
  let texts = {
    eng: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
    urd: 'یہاں فقرے "{word}" کا مطلب سمجھائیں: {reference} "{verse}"',
    tgl: 'Ipaliwanag kung ano ang ibig sabihin ng pariralang "{word}" dito: {reference} "{verse}"',
    spa: 'Explica qué significa la frase "{word}" aquí: {reference} "{verse}"',
    por: 'Explique o que a frase "{word}" significa aqui: {reference} "{verse}"',
    ind: 'Jelaskan arti frasa "{word}" di sini: {reference} "{verse}"',
    fra: "Explique ce que veut dire l'expression « {word} » ici : {reference} « {verse} »",
    jpn: "ここで「{word}」という語句が何を意味するか説明してください：{reference}「{verse}」",
    vie: 'Hãy giải thích cụm từ "{word}" có nghĩa gì ở đây: {reference} "{verse}"',
    swh: 'Eleza maana ya maneno "{word}" hapa: {reference} "{verse}"',
    ukr: 'Поясни, що означає фраза "{word}" тут: {reference} "{verse}"',
    pol: 'Wyjaśnij, co znaczy tutaj zwrot "{word}": {reference} "{verse}"',
    ron: 'Explicați ce înseamnă expresia "{word}" aici: {reference} "{verse}"',
    deu: 'Erkläre, was der Ausdruck "{word}" hier bedeutet: {reference} "{verse}"',
    rus: "Объясни, что значит выражение «{word}» здесь: {reference} «{verse}»",
    hin: 'समझाइए कि यहाँ वाक्यांश "{word}" का क्या अर्थ है: {reference} "{verse}"',
    ben: 'এখানে "{word}" কথাটির অর্থ কী, ব্যাখ্যা করুন: {reference} "{verse}"',
    cmn: "请解释这里的短语“{word}”是什么意思：{reference}“{verse}”",
    tam: '"{word}" என்ற சொற்றொடர் இங்கே என்ன பொருள் தருகிறது என்று விளக்குங்கள்: {reference} "{verse}"',
    hat: 'Esplike sa fraz "{word}" vle di isit la: {reference} "{verse}"',
    npi: 'यहाँ "{word}" वाक्यांशको अर्थ के हो, बुझाउनुहोस्: {reference} "{verse}"',
    translated_from: {
      urd: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      tgl: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      spa: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      por: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      ind: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      fra: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      jpn: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      vie: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      swh: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      ukr: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      pol: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      ron: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      deu: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      rus: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      hin: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      ben: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      cmn: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      tam: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      hat: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
      npi: 'Explain what the phrase "{word}" means here: {reference} "{verse}"',
    },
  };
  let v = app_shared_text_reader_language_filled(texts, {
    word,
    reference,
    verse,
  });
  return v;
}
