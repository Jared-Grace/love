import { arguments_assert } from "./arguments_assert.mjs";
export async function app_sandbox_previews_g_doctrine_issues_load() {
  arguments_assert(arguments, 0);
  let m = await import("./g_doctrine_issues_preview.mjs");
  let r = m.g_doctrine_issues_preview;
  return r;
}
