import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { app_shared_text_reader_language_filled } from "./app_shared_text_reader_language_filled.mjs";
export function app_shared_offline_progress_text(name, done, total) {
  arguments_assert(arguments, 3);
  ("$plain name");
  ("$plain done");
  ("$plain total");
  ("the name is what is being saved, and the two counts say how many chapters of it have arrived out of how many. All are data to show and nothing that runs.");
  ("The line a download counts its chapters off on, so a long save never looks stuck.");
  ("IT IS WRITTEN ONCE BECAUSE TWO APPS SAVE CHAPTERS. The bible reader saves a language and the picture Bible saves itself, and a reader who meets both should see the same words counting.");
  ("IT IS SAID IN THE READER'S OWN LANGUAGE, each language writing the whole line with gaps where the name and the counts go, so the gate can read every language off the page. Urdu says the count out of the total the other way round, the total first, so a line built from English's pieces would count backwards. The Urdu puts the name before 'ko', which leaves the verb the same whether the name it is given is a masculine or a feminine word; the rejected reading was 'mehfooz ho rahi hai', which is right for a language and wrong for anything else saved.");
  let texts = {
    eng: "Saving {name}: {done} of {total} chapters",
    urd: "{name} کو محفوظ کیا جا رہا ہے: {total} میں سے {done} ابواب",
    tgl: "Sine-save ang {name}: {done} sa {total} kabanata",
    spa: "Guardando {name}: {done} de {total} capítulos",
    por: "Guardando {name}: {done} de {total} capítulos",
    ind: "Menyimpan {name}: {done} dari {total} pasal",
    fra: "Enregistrement de {name} : {done} chapitres sur {total}",
    jpn: "{name}を保存中：{total}章中{done}章",
    vie: "Đang lưu {name}: {done} trên {total} chương",
    swh: "Tunahifadhi {name}: sura {done} kati ya {total}",
    ukr: "Зберігаємо {name}: {done} з {total} розділів",
    pol: "Zapisywanie: {name} — {done} z {total} rozdziałów",
    ron: "Se salvează {name}: {done} din {total} capitole",
    deu: "{name} wird gespeichert: {done} von {total} Kapiteln",
    rus: "Сохранение {name}: {done} из {total} глав",
    hin: "{name} सहेजी जा रही है: {total} में से {done} अध्याय",
    ben: "{name} সংরক্ষণ করা হচ্ছে: {total}টির মধ্যে {done}টি অধ্যায়",
    cmn: "正在保存{name}：{total}章中的第{done}章",
    tam: "{name} சேமிக்கப்படுகிறது: {total} அதிகாரங்களில் {done}",
    hat: "N ap sove {name}: {done} sou {total} chapit",
    npi: "{name} सुरक्षित गर्दै: {total} मध्ये {done} अध्याय",
    translated_from: {
      urd: "Saving {name}: {done} of {total} chapters",
      tgl: "Saving {name}: {done} of {total} chapters",
      spa: "Saving {name}: {done} of {total} chapters",
      por: "Saving {name}: {done} of {total} chapters",
      ind: "Saving {name}: {done} of {total} chapters",
      fra: "Saving {name}: {done} of {total} chapters",
      jpn: "Saving {name}: {done} of {total} chapters",
      vie: "Saving {name}: {done} of {total} chapters",
      swh: "Saving {name}: {done} of {total} chapters",
      ukr: "Saving {name}: {done} of {total} chapters",
      pol: "Saving {name}: {done} of {total} chapters",
      ron: "Saving {name}: {done} of {total} chapters",
      deu: "Saving {name}: {done} of {total} chapters",
      rus: "Saving {name}: {done} of {total} chapters",
      hin: "Saving {name}: {done} of {total} chapters",
      ben: "Saving {name}: {done} of {total} chapters",
      cmn: "Saving {name}: {done} of {total} chapters",
      tam: "Saving {name}: {done} of {total} chapters",
      hat: "Saving {name}: {done} of {total} chapters",
      npi: "Saving {name}: {done} of {total} chapters",
    },
  };
  let fills = {
    name,
    done: json_to(done),
    total: json_to(total),
  };
  let text = app_shared_text_reader_language_filled(texts, fills);
  return text;
}
