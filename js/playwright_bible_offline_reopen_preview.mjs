import { object_property_names } from "./object_property_names.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_code_service_worker_register } from "./html_code_service_worker_register.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function playwright_bible_offline_reopen_preview() {
  "The same walks as the offline reopen report, with this folder's own worker script put into the live pages as they arrive, so a change to that script is tried before it is sent. Nothing is sent anywhere.";
  arguments_assert(arguments, 0);
  let site = "https://christarose.org";
  let app = site + "/bible";
  let home = site + "/";
  let walks = {
    one_visit: [app],
    two_visits: [app, app],
    two_visits_then_home: [app, app, home],
    home_then_one_visit: [home, app],
  };
  let told = {};
  for (let name of object_property_names(walks)) {
    async function on_page(page) {
      let swapped = [];
      async function swap(route) {
        let response = await route.fetch();
        let body = await response.text();
        let left = route.request().url();
        let registers = equal(left, app);
        let start = body.indexOf("<script>if ('serviceWorker' in navigator)");
        let end = body.indexOf("</script>", start) + "</script>".length;
        let found = not_equal(start, -1);
        swapped.push(found);
        let fresh = html_code_service_worker_register(registers);
        let changed = found
          ? body.slice(0, start) + fresh + body.slice(end)
          : body;
        await route.fulfill({
          response,
          body: changed,
        });
      }
      await page.route(app, swap);
      await page.route(home, swap);
      for (let address of walks[name]) {
        await page.goto(address);
        await page.waitForTimeout(10000);
      }
      await page.unroute(app);
      await page.unroute(home);
      await page.context().setOffline(true);
      let failed = [];
      function failed_each(request) {
        let v = request.url().slice(0, 160);
        failed.push(v);
      }
      page.on("requestfailed", failed_each);
      let opened = "yes";
      try {
        await page.goto(app);
      } catch (e) {
        opened = e.message.slice(0, 200);
      }
      await page.waitForTimeout(8000);
      let shown = await page.innerText("body");
      told[name] = {
        swapped,
        opened,
        failed,
        shown: shown.slice(0, 300),
      };
    }
    await playwright_test_blank(on_page);
  }
  return told;
}
