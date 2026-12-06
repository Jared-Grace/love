import { greater_than } from "./greater_than.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { folder_private_path } from "./folder_private_path.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { assert_json } from "./assert_json.mjs";
export async function private_names_watched() {
  "The people this machine talks to on Messenger, as the words of each one's name and the number of each one's conversation, read from the private list of chats - so a check can look for them without anybody having to write a name down.";
  "★ THE NAMES ARE READ, NEVER WRITTEN DOWN, AND THAT IS WHY THIS EXISTS (2026-12-06): a correspondent's name reached the public repository inside a test, and the only name list a gate knew was the purge list - one a person fills by hand, after the leak. The private chat list already holds every name, and it grows by itself as chats are read.";
  "★ A MISSING OR EMPTY LIST THROWS: a check with no names to look for would pass every push, which reads exactly like a push with no names in it.";
  "Each name's first line is the name as the chat list shows it. Words are cut where letters stop and kept in small letters; a word shorter than four letters is dropped, because titles and initials (Pst, Dr, J) name nobody.";
  arguments_assert(arguments, 0);
  let path = folder_private_path("messenger_waiting.json");
  let saved = await file_read_json(path);
  let waiting = saved.waiting;
  let any = Array.isArray(waiting) && greater_than(waiting.length, 0);
  assert_json(any, {
    hint: "the private chat list holds no chats, so there are no names to look for - and a check with nothing to look for passes everything",
    path,
  });
  let people = [];
  for (let chat of waiting) {
    let shown = String((chat.lines || [])[0] || "");
    let all = shown.toLowerCase().match(/\p{L}+/gu) || [];
    function long_enough(w) {
      let r = greater_than_equal(w.length, 4);
      return r;
    }
    let words = all.filter(long_enough);
    people.push({
      id: String(chat.id),
      all,
      words,
    });
  }
  return people;
}
