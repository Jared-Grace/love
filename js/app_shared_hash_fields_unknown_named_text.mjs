import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_text_reader_language_around } from "./app_shared_text_reader_language_around.mjs";
export function app_shared_hash_fields_unknown_named_text(name) {
  "What the line at the top of a broken link's screen says when one kind of thing is wrong and can be named, in the language the reader of this app reads.";
  "Naming the kind is what earns this its own saying. It often tells a reader the whole of what happened by itself - they recognise the language they meant to ask for and see the letter they missed.";
  "Asked for as what stands before the name of the field and what stands after it, because urdu does not put the naming where english does.";
  arguments_assert(arguments, 1);
  let parts = {
    eng: {
      before: "This link asks for a ",
      after: " we do not have",
    },
    urd: {
      before: "یہ لنک ایسا ",
      after: " مانگتا ہے جو ہمارے پاس نہیں ہے",
    },
    tgl: {
      before: "Humihingi ang link na ito ng ",
      after: " na wala sa amin",
    },
    spa: {
      before: "Este enlace pide un dato (",
      after: ") que no tenemos",
    },
    por: {
      before: "Este link pede um dado (",
      after: ") que não temos",
    },
    ind: {
      before: "Tautan ini meminta data (",
      after: ") yang tidak kami miliki",
    },
    fra: {
      before: "Ce lien demande un élément (",
      after: ") que nous n'avons pas",
    },
    jpn: {
      before: "このリンクが求める",
      after: "はありません",
    },
    vie: {
      before: "Đường dẫn này yêu cầu một ",
      after: " mà chúng tôi không có",
    },
    swh: {
      before: "Kiungo hiki kinaomba ",
      after: " ambayo hatuna",
    },
    ukr: {
      before: "Це посилання просить ",
      after: ", якого в нас немає",
    },
    pol: {
      before: "Ten link prosi o coś, czego nie mamy: ",
      after: "",
    },
    ron: {
      before: "Acest link cere ceva ce nu avem: ",
      after: "",
    },
    deu: {
      before: "Dieser Link fragt nach ",
      after: ", das wir nicht haben",
    },
    rus: {
      before: "Эта ссылка запрашивает то, чего у нас нет: ",
      after: "",
    },
    hin: {
      before: "यह लिंक ऐसा ",
      after: " माँगता है जो हमारे पास नहीं है",
    },
    ben: {
      before: "এই লিঙ্কটি এমন একটি ",
      after: " চাইছে যা আমাদের কাছে নেই",
    },
    cmn: {
      before: "这个链接要的",
      after: "我们没有",
    },
    tam: {
      before: "இந்த இணைப்பு எங்களிடம் இல்லாத ஒரு ",
      after: "-ஐக் கேட்கிறது",
    },
    hat: {
      before: "Lyen sa a mande yon ",
      after: " nou pa genyen",
    },
    npi: {
      before: "यो लिङ्कले हामीसँग नभएको ",
      after: " माग्छ",
    },
    translated_from: {
      urd: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      tgl: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      spa: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      por: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      ind: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      fra: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      jpn: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      vie: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      swh: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      ukr: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      pol: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      ron: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      deu: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      rus: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      hin: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      ben: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      cmn: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      tam: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      hat: {
        before: "This link asks for a ",
        after: " we do not have",
      },
      npi: {
        before: "This link asks for a ",
        after: " we do not have",
      },
    },
  };
  let text = app_shared_text_reader_language_around(parts, name);
  return text;
}
