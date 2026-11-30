import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { assert_json } from "./assert_json.mjs";
import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { calendar_session_key_new } from "./calendar_session_key_new.mjs";
import { calendar_session_key_hash } from "./calendar_session_key_hash.mjs";
import { list_map } from "./list_map.mjs";
import { calendar_db_named_execute } from "./calendar_db_named_execute.mjs";
export async function calendar_e2e_host_add_named(database_name) {
  arguments_assert(arguments, 1);
  ("Writes a throwaway host straight into the named calendar database - calendar_test, or calendar (live) for the walk over the live page: a person, a host open every hour of every day from today, and a signed-in session, and answers {host_uid, slug, host_key}. A host signs in with Facebook, which a script cannot do, so this is the only way a test reaches the host's side (human, 2026-11-29: \"calendar needs to have a lot of testing to make sure it works so that any future deploys won't break existing users\"). Only the database's name comes in, and only those two names are taken; every value in the SQL is made here. Remove it again with ",
    fn_name("calendar_e2e_hosts_remove_named"),
    ".");
  ("It has a Messenger name, so its page offers Messenger as well as WhatsApp and the walk's Messenger flow has a button to press (FOUND 2026-11-30: the first live walk's host had none, so Messenger was never offered and that flow stopped). The name is its own slug; no guest's message goes anywhere, because a headless browser is signed in to nothing.");
  ("Its uid starts fb_walk_ and its slug walk, which no real host's can: a real host's uid is made at sign-in from Facebook or Firebase, so the cleanup that sweeps fb_walk_ never reaches a real host.");
  let known =
    equal(database_name, "calendar") || equal(database_name, "calendar_test");
  assert_json(known, {
    database_name,
  });
  let now_iso = new Date().toISOString();
  let today = now_iso.slice(0, 10);
  let now = date_now_milliseconds();
  let stamp = String(now);
  let host_uid = "fb_walk_" + stamp;
  let slug = "walk" + stamp;
  let host_key = calendar_session_key_new();
  let host_hash = await calendar_session_key_hash(host_key);
  function quoted(text) {
    let r = "'" + text + "'";
    return r;
  }
  function opening(weekday) {
    let r2 =
      "INSERT INTO openings (host_uid, from_day, weekday, start_minute, end_minute) VALUES (" +
      quoted(host_uid) +
      ", " +
      quoted(today) +
      ", " +
      weekday +
      ", 0, 1440);";
    return r2;
  }
  let setup = [
    "INSERT INTO people (uid, name, whatsapp, timezone, created_at) VALUES (" +
      quoted(host_uid) +
      ", 'Walk host', '15550000000', 'UTC', " +
      quoted(now_iso) +
      ");",
    "INSERT INTO hosts (uid, slug, messenger, block_minutes, meeting_minutes, created_at) VALUES (" +
      quoted(host_uid) +
      ", " +
      quoted(slug) +
      ", " +
      quoted(slug) +
      ", 60, 30, " +
      quoted(now_iso) +
      ");",
    ...list_map([0, 1, 2, 3, 4, 5, 6], opening),
    "INSERT INTO sessions (key_hash, uid, created_at) VALUES (" +
      quoted(host_hash) +
      ", " +
      quoted(host_uid) +
      ", " +
      quoted(now_iso) +
      ");",
  ];
  let sql = setup.join(" ");
  await calendar_db_named_execute(database_name, sql);
  let r3 = {
    host_uid,
    slug,
    host_key,
  };
  return r3;
}
