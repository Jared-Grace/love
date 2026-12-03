import { object_property_names } from "./object_property_names.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function playwright_bible_offline_reopen_report() {
  "Opens the bible app on christarose.org in a fresh browser, cuts the network and opens it again, and says what it showed and which requests failed. Walked four ways: after one visit, after two, after two and then the home page, and after one visit that followed the home page.";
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
      let failed = [];
      for (let address of walks[name]) {
        await page.goto(address);
        await page.waitForTimeout(8000);
      }
      await page.context().setOffline(true);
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
        opened,
        failed,
        shown: shown.slice(0, 300),
      };
    }
    await playwright_test_blank(on_page);
  }
  return told;
}
