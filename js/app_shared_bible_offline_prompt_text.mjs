import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_offline_prompt_text() {
  "What the screen for keeping bibles on a device asks, in the language the reader of this app reads.";
  let texts = {
    eng: "Which languages do you want to keep on this device?",
    urd: "آپ اس آلے پر کون سی زبانیں رکھنا چاہتے ہیں؟",
    tgl: "Aling mga wika ang gusto mong itago sa device na ito?",
    spa: "¿Qué idiomas quieres guardar en este dispositivo?",
    por: "Quais idiomas você quer guardar neste dispositivo?",
    ind: "Bahasa mana yang ingin kamu simpan di perangkat ini?",
    fra: "Quelles langues voulez-vous garder sur cet appareil ?",
    jpn: "この端末にどの言語を保存しますか？",
    vie: "Bạn muốn giữ những ngôn ngữ nào trên thiết bị này?",
    swh: "Ungependa kuweka lugha zipi kwenye kifaa hiki?",
    ukr: "Які мови ви хочете зберегти на цьому пристрої?",
    pol: "Które języki chcesz zachować na tym urządzeniu?",
    ron: "Ce limbi doriți să păstrați pe acest dispozitiv?",
    deu: "Welche Sprachen möchten Sie auf diesem Gerät behalten?",
    rus: "Какие языки вы хотите сохранить на этом устройстве?",
    hin: "आप इस डिवाइस पर कौन-सी भाषाएँ रखना चाहते हैं?",
    ben: "এই ডিভাইসে আপনি কোন কোন ভাষা রাখতে চান?",
    cmn: "你想在这台设备上保留哪些语言？",
    tam: "இந்தச் சாதனத்தில் எந்த மொழிகளை வைத்திருக்க விரும்புகிறீர்கள்?",
    hat: "Ki lang ou vle kenbe sou aparèy sa a?",
    translated_from: {
      urd: "Which languages do you want to keep on this device?",
      tgl: "Which languages do you want to keep on this device?",
      spa: "Which languages do you want to keep on this device?",
      por: "Which languages do you want to keep on this device?",
      ind: "Which languages do you want to keep on this device?",
      fra: "Which languages do you want to keep on this device?",
      jpn: "Which languages do you want to keep on this device?",
      vie: "Which languages do you want to keep on this device?",
      swh: "Which languages do you want to keep on this device?",
      ukr: "Which languages do you want to keep on this device?",
      pol: "Which languages do you want to keep on this device?",
      ron: "Which languages do you want to keep on this device?",
      deu: "Which languages do you want to keep on this device?",
      rus: "Which languages do you want to keep on this device?",
      hin: "Which languages do you want to keep on this device?",
      ben: "Which languages do you want to keep on this device?",
      cmn: "Which languages do you want to keep on this device?",
      tam: "Which languages do you want to keep on this device?",
      hat: "Which languages do you want to keep on this device?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
