import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { file_exists } from "./file_exists.mjs";
import { calendar_walk_secret_path } from "./calendar_walk_secret_path.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
import { calendar_walk_secret_read } from "./calendar_walk_secret_read.mjs";
import { calendar_worker_stage } from "./calendar_worker_stage.mjs";
import { calendar_worker_routes } from "./calendar_worker_routes.mjs";
import { child_output_wait_deadline } from "./child_output_wait_deadline.mjs";
export async function calendar_walk_secret_put() {
  arguments_assert(arguments, 0);
  ("Makes the calendar walk secret if this machine has none - 32 random bytes as hex, in the private folder (see ",
    fn_name("calendar_walk_secret_path"),
    ") - and hands it to the LIVE calendar server as CALENDAR_WALK_SECRET with wrangler secret put (human, 2026-11-30, asked for the secret file so the live page can be walked by a headless browser). Answers {made, put}; never the secret.");
  ("To change the secret - if it ever leaks - delete the file and run this again: a new one is made and replaces the old on the server, and the old stops working at once.");
  ("The secret goes to wrangler on its standard input, never as a word on its command line, where any program listing this machine's processes could read it.");
  let made = false;
  let file_path = calendar_walk_secret_path();
  let exists = await file_exists(file_path);
  if (not(exists)) {
    let crypto = await import("crypto");
    let file_path2 = calendar_walk_secret_path();
    await file_overwrite(
      file_path2,
      crypto.randomBytes(32).toString("hex") + "\n",
    );
    made = true;
  }
  let secret = await calendar_walk_secret_read();
  let routes = calendar_worker_routes();
  let folder = await calendar_worker_stage(routes);
  let cp = await import("child_process");
  let words = ["wrangler", "secret", "put", "CALENDAR_WALK_SECRET"];
  let child = cp.spawn("npx", words, {
    cwd: folder,
    shell: false,
    detached: true,
  });
  child.stdin.write(secret);
  child.stdin.end();
  await child_output_wait_deadline(child, "npx", words, 120000);
  let r = {
    made,
    put: true,
  };
  return r;
}
