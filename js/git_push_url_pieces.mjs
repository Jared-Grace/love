import { ceil } from "./ceil.mjs";
import { math_min } from "./math_min.mjs";
import { floor } from "./floor.mjs";
import { greater_than } from "./greater_than.mjs";
import { divide } from "./divide.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { git_url_head_carries_commit } from "./git_url_head_carries_commit.mjs";
import { git_folder_commit_ancestor_is } from "./git_folder_commit_ancestor_is.mjs";
import { git_folder_run } from "./git_folder_run.mjs";
import { catch_error_text_or_null_async } from "./catch_error_text_or_null_async.mjs";
import { assert_json } from "./assert_json.mjs";
export async function git_push_url_pieces(folder, url, commit) {
  "$plain folder";
  "$plain url";
  "$plain commit";
  "Puts commit onto the main branch of one address, over the top of whatever was there, sending the history in pieces, oldest first, and halving a piece whenever its sending fails. Starts after what the address already stands on when that is underneath commit, so a second run only sends what the first did not. Answers the address, how many pieces landed, and each failure's last line.";
  "★ ONE SEND OF A WHOLE REWRITTEN HISTORY DOES NOT ARRIVE (2026-12-06): 724 MB in one push - GitHub closed the connection partway, three times, and GitLab refused it on a size limit. Eight pieces, oldest first, got GitHub seven of eight and GitLab past the limit; the eighth, the newest and heaviest stretch, dropped again. So the piece size is not fixed: a failure halves it and the same stretch is tried again.";
  "★ ONLY THE FIRST PIECE REPLACES ANYTHING: every later piece sits on top of the one before, so each is forced only for uniformity, never because it needs to be.";
  "Gives up, throwing, when a single commit will not go - a piece cannot be halved further, and trying it again would loop for ever.";
  arguments_assert(arguments, 3);
  let stands = await git_url_head_carries_commit(folder, url, commit);
  let range = commit;
  if (stands.known) {
    let under = await git_folder_commit_ancestor_is(
      folder,
      stands.found,
      commit,
    );
    if (under) {
      range = stands.found + ".." + commit;
    }
  }
  function present(line) {
    let r = greater_than(line.length, 0);
    return r;
  }
  let v = await git_folder_run(folder, ["rev-list", "--reverse", range]);
  let listed = String(v).split("\n").filter(present);
  let p = divide(listed.length, 8);
  let size = ceil(p);
  let at = 0;
  let landed = 0;
  let failures = [];
  while (less_than(at, listed.length)) {
    let end = math_min(at + size, listed.length);
    let target = listed[subtract(end, 1)];
    async function send() {
      await git_folder_run(folder, [
        "push",
        "--force",
        url,
        target + ":refs/heads/main",
      ]);
    }
    let trouble = await catch_error_text_or_null_async(send);
    if (equal(trouble, null)) {
      at = end;
      landed = landed + 1;
      continue;
    }
    let lines = trouble.trim().split("\n");
    failures.push(lines[subtract(lines.length, 1)]);
    let b = greater_than(size, 1);
    assert_json(b, {
      hint: "a single commit would not go to this address, so it cannot be cut smaller - read the last failure: a size limit or a protected branch both stop here",
      url,
      target,
      failures,
    });
    let p2 = divide(size, 2);
    size = floor(p2);
  }
  let r = {
    url,
    commits: listed.length,
    landed,
    failures,
  };
  return r;
}
