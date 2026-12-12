import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_bible_offline_saved_text(name) {
  "What a language already kept on this device says about itself, in the language the reader of this app reads.";
  "The tick is not written out per language. What it means - this one is done - is the same picture whichever way the page is read, so only the words are asked for here.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: " ",
      after: " is saved on this device",
    },
    urd: {
      before: " ",
      after: " اس آلے پر محفوظ ہے",
    },
    tgl: {
      before: " Naka-save ang ",
      after: " sa device na ito",
    },
    spa: {
      before: " ",
      after: " está guardado en este dispositivo",
    },
    por: {
      before: " ",
      after: " está guardado neste dispositivo",
    },
    ind: {
      before: " ",
      after: " sudah disimpan di perangkat ini",
    },
    fra: {
      before: " ",
      after: " est enregistré sur cet appareil",
    },
    jpn: {
      before: " ",
      after: "はこの端末に保存されています",
    },
    vie: {
      before: " ",
      after: " đã được lưu trên thiết bị này",
    },
    swh: {
      before: " ",
      after: " imehifadhiwa kwenye kifaa hiki",
    },
    ukr: {
      before: " ",
      after: " збережено на цьому пристрої",
    },
    pol: {
      before: " ",
      after: " — zapisano na tym urządzeniu",
    },
    ron: {
      before: " ",
      after: " — salvat pe acest dispozitiv",
    },
    deu: {
      before: " ",
      after: " ist auf diesem Gerät gespeichert",
    },
    rus: {
      before: " ",
      after: ": сохранено на этом устройстве",
    },
    hin: {
      before: " ",
      after: " इस डिवाइस पर सहेजी गई है",
    },
    ben: {
      before: " ",
      after: " এই ডিভাইসে সংরক্ষিত আছে",
    },
    cmn: {
      before: " ",
      after: "已保存在这台设备上",
    },
    tam: {
      before: " ",
      after: " இந்தச் சாதனத்தில் சேமிக்கப்பட்டுள்ளது",
    },
    hat: {
      before: " ",
      after: " sove sou aparèy sa a",
    },
    npi: {
      before: " ",
      after: " यो उपकरणमा सुरक्षित छ",
    },
    translated_from: {
      urd: {
        before: " ",
        after: " is saved on this device",
      },
      tgl: {
        before: " ",
        after: " is saved on this device",
      },
      spa: {
        before: " ",
        after: " is saved on this device",
      },
      por: {
        before: " ",
        after: " is saved on this device",
      },
      ind: {
        before: " ",
        after: " is saved on this device",
      },
      fra: {
        before: " ",
        after: " is saved on this device",
      },
      jpn: {
        before: " ",
        after: " is saved on this device",
      },
      vie: {
        before: " ",
        after: " is saved on this device",
      },
      swh: {
        before: " ",
        after: " is saved on this device",
      },
      ukr: {
        before: " ",
        after: " is saved on this device",
      },
      pol: {
        before: " ",
        after: " is saved on this device",
      },
      ron: {
        before: " ",
        after: " is saved on this device",
      },
      deu: {
        before: " ",
        after: " is saved on this device",
      },
      rus: {
        before: " ",
        after: " is saved on this device",
      },
      hin: {
        before: " ",
        after: " is saved on this device",
      },
      ben: {
        before: " ",
        after: " is saved on this device",
      },
      cmn: {
        before: " ",
        after: " is saved on this device",
      },
      tam: {
        before: " ",
        after: " is saved on this device",
      },
      hat: {
        before: " ",
        after: " is saved on this device",
      },
      npi: {
        before: " ",
        after: " is saved on this device",
      },
    },
  };
  let words = app_shared_text_reader_language_around(parts, name);
  let tick = emoji_check();
  let text = text_combine(tick, words);
  return text;
}
