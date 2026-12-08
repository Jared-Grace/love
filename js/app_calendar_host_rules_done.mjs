import { arguments_assert } from "./arguments_assert.mjs";
export function app_calendar_host_rules_done(settings) {
  arguments_assert(arguments, 1);
  let host = settings.host;
  let r = Boolean(host && host.rules_saved_at);
  return r;
}
