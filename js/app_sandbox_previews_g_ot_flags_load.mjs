import { arguments_assert } from "./arguments_assert.mjs";
export async function app_sandbox_previews_g_ot_flags_load() {
  arguments_assert(arguments, 0);
  let m = await import("./g_ot_flags_preview.mjs");
  let r = m.g_ot_flags_preview;
  return r;
}
