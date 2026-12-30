// Args: <chapter code> ... The repeated-scenes check (same as g_arc_shared_steps_gate_run) for just these chapters.
// Prints one line per fault pair: chapter, the two indexes (nicknames), run length vs limit, and the shared steps;
// then a last line {chapters, faults}.
import fs from "fs";
import { g_openers_arc } from "../../js/g_openers_arc.mjs";
import { g_sermon_chapter_passages_chaptered } from "../../js/g_sermon_chapter_passages_chaptered.mjs";
import { g_arcs_shared_steps } from "../../js/g_arcs_shared_steps.mjs";
import { g_arc_written_turns_count } from "../../js/g_arc_written_turns_count.mjs";
import { run_chance_ceiling } from "../../js/run_chance_ceiling.mjs";
import { g_npc_nickname } from "../../js/g_npc_nickname.mjs";
const dir = "/home/j/a/user/storage/function/g_arc_write";
const opener_count = g_openers_arc().length;
let faults = 0;
for (const chapter of process.argv.slice(2)) {
  const j = JSON.parse(fs.readFileSync(`${dir}/${chapter}.json`, "utf8"));
  const choices = opener_count * (await g_sermon_chapter_passages_chaptered(chapter)).length;
  for (const pair of g_arcs_shared_steps(j.arcs)) {
    const ceiling = run_chance_ceiling(g_arc_written_turns_count(j.arcs, pair.index_a) * g_arc_written_turns_count(j.arcs, pair.index_b), choices);
    if (pair.turns <= ceiling) continue;
    faults++;
    console.log(chapter, `${pair.index_a} ${await g_npc_nickname(pair.index_a)} / ${pair.index_b} ${await g_npc_nickname(pair.index_b)}`, `run ${pair.turns} limit ${ceiling}`, "::", pair.steps.join(" | "));
  }
}
console.log(JSON.stringify({ chapters: process.argv.length - 2, faults }));
