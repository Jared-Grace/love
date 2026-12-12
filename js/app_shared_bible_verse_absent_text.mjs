import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_verse_absent_text() {
  "What stands under a reference when not one of the bibles being read had any words at that reference.";
  "Say what happened, then both of the two things it can mean, then offer the way forward as a question. A reader who is handed a reference with a blank under it cannot tell a bible that stops short of this verse from a fetch that failed, and cannot tell either of those from a page that is broken; all three look the same, which is nothing at all.";
  "The way forward is another bible rather than a button, because every page that draws a verse lets the reader choose which bibles they read, and not every one of them has a way to open the chapter.";
  let texts = {
    eng: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
    urd: "جو بائبل آپ پڑھ رہے ہیں اُس نے یہاں کوئی الفاظ نہیں دیے۔ ہو سکتا ہے اُس بائبل میں یہ آیت نہ ہو، یا الفاظ ابھی پہنچے نہ ہوں۔ کیا کسی اور بائبل میں یہ آیت ہو گی؟",
    tgl: "Walang ibinigay na salita rito ang Bibliang binabasa mo. Maaaring wala sa Bibliang iyon ang talatang ito, o maaaring hindi pa dumating ang mga salita. Mayroon kayang ibang Biblia na may talatang ito?",
    spa: "La Biblia que estás leyendo no dio palabras aquí. Puede que esa Biblia no tenga este versículo, o que las palabras no hayan llegado. ¿Tendrá otra Biblia este versículo?",
    por: "A Bíblia que você está lendo não trouxe palavras aqui. Talvez essa Bíblia não tenha este versículo, ou as palavras não chegaram. Outra Bíblia teria este versículo?",
    ind: "Alkitab yang kamu baca tidak memberi kata-kata di sini. Mungkin Alkitab itu tidak memuat ayat ini, atau kata-katanya belum sampai. Apakah Alkitab lain memuat ayat ini?",
    fra: "La Bible que vous lisez ne donne aucun mot ici. Elle ne contient peut-être pas ce verset, ou les mots ne sont pas encore arrivés. Une autre Bible aurait-elle ce verset ?",
    jpn: "読んでいる聖書には、ここに言葉がありませんでした。その聖書にはこの節がないか、言葉がまだ届いていないのかもしれません。別の聖書にはこの節があるでしょうか？",
    vie: "Bản Kinh Thánh bạn đang đọc không có chữ nào ở đây. Có thể bản đó không có câu này, hoặc chữ chưa tải về kịp. Một bản Kinh Thánh khác có câu này không?",
    swh: "Biblia unayosoma haikutoa maneno hapa. Huenda Biblia hiyo haina mstari huu, au maneno hayajafika bado. Je, Biblia nyingine ingekuwa na mstari huu?",
    ukr: "Біблія, яку ви читаєте, не має тут слів. Можливо, у цій Біблії немає цього вірша, або слова не завантажилися. Може, цей вірш є в іншій Біблії?",
    pol: "Biblia, którą czytasz, nie podała tu żadnych słów. Może ta Biblia nie ma tego wersetu albo słowa nie dotarły. Czy inna Biblia może mieć ten werset?",
    ron: "Biblia pe care o citiți nu are cuvinte aici. Poate această Biblie nu conține versetul, sau cuvintele nu au sosit. Ar putea o altă Biblie să aibă acest verset?",
    deu: "Die Bibel, die Sie lesen, hat hier keine Worte geliefert. Vielleicht enthält diese Bibel diesen Vers nicht, oder die Worte sind nicht angekommen. Hätte eine andere Bibel diesen Vers?",
    rus: "В Библии, которую вы читаете, здесь нет слов. Возможно, в этой Библии нет этого стиха, или слова не загрузились. Может быть, этот стих есть в другой Библии?",
    hin: "आप जो बाइबल पढ़ रहे हैं, उसमें यहाँ कोई शब्द नहीं आए। हो सकता है उस बाइबल में यह पद न हो, या शब्द अभी पहुँचे न हों। क्या किसी और बाइबल में यह पद होगा?",
    ben: "আপনি যে বাইবেলটি পড়ছেন তাতে এখানে কোনো শব্দ আসেনি। হয়তো ওই বাইবেলে এই পদটি নেই, অথবা শব্দগুলি এখনও এসে পৌঁছায়নি। অন্য কোনো বাইবেলে কি এই পদটি থাকবে?",
    cmn: "你正在读的圣经在这里没有文字。这本圣经可能没有这节经文，也可能文字还没加载出来。换一本圣经会有这节吗？",
    tam: "நீங்கள் வாசிக்கும் வேதாகமம் இங்கே எந்த வார்த்தையும் தரவில்லை. அந்த வேதாகமத்தில் இந்த வசனம் இல்லாமல் இருக்கலாம், அல்லது வார்த்தைகள் இன்னும் வந்து சேராமல் இருக்கலாம். வேறொரு வேதாகமத்தில் இந்த வசனம் இருக்குமா?",
    hat: "Bib w ap li a pa bay okenn mo isit la. Petèt Bib sa a pa gen vèsè sa a, oswa mo yo poko rive. Èske yon lòt Bib ta gen vèsè sa a?",
    npi: "तपाईंले पढ्दै गर्नुभएको बाइबलले यहाँ कुनै शब्द दिएन। त्यो बाइबलमा यो पद नहुन सक्छ, वा शब्दहरू आइपुगेका नहुन सक्छन्। के अर्को बाइबलमा यो पद होला?",
    translated_from: {
      urd: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      tgl: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      spa: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      por: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      ind: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      fra: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      jpn: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      vie: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      swh: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      ukr: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      pol: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      ron: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      deu: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      rus: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      hin: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      ben: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      cmn: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      tam: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      hat: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
      npi: "The Bible you are reading gave no words here. That Bible may not carry this verse, or the words may not have arrived. Would another Bible have this verse?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
