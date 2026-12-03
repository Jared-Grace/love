export function app_shared_names() {
  "What each app is called where a person reads it, in plain words - the one place an app's name is written. The front page's cards and the browser tab both read it here, so a name changed here changes in both.";
  "Keyed by the app's short name, the one written into its address and its files. That short name is for the code; a person should never have to read an underscore to find out what they are about to open.";
  "An app absent from here is called by its short name, which is what every app was called before this existed.";
  "The front page gets no card of its own, so its name is the sentence its tab has always carried.";
  let r = {
    index: "Apps for reading the Bible and learning to program",
    bible: "Bible",
    bible_emoji: "Emoji Bible",
    bible_search: "Bible Search",
    bible_sermons: "Bible Sermons",
    learn_original: "Greek and Hebrew Bible",
    learn_ceb: "Cebuano Bible",
    learn_eng: "Learn English with the Bible",
    verses: "Verses",
    reply: "Reply",
    next: "Next Passage",
    g: "Gospel Game",
    g_bless: "Prayer Game",
    music: "Music",
    supper: "Lord's Supper",
    supper_tgl: "Lord's Supper in Tagalog",
    pray_auto: "Auto Pray",
    learn_js: "Learn JavaScript",
    replace: "Replace",
    examples: "Code Examples",
    design: "Designs",
    message: "Message",
    calendar: "Calendar",
    privacy: "Privacy Policy",
    sandbox: "Sandbox",
    g_bible: "g Bible",
    chapter_group: "Chapter Groups",
  };
  return r;
}
