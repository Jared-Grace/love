import { arguments_assert } from "./arguments_assert.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_sermon_chapter_passages } from "./g_sermon_chapter_passages.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
export async function g_ot_flags_review() {
  arguments_assert(arguments, 0);
  ("The Old Testament sermon questions waiting on the human, each with the lines the game says now at every verse it names, so a question is answered against the real wording rather than a copy of it.");
  ("★ THE LINES ARE READ LIVE, NEVER STORED IN THE QUESTION. A verse saved again after the question was written shows its new wording, so an answer is never given about lines that are already gone.");
  let items = await file_read_json("data/g_ot_flags.json");
  let shown = [];
  for (let item of items) {
    let refs = property_get(item, "refs");
    let places = [];
    for (let ref of refs) {
      let chapter = property_get(ref, "chapter");
      let verse = property_get(ref, "verse");
      let passages = await g_sermon_chapter_passages(chapter);
      function holds(passage) {
        let r = passage.verse_numbers.includes(verse);
        return r;
      }
      let passage = passages.find(holds);
      function text_of(line) {
        let r2 = line.text;
        return r2;
      }
      let lines = passage ? passage.lines.map(text_of) : [];
      let scripture = passage ? passage.scripture : "";
      let verses = passage ? passage.verse_numbers.join(",") : verse;
      list_add(places, { chapter, verses, scripture, lines });
    }
    list_add(shown, {
      id: property_get(item, "id"),
      area: property_get(item, "area"),
      question: property_get(item, "question"),
      places,
    });
  }
  return shown;
}
