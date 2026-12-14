import { g_sermon_generate_chapter_passages_get } from "./g_sermon_generate_chapter_passages_get.mjs";
import { equal } from "./equal.mjs";
import { json_to } from "./json_to.mjs";
import { text_words } from "./text_words.mjs";
import { g_verify_book_name } from "./g_verify_book_name.mjs";
import { ebible_book_codes_old_testament } from "./ebible_book_codes_old_testament.mjs";
import { strongs_dictionary_both } from "./strongs_dictionary_both.mjs";
import { bible_interlinear_verse } from "./bible_interlinear_verse.mjs";
import { greater_than } from "./greater_than.mjs";
import { text_column } from "./text_column.mjs";
("Inspect a passage for study/drafting: prints the original, English, generated draft,");
("numbered tokens (indices for the matching game), and the word-by-word interlinear");
('(original | parsing | gloss ⟵ Strong\'s root definition). key is "5" or grouped "19,20".');
export async function g_sermon_pull(chapter, key) {
  let passages = await g_sermon_generate_chapter_passages_get(chapter);
  function lambda(x) {
    let left = x.verse_numbers.join(",");
    let eq = equal(left, key);
    return eq;
  }
  let p = passages.find(lambda);
  console.log("chapter:", chapter);
  let json = json_to(p.verse_numbers);
  console.log("vv:", json);
  console.log("GREEK  :", p.original);
  console.log("ENGLISH:", p.text);
  let v2 = p.sermon.replace(/\\r\\n/g, " / ");
  console.log("GENERATED:", v2);
  console.log("--- tokens ---");
  let toks = text_words(p.text);
  function lambda2(w, i) {
    let r = i + ":" + w;
    return r;
  }
  let v3 = toks.map(lambda2).join("  ");
  console.log(v3);
  console.log(
    "--- interlinear: original | parsing | gloss  ⟵ Strong's root definition ---",
  );
  let book_code = chapter.slice(0, 3);
  let book = g_verify_book_name(book_code);
  let v4 = chapter.slice(3);
  let chapter_number = Number(v4);
  let old_testament_is = ebible_book_codes_old_testament().includes(book_code);
  let strong_letter = old_testament_is ? "H" : "G";
  let dictionary = await strongs_dictionary_both();
  for (let v of p.verse_numbers) {
    let ref = book + " " + chapter_number + ":" + v;
    console.log("[" + ref + "]");
    let words = await bible_interlinear_verse(ref);
    for (let w of words) {
      let def = w.strong ? dictionary[strong_letter + w.strong] || null : null;
      let root = def ? (def.strongs_def || "").trim().replace(/\s+/g, " ") : "";
      if (greater_than(root.length, 110)) {
        root = root.slice(0, 110) + "…";
      }
      console.log(
        "  " +
          text_column(w.original, 13) +
          " " +
          text_column(w.parsing, 11) +
          " " +
          text_column(w.gloss, 15) +
          (root ? "  ⟵ " + root : ""),
      );
    }
  }
}
