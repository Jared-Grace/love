import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_licences_intro_text() {
  "What the credits say about themselves before naming anybody, in the language the reader of this app reads.";
  let texts = {
    eng: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
    urd: "یہاں کی ہر بائبل اُسے بنانے والوں نے مفت دی۔ کچھ نے بدلے میں اپنا نام لکھے جانے کی درخواست کی۔ یہ وہ لوگ ہیں، اور ساتھ وہ شرائط جن پر ہر ایک دی گئی",
    tgl: "Bawat Biblia rito ay ipinamigay ng mga gumawa nito. May ilang humiling na banggitin ang kanilang pangalan bilang kapalit. Narito sila, kasama ang mga tuntunin kung saan ibinigay ang bawat isa",
    spa: "Cada Biblia aquí fue regalada por las personas que la hicieron. Algunas pidieron ser nombradas a cambio. Aquí están, con los términos con que se dio cada una",
    por: "Cada Bíblia aqui foi doada pelas pessoas que a fizeram. Algumas pediram para ser citadas em troca. Aqui estão, com os termos em que cada uma foi dada",
    ind: "Setiap Alkitab di sini diberikan dengan cuma-cuma oleh orang-orang yang membuatnya. Beberapa meminta agar nama mereka disebut sebagai gantinya. Inilah mereka, dengan ketentuan yang menyertai masing-masing",
    fra: "Chaque Bible ici a été donnée gratuitement par ceux qui l'ont faite. Certains ont demandé à être nommés en retour. Les voici, avec les conditions de chacune",
    jpn: "ここにある聖書はすべて、それを作った人々が無償で提供したものです。その代わりに名前を記すよう求めた人もいます。それぞれの提供条件とともに、ここに記します",
    vie: "Mỗi bản Kinh Thánh ở đây đều được chính những người làm ra nó tặng miễn phí. Một số người xin được ghi tên. Đây là danh sách, kèm theo điều khoản của từng bản",
    swh: "Kila Biblia hapa ilitolewa bure na watu walioitengeneza. Baadhi waliomba watajwe kwa jina. Hawa hapa, pamoja na masharti ambayo kila moja ilitolewa kwayo",
    ukr: "Кожну Біблію тут безкоштовно дали люди, які її створили. Деякі попросили, щоб їх за це назвали. Ось вони, разом з умовами, на яких дано кожну",
    pol: "Każdą Biblię tutaj udostępnili za darmo ludzie, którzy ją przygotowali. Niektórzy prosili, aby w zamian ich wymienić. Oto oni, razem z warunkami, na jakich każda została udostępniona",
    ron: "Fiecare Biblie de aici a fost dăruită de oamenii care au făcut-o. Unii au cerut să fie numiți în schimb. Iată-i, împreună cu condițiile în care a fost dăruită fiecare",
    deu: "Jede Bibel hier wurde von den Menschen verschenkt, die sie gemacht haben. Manche baten darum, dafür genannt zu werden. Hier sind sie, mit den Bedingungen, unter denen jede geschenkt wurde",
    rus: "Каждую Библию здесь подарили люди, которые её создали. Некоторые попросили, чтобы их за это назвали. Вот они, с условиями, на которых подарена каждая",
    hin: "यहाँ की हर बाइबल उसे बनाने वालों ने मुफ़्त दी है। कुछ ने बदले में अपना नाम लिखे जाने को कहा। ये रहे वे, और हर एक जिन शर्तों पर दी गई",
    ben: "এখানকার প্রতিটি বাইবেল যাঁরা তৈরি করেছেন তাঁরাই বিনামূল্যে দিয়েছেন। কেউ কেউ বিনিময়ে নিজেদের নাম উল্লেখ করতে বলেছেন। এই যে তাঁরা, এবং প্রতিটি বাইবেল যে শর্তে দেওয়া হয়েছে",
    cmn: "这里的每一本圣经都是由制作者免费提供的。有些提供者要求署名作为回报。下面列出他们，以及每本圣经所附的条款",
    tam: "இங்குள்ள ஒவ்வொரு வேதாகமமும் அதை உருவாக்கியவர்களால் இலவசமாகக் கொடுக்கப்பட்டது. சிலர் பதிலுக்குத் தங்கள் பெயர் குறிப்பிடப்பட வேண்டும் என்று கேட்டார்கள். இதோ அவர்கள், ஒவ்வொன்றும் கொடுக்கப்பட்ட விதிமுறைகளுடன்",
    hat: "Chak Bib isit la, se moun ki te fè l yo ki te bay li gratis. Gen kèk ki te mande pou yo site non yo an retou. Men yo, ak kondisyon chak Bib te bay ak yo",
    translated_from: {
      urd: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      tgl: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      spa: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      por: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      ind: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      fra: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      jpn: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      vie: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      swh: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      ukr: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      pol: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      ron: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      deu: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      rus: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      hin: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      ben: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      cmn: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      tam: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
      hat: "Every Bible here was given away by the people who made it. Some asked to be named in return. Here they are, with the terms each one was given on",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
