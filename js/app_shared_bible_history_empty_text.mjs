import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_history_empty_text() {
  "What an empty list of remembered readings says.";
  "It says what will be here rather than only that nothing is. Somebody who opens this and finds a blank screen cannot tell whether they have nothing kept or whether the keeping is broken, and the answer matters most to the reader who has just lost a tab.";
  let texts = {
    eng: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
    urd: "ابھی کچھ نہیں۔ آپ جو بھی پڑھ رہے ہوں وہ یہاں یاد رکھا جاتا ہے، تاکہ کوئی ٹیب بند ہو جائے تو آپ واپس آ سکیں۔",
    tgl: "Wala pa. Anumang binabasa mo ay naaalala rito, para mabalikan mo ito kung magsara ang isang tab.",
    spa: "Nada todavía. Lo que estés leyendo se recuerda aquí, para que puedas volver a ello si se cierra una pestaña.",
    por: "Nada ainda. O que você estiver lendo fica guardado aqui, para que você possa voltar se uma aba fechar.",
    ind: "Belum ada. Apa pun yang kamu baca diingat di sini, jadi kamu bisa kembali ke sana jika sebuah tab tertutup.",
    fra: "Rien pour l'instant. Ce que vous lisez est gardé ici, pour que vous puissiez y revenir si un onglet se ferme.",
    jpn: "まだ何もありません。読んでいる箇所はここに記録されるので、タブが閉じてもまた戻って来られます。",
    vie: "Chưa có gì. Những gì bạn đang đọc sẽ được ghi nhớ ở đây, để bạn có thể quay lại nếu lỡ đóng thẻ.",
    swh: "Bado hakuna kitu. Chochote unachosoma kinakumbukwa hapa, ili uweze kurudi kwake kama ukurasa utafungwa.",
    ukr: "Поки що нічого. Усе, що ви читаєте, зберігається тут, тож ви зможете повернутися до цього, якщо вкладка закриється.",
    pol: "Na razie nic. To, co czytasz, jest tu zapamiętywane, więc możesz do tego wrócić, jeśli karta się zamknie.",
    ron: "Încă nimic. Ce citiți este ținut minte aici, ca să puteți reveni dacă se închide o filă.",
    deu: "Noch nichts. Was Sie lesen, wird hier gemerkt, damit Sie zurückkehren können, wenn ein Tab geschlossen wird.",
    rus: "Пока ничего нет. То, что вы читаете, запоминается здесь, чтобы вы могли вернуться к этому, если вкладка закроется.",
    hin: "अभी कुछ नहीं। आप जो भी पढ़ते हैं, वह यहाँ याद रखा जाता है, ताकि टैब बंद हो जाए तो भी आप उस पर लौट सकें।",
    ben: "এখনও কিছু নেই। আপনি যা পড়ছেন তা এখানে মনে রাখা হয়, যাতে ট্যাব বন্ধ হয়ে গেলেও আপনি সেখানে ফিরে আসতে পারেন।",
    cmn: "还没有内容。你读过的地方都会记在这里，就算标签页关了，你也能回来接着读。",
    tam: "இன்னும் எதுவும் இல்லை. நீங்கள் வாசிப்பது இங்கே நினைவில் வைக்கப்படும்; ஒரு டேப் மூடினாலும் நீங்கள் மீண்டும் அதற்குத் திரும்பலாம்.",
    hat: "Poko gen anyen. Sa w ap li a ap rete sonje isit la, konsa ou ka retounen sou li si yon onglè fèmen.",
    npi: "अहिलेसम्म केही छैन। तपाईंले जे पढ्दै हुनुहुन्छ त्यो यहाँ सम्झिइन्छ, ताकि ट्याब बन्द भए पनि तपाईं फेरि त्यहीँ फर्कन सक्नुहुन्छ।",
    translated_from: {
      urd: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      tgl: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      spa: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      por: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      ind: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      fra: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      jpn: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      vie: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      swh: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      ukr: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      pol: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      ron: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      deu: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      rus: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      hin: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      ben: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      cmn: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      tam: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      hat: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
      npi: "Nothing yet. Whatever you are reading is remembered here, so you can come back to it if a tab closes.",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
