import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_filled } from "./app_shared_text_reader_language_filled.mjs";
export function app_shared_bible_word_google_question_text_get(
  word,
  reference,
  verse,
) {
  "$plain word";
  "$plain reference";
  "$plain verse";
  "the word is a Bible word as the reader tapped it, the reference names its verse and the verse is that verse's words; all three are only asked about.";
  "The question handed to Google about one word in one verse, in the language the reader of this app reads.";
  "THE VERSE AND ITS REFERENCE GO WITH THE WORD because a word can mean different things in different verses, and the answer wanted is what it means in this one (asked for by the human 2026-11-22).";
  arguments_assert(arguments, 3);
  let texts = {
    eng: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
    urd: 'اس آیت میں لفظ "{word}" کا مطلب سمجھائیں: {reference} "{verse}"',
    tgl: 'Ipaliwanag kung ano ang ibig sabihin ng salitang "{word}" sa talatang ito: {reference} "{verse}"',
    spa: 'Explica qué significa la palabra "{word}" en este versículo: {reference} "{verse}"',
    por: 'Explique o que a palavra "{word}" significa neste versículo: {reference} "{verse}"',
    ind: 'Jelaskan arti kata "{word}" dalam ayat ini: {reference} "{verse}"',
    fra: "Explique ce que veut dire le mot « {word} » dans ce verset : {reference} « {verse} »",
    jpn: "この節で「{word}」という言葉が何を意味するか説明してください：{reference}「{verse}」",
    vie: 'Hãy giải thích từ "{word}" có nghĩa gì trong câu này: {reference} "{verse}"',
    swh: 'Eleza maana ya neno "{word}" katika mstari huu: {reference} "{verse}"',
    ukr: 'Поясни, що означає слово "{word}" у цьому вірші: {reference} "{verse}"',
    pol: 'Wyjaśnij, co znaczy słowo "{word}" w tym wersecie: {reference} "{verse}"',
    ron: 'Explicați ce înseamnă cuvântul "{word}" în acest verset: {reference} "{verse}"',
    deu: 'Erkläre, was das Wort "{word}" in diesem Vers bedeutet: {reference} "{verse}"',
    rus: "Объясни, что значит слово «{word}» в этом стихе: {reference} «{verse}»",
    hin: 'समझाइए कि इस पद में शब्द "{word}" का क्या अर्थ है: {reference} "{verse}"',
    ben: 'এই পদে "{word}" শব্দটির অর্থ কী, ব্যাখ্যা করুন: {reference} "{verse}"',
    cmn: "请解释这节经文里的词“{word}”是什么意思：{reference}“{verse}”",
    tam: 'இந்த வசனத்தில் "{word}" என்ற வார்த்தை என்ன பொருள் தருகிறது என்று விளக்குங்கள்: {reference} "{verse}"',
    hat: 'Esplike sa mo "{word}" vle di nan vèsè sa a: {reference} "{verse}"',
    npi: 'यो पदमा "{word}" शब्दको अर्थ के हो, बुझाउनुहोस्: {reference} "{verse}"',
    translated_from: {
      urd: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      tgl: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      spa: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      por: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      ind: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      fra: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      jpn: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      vie: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      swh: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      ukr: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      pol: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      ron: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      deu: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      rus: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      hin: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      ben: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      cmn: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      tam: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      hat: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
      npi: 'Explain what the word "{word}" means in this verse: {reference} "{verse}"',
    },
  };
  let v = app_shared_text_reader_language_filled(texts, {
    word,
    reference,
    verse,
  });
  return v;
}
