import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { greater_than } from "./greater_than.mjs";
import { not } from "./not.mjs";
import { math_max } from "./math_max.mjs";
export function bible_glyph_verse_marks_sibling_misplaced(words, rows) {
  "Each mark in one drawn verse that its draft row asks to be its sibling instead - the eye where the draft says see, the plain ear where it says hear - with the position of the word in the verse.";
  "$plain words";
  "the verse's words as the parsed chapter holds them: a plain word is text, a drawn word is a list of parts. It is read and nothing about it runs.";
  "$plain rows";
  "the draft rows of the same verse, each with the English it glosses, its Strong's number and the mark the root table gives it. They are read and nothing about them runs.";
  "TWO MARKS THAT ONLY CHANGED PLACES LEAVE EVERY COUNT RIGHT, which is why the counting gates cannot see this. A verse that says my eyes have seen holds one eye and one seeing, and a page drawing them the other way round holds one of each too. Eighty nine verses stood like that when this was written, Genesis three six among them, with every gate green.";
  "A MARK IS TIED TO ITS ROW BY THE WORDS DRAWN JUST BEFORE IT. The row glosses a phrase whose last word is the one the mark replaced, so the rest of the phrase - in Your, they had, the outward - is what the page spells just before the mark. The longest such match wins, and two rows asking for different siblings that match equally well tie nothing, because guessing between them is exactly the error this exists to find.";
  "A MARK NOTHING TIES IS TIED BY ELIMINATION ONLY WHEN THAT IS FORCED. If every unused row of its kind asks for the same mark, there is only one thing it could be. Otherwise it is left unjudged rather than judged wrong, so about one mark in fourteen is never asked about - the price of never accusing a verse the draft does not convict.";
  let family = {
    eye: "eye",
    eyes: "eye",
    ear: "ear",
    "ear+loudspeaker": "ear",
  };
  let plain = function lambda(t) {
    let r = t.toLowerCase().replace(/[^a-z']/g, "");
    return r;
  };
  function lambda2(row) {
    let neq = not_equal(family[row.glyph], undefined);
    return neq;
  }
  let seated = rows.filter(lambda2);
  let found = [];
  if (equal(seated.length, 0)) {
    return found;
  }
  let used = new Set();
  let left = [];
  for (let index = 0; less_than(index, words.length); index++) {
    let word = words[index];
    if (equal(typeof word, "string")) {
      continue;
    }
    function lambda3(part) {
      let neq2 = not_equal(typeof part, "string");
      return neq2;
    }
    let marks = word.filter(lambda3);
    if (not_equal(marks.length, 1)) {
      continue;
    }
    let drew = marks[0].join("+");
    if (equal(family[drew], undefined)) {
      continue;
    }
    function lambda4(w) {
      let r2 = equal(typeof w, "string") ? plain(w) : null;
      return r2;
    }
    let b = subtract(index, 4);
    let m = math_max(0, b);
    let before = words.slice(m, index).map(lambda4);
    let best = null;
    let best_score = 0;
    let tie = false;
    function lambda6(candidate, j) {
      if (used.has(j) || not_equal(family[candidate.glyph], family[drew])) {
        return;
      }
      function lambda5(t) {
        let neq3 = not_equal(t, "");
        return neq3;
      }
      let gloss = String(candidate.gloss || "")
        .split(/\s+/)
        .map(plain)
        .filter(lambda5);
      gloss.pop();
      let score = 0;
      while (
        less_than(score, gloss.length) &&
        less_than(score, before.length) &&
        equal(
          gloss[subtract(subtract(gloss.length, 1), score)],
          before[subtract(subtract(before.length, 1), score)],
        )
      ) {
        score++;
      }
      if (greater_than(score, best_score)) {
        best = j;
        best_score = score;
        tie = false;
      } else if (
        equal(score, best_score) &&
        greater_than(score, 0) &&
        not_equal(seated[best].glyph, candidate.glyph)
      ) {
        tie = true;
      }
    }
    seated.forEach(lambda6);
    if (equal(best, null) || tie) {
      left.push({
        index,
        drew,
      });
      continue;
    }
    used.add(best);
    let row = seated[best];
    if (not_equal(row.glyph, drew)) {
      found.push({
        index,
        drew,
        wanted: row.glyph,
        gloss: row.gloss,
        strong: row.strong,
      });
    }
  }
  for (let { index, drew } of left) {
    function lambda7(unused, j) {
      let b2 = used.has(j);
      let r3 = not(b2) && equal(family[unused.glyph], family[drew]);
      return r3;
    }
    let rest = seated.filter(lambda7);
    function lambda8(each_row) {
      let r4 = each_row.glyph;
      return r4;
    }
    let v = rest.map(lambda8);
    let glyphs = new Set(v);
    if (not_equal(glyphs.size, 1)) {
      continue;
    }
    let row = rest[0];
    let v2 = seated.indexOf(row);
    used.add(v2);
    if (not_equal(row.glyph, drew)) {
      found.push({
        index,
        drew,
        wanted: row.glyph,
        gloss: row.gloss,
        strong: row.strong,
      });
    }
  }
  return found;
}
