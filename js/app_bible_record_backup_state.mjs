import { arguments_assert } from "./arguments_assert.mjs";
import { global_function_initialize } from "./global_function_initialize.mjs";
export function app_bible_record_backup_state() {
  "The one backup of all unsent videos running on this page, shared by every passage's Back up button (human 2026-12-02: can the progress keep showing on other passages?): { running, said, percent, buttons } - whether a backup is going, what the buttons say, how much of the video going up now has been sent, and every Back up button drawn so far.";
  arguments_assert(arguments, 0);
  let state = global_function_initialize(app_bible_record_backup_state, {
    running: false,
    said: "",
    percent: 0,
    buttons: [],
  });
  return state;
}
