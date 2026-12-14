import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { not } from "./not.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_sermon_stores_passages } from "./g_sermon_stores_passages.mjs";
import { g_doctrine_passage_range } from "./g_doctrine_passage_range.mjs";
export async function g_doctrine_issues_sermon_passages() {
  "Every written sermon passage that stands on a verse one of the doctrine questions names as a side's support, paired with that question: where a sermon line is likeliest to settle what the text leaves open.";
  "★ ONLY THESE NEED A JUDGE. A line far from every contested verse can still decide a question, but a line on one of them is where the pull to decide is strongest, so these are read first and the count says how big the reading is.";
  "A passage named by two questions is listed once under each, because each question asks its own thing of the same lines.";
  let issues = await file_read_json("data/g_doctrine_issues.json");
  let passages = await g_sermon_stores_passages();
  let found = [];
  for (let issue of issues) {
    function lambda(reading) {
      let r = reading.passages;
      return r;
    }
    let named = issue.readings.flatMap(lambda);
    for (let reference of named) {
      let range = g_doctrine_passage_range(reference);
      for (let passage of passages) {
        let code = passage.chapter_code;
        let same_book = code.startsWith(range.book_code);
        if (not(same_book)) {
          continue;
        }
        let v2 = code.slice(range.book_code.length);
        let chapter = Number(v2);
        if (not_equal(chapter, range.chapter)) {
          continue;
        }
        let verses = passage.verse_numbers;
        function lambda2(v) {
          let r2 =
            greater_than_equal(v, range.verse_first) &&
            less_than_equal(v, range.verse_last);
          return r2;
        }
        let overlaps = equal(range.verse_first, null) || verses.some(lambda2);
        if (not(overlaps)) {
          continue;
        }
        function lambda3(line) {
          let r3 = line.text;
          return r3;
        }
        found.push({
          id: issue.id,
          reference,
          chapter_code: code,
          verse_numbers: verses,
          lines: passage.lines.map(lambda3),
        });
      }
    }
  }
  return found;
}
