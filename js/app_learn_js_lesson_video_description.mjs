export function app_learn_js_lesson_video_description(lesson_id, title) {
  "The words under a lesson video on YouTube: its title, and a link that opens that same lesson in the app, on its examples screen, so a viewer can try it themselves without hunting for it. lesson_id is the lesson's short id - the frozen word the app's address uses - and never its number, which shifts whenever a lesson is inserted.";
  "THE LINK IS THE PUBLIC SITE WITHOUT .html, because the site answers learn_js.html with a move to /learn_js; linking the final address saves the viewer's phone a round trip.";
  "THE SITE IS christarose.org, not the Firebase address: it is short enough to say aloud and type off a screen, which a Short needs because its links may not be clickable.";
  let url =
    "https://christarose.org/learn_js#lesson=" +
    lesson_id +
    ",screen=examples";
  let lines = [
    title,
    "",
    "Try this lesson yourself, free:",
    url,
    "",
    "Learn JavaScript one small step at a time.",
    "",
    "#javascript #coding #learntocode",
  ];
  let r = lines.join("\n");
  return r;
}
