import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_host_rules_summary(settings, no_link_name) {
  arguments_assert(arguments, 2);
  let host = settings.host;
  if (not(host)) {
    let r = no_link_name();
    return r;
  }
  if (not(host.rules_saved_at)) {
    let r3 = "Not yet - look them over and press Save rules";
    return r3;
  }
  let parts = [
    host.messenger ? "WhatsApp and Messenger" : "WhatsApp only",
    equal(host.max_per_day, null)
      ? "no daily limit"
      : "at most " + host.max_per_day + " a day",
    equal(host.max_per_guest, null)
      ? "no limit per guest"
      : "at most " + host.max_per_guest + " per guest",
  ];
  let r2 = parts.join(" · ");
  return r2;
}
