import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_page_host_key_keep } from "./calendar_e2e_page_host_key_keep.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function calendar_e2e_reminders_walk_page(host) {
  arguments_assert(arguments, 1);
  ("The page half of ",
    fn_name("calendar_e2e_reminders_walk"),
    ": opens the dev page's home as the walk host in a headless browser and reads the Remind today list. Answers {errors, headings, hrefs}: headings is how many times Remind today shows, hrefs the address of every Send reminder on WhatsApp link.");
  let seen = {
    errors: [],
    hrefs: [],
  };
  async function walk(page) {
    function lambda(e) {
      let v = String(e.message).split("\n").at(0);
      let r = seen.errors.push(v);
      return r;
    }
    page.on("pageerror", lambda);
    await calendar_e2e_page_host_key_keep(page, host.host_key);
    let url = app_shared_url_dev_local_named("calendar");
    await page.goto(url);
    let link = page.getByText("Send reminder on WhatsApp");
    await link.first().waitFor({
      timeout: 30000,
    });
    seen.headings = await page.getByText("Remind today").count();
    for (let one of await link.all()) {
      let v2 = await one.getAttribute("href");
      seen.hrefs.push(v2);
    }
  }
  try {
    await playwright_test_blank(walk);
  } catch (e) {
    let v3 = String(e.message).split("\n").at(0);
    seen.errors.push(v3);
  }
  return seen;
}
