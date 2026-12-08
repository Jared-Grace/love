import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
export function app_calendar_host_about_summary(settings) {
  arguments_assert(arguments, 1);
  let person = settings.person;
  if (not(person)) {
    let r = "Not yet";
    return r;
  }
  let host = settings.host;
  let line = person.name + " · " + person.whatsapp;
  if (host) {
    line = line + " · link name " + host.slug;
  }
  return line;
}
