import { each_async } from "./each_async.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function calendar_e2e_page_unavailable_shows(
  guest_key,
  host_key,
  expected_utcs,
) {
  arguments_assert(arguments, 3);
  ('Opens the calendar\'s dev page in a headless browser twice - once as the guest holding guest_key, once as the host holding host_key - and checks each screen draws "Not available: " followed by exactly the dates of expected_utcs, in order (human, 2026-11-30, chose to check the page itself and not only the data behind it). The walks before this only read what the server sends; this reads what a person sees.');
  ("The dates are worked out inside the same browser with the same words the page uses, so the browser's own language and time zone cannot make the check disagree with the page. The date reader holds no inner function and no comparison, because it runs in the browser, where none of this file's imports exist and the auto pass would turn a comparison into one.");
  ("The dev page, because it talks to the test server, where the walk's guests and host live. Each look gets a fresh browser, so the guest's key and the host's key are never on the same device, as on the real site.");
  let page_url = app_shared_url_dev_local_named("calendar");
  let host_key_name = text_combine_multiple([
    fn_name("app_calendar"),
    " host_key",
  ]);
  let failures = [];
  function dates_of(list) {
    let words = [];
    for (let u of list) {
      let v = new Date(u).toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      words.push(v);
    }
    let r = words.join("; ");
    return r;
  }
  function host_key_keep(kept) {
    let v2 = JSON.stringify({
      value: kept.key,
    });
    localStorage.setItem(kept.name, v2);
  }
  async function look(page, who) {
    try {
      await page.getByText("Not available:").first().waitFor({
        timeout: 30000,
      });
      let wanted =
        "Not available: " + (await page.evaluate(dates_of, expected_utcs));
      let shown = await page.innerText("body");
      if (!shown.includes(wanted)) {
        let at = shown.indexOf("Not available:");
        failures.push(
          who +
            ": wanted " +
            wanted +
            " but the page says " +
            shown.slice(at, at + 80),
        );
      }
    } catch (e) {
      failures.push(who + ": " + String(e.message).split("\n")[0]);
    }
  }
  async function as_guest(page) {
    await page.goto(page_url + "#key=" + guest_key);
    await look(page, "guest");
  }
  async function as_host(page) {
    await page.addInitScript(host_key_keep, {
      name: host_key_name,
      key: host_key,
    });
    await page.goto(page_url);
    await look(page, "host");
  }
  await each_async([as_guest, as_host], playwright_test_blank);
  let r2 = {
    ok: failures.length === 0,
    failures,
  };
  return r2;
}
