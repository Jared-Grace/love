import { arguments_assert } from "./arguments_assert.mjs";
import { html_document_body } from "./html_document_body.mjs";
import { app_shared_context_initialize_root } from "./app_shared_context_initialize_root.mjs";
import { app_g_verify } from "./app_g_verify.mjs";
export async function g_sermon_review_preview() {
  arguments_assert(arguments, 0);
  ("The sermon review - approving the game's sermon lines verse by verse - on the sandbox app at hash sermon_review, so it sits with the other review screens instead of among the apps. The chapter rides after the question mark, so a chapter link is sandbox.html?chapter=<code>#sermon_review.");
  ("It works on the dev server only, because it reads and writes through /api.");
  let root = html_document_body();
  await app_shared_context_initialize_root(root, app_g_verify);
}
