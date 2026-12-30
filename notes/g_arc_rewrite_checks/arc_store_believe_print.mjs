import fs from "fs";
const j = JSON.parse(fs.readFileSync(`/home/j/a/user/storage/function/g_arc_write/${process.argv[2]}.json`, "utf8"));
for (const { index, arc } of j.arcs) {
  const b = [];
  arc.conversations.forEach((c, ci) => c.turns.forEach((t, ti) => { if (t.believes === "yes") b.push(`c${ci + 1}t${ti + 1} ${t.reference}`); }));
  console.log(index, arc.conversations.reduce((n, c) => n + c.turns.length, 0), b.join(";"), arc.summary.slice(0, 50));
}
