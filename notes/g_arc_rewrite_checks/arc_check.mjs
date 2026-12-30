import fs from "fs";
const banned = "ago able actually aged agree allowed anybody anyone approval argument arguing ashamed certain charge claim cruel deal dealt decent doubled earn expect expecting gain gladness guessing habit household instead measuring message neither otherwise owe owed owing plainly practised pretending purpose questions rather relationship silence since single slips steadies undo weight whatever whether".split(" ");
const extra = "night nights morning mornings evening evenings today yesterday tomorrow rain sun soldier soldiers king kings ruler rulers".split(" ");
const endings = ["", "s", "d", "ed", "ing", "ly", "es"];
const is_banned = (w) => banned.some((b) => endings.some((e) => w === b + e) || (b.endsWith("e") && w === b.slice(0, -1) + "ing"));
const is_extra = (w) => extra.includes(w);
for (const p of process.argv.slice(2)) {
  const a = JSON.parse(fs.readFileSync(p, "utf8"));
  let n = 0, yes = 0;
  const problems = [];
  const refs = {};
  const top = [a.occupation, a.trouble, a.summary, ...a.conversations.map((c) => c.catch_up)].join(" ").toLowerCase().match(/[a-z']+/g) || [];
  for (const w of top) {
    if (is_banned(w)) problems.push(`top: banned "${w}"`);
    if (is_extra(w)) problems.push(`top: check "${w}"`);
  }
  a.conversations.forEach((c, ci) => {
    if (ci === 0 && c.catch_up !== "") problems.push("first catch_up not empty");
    const seen = [];
    c.turns.forEach((t, ti) => {
      n++;
      refs[t.reference] = (refs[t.reference] || 0) + 1;
      if (t.believes === "yes") yes++;
      if (seen.length && seen[seen.length - 1] !== t.opener && seen.includes(t.opener)) problems.push(`c${ci} t${ti} opener split: ${t.opener}`);
      seen.push(t.opener);
      for (const f of ["before", "after"]) {
        // Words inside a quoted span are exempt (verse quotes, human's ruling 2026-12-16).
        const unquoted = t[f].replace(/"[^"]*"|“[^”]*”/g, " ");
        const words = unquoted.toLowerCase().match(/[a-z']+/g) || [];
        for (const w of words) {
          if (is_banned(w)) problems.push(`c${ci} t${ti} ${f}: banned "${w}"`);
          if (is_extra(w)) problems.push(`c${ci} t${ti} ${f}: check "${w}"`);
        }
      }
    });
  });
  if (yes !== 1) problems.push(`believes yes count ${yes}`);
  const sizes = a.conversations.map((c) => c.turns.length).join(",");
  console.log(JSON.stringify({ p, turns: n, sizes, problems, refs }));
}
