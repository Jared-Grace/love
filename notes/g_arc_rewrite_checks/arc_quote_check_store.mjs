// Args: [chapter code ...]. No args: every stored chapter.
// Prints each "quoted" span in a stored arc's before/after line that is not word-for-word inside its referenced verse,
// then a last line {bad, chapters_bad, chapters}.
import fs from "fs";
import { g_arc_chapter_passages_neighbours } from "../../js/g_arc_chapter_passages_neighbours.mjs";
import { g_passage_reference } from "../../js/g_passage_reference.mjs";
const dir = "/home/j/a/user/storage/function/g_arc_write";
const norm = (s) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
let codes = process.argv.slice(2);
if (!codes.length) codes = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort();
let bad = 0;
const chapters_bad = {};
for (const chapter of codes) {
  let j;
  try { j = JSON.parse(fs.readFileSync(`${dir}/${chapter}.json`, "utf8")); } catch { continue; }
  if (!j.arcs || !j.arcs.length) continue;
  const verses = {};
  for (const p of await g_arc_chapter_passages_neighbours(chapter)) verses[g_passage_reference(p)] = p.scripture;
  for (const { index, arc } of j.arcs)
    arc.conversations.forEach((c, ci) => c.turns.forEach((t, ti) => {
      const v = verses[t.reference];
      for (const f of ["before", "after"])
        for (const q of (t[f] || "").match(/"[^"]+"|“[^”]+”/g) || [])
          if (!v || !norm(v).includes(norm(q.slice(1, -1)))) {
            bad++;
            chapters_bad[chapter] = (chapters_bad[chapter] || 0) + 1;
            console.log(chapter, `index ${index} c${ci} t${ti} ${f}`, t.reference, q, "||", (v || "NO VERSE").slice(0, 160));
          }
    }));
}
console.log(JSON.stringify({ bad, chapters_bad: Object.keys(chapters_bad).length, chapters: codes.length }));
