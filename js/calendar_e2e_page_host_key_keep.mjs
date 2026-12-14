import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
export async function calendar_e2e_page_host_key_keep(page, host_key) {
  arguments_assert(arguments, 2);
  ("Signs a headless browser's page in as the host whose session key is host_key, before the calendar page is opened: the key is written where ",
    fn_name("app_calendar"),
    " keeps it, so the page opens on the host's home. The writing runs inside the browser, so it may use nothing of this repo but what it is handed.");
  function host_key_keep(kept) {
    let v = JSON.stringify({
      value: kept.key,
    });
    localStorage.setItem(kept.name, v);
  }
  let name = fn_name("app_calendar") + " host_key";
  await page.addInitScript(host_key_keep, {
    name,
    key: host_key,
  });
}
