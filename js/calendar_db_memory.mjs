import { DatabaseSync } from "node:sqlite";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_db_schema } from "./calendar_db_schema.mjs";
import { equal } from "./equal.mjs";
export function calendar_db_memory() {
  arguments_assert(arguments, 0);
  ("An empty calendar database kept only in memory, with the real tables and indexes, in the shape the Worker hands its code - prepare(sql).bind(...values) then first(), all() or run() - so the code the Worker runs can be tested on this machine with no network and nobody's real rows.");
  let sqlite = new DatabaseSync(":memory:");
  let sql2 = calendar_db_schema();
  sqlite.exec(sql2);
  function prepare(sql) {
    function bind(...values) {
      async function first() {
        let row = sqlite.prepare(sql).get(...values);
        let r = equal(row, undefined) ? null : row;
        return r;
      }
      async function all() {
        let r2 = {
          results: sqlite.prepare(sql).all(...values),
        };
        return r2;
      }
      async function run() {
        let done = sqlite.prepare(sql).run(...values);
        let r3 = {
          meta: {
            changes: Number(done.changes),
          },
        };
        return r3;
      }
      let r4 = {
        first,
        all,
        run,
      };
      return r4;
    }
    let r5 = {
      ...bind(),
      bind,
    };
    return r5;
  }
  async function batch(statements) {
    let answers = [];
    for (let s of statements) {
      let answer = await s.run();
      answers.push(answer);
    }
    return answers;
  }
  let r6 = {
    prepare,
    batch,
  };
  return r6;
}
