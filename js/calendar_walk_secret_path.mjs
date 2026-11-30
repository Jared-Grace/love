import { arguments_assert } from "./arguments_assert.mjs";
import { folder_private_path } from "./folder_private_path.mjs";
export function calendar_walk_secret_path() {
  arguments_assert(arguments, 0);
  ('Where this machine keeps the calendar walk secret: the words a browser walk sends the LIVE server so its spam check lets a headless browser through (human, 2026-11-30: "a file that has a secret guid ... and the server reads from the file so the guid is only known to that file"). In the private folder, which never leaves this machine, because the repo is public and anyone holding the words could skip the spam check. The live server holds the same words as its CALENDAR_WALK_SECRET.');
  let r = folder_private_path("calendar_walk_secret.txt");
  return r;
}
