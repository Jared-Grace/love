import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { app_shared_url_dev_local_named } from "./app_shared_url_dev_local_named.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
export async function calendar_e2e_busy_walk() {
  arguments_assert(arguments, 0);
  ('Clicks a busy time over three days through the host\'s busy screens on the dev page, in a headless browser against the test server (human, 2026-12-09: "calendar app should allow choosing of an end date for busy time, and end date is initially the same as the start date"). Checks the end day starts on the start day, that the saved busy time lists as one with one Remove, that it is still one after the page is opened again from the server, and that one Remove takes every day of it away. Answers {ok, steps, failed}.');
  await calendar_e2e_test_hosts_remove();
  let host = await calendar_e2e_test_host_add();
  let page_url = app_shared_url_dev_local_named("calendar");
  let host_key_name = text_combine_multiple([
    fn_name("app_calendar"),
    " host_key",
  ]);
  function day_ahead(days) {
    let r = new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
    return r;
  }
  let start_day = day_ahead(2);
  let end_day = day_ahead(4);
  let steps = [];
  let failed = null;
  function host_key_keep(kept) {
    let v = JSON.stringify({
      value: kept.key,
    });
    localStorage.setItem(kept.name, v);
  }
  async function busy_open(page) {
    await page.goto(page_url);
    await page
      .getByText("Busy times", {
        exact: true,
      })
      .first()
      .click();
    await page.getByText("Times you are busy").first().waitFor({
      timeout: 30000,
    });
    steps.push("busy_open");
  }
  async function next(page, input_type, value) {
    await page
      .locator("input[type=" + input_type + "]")
      .first()
      .fill(value);
    await page
      .getByText("Next", {
        exact: true,
      })
      .first()
      .click();
  }
  function check(step, passed, said) {
    if (!passed) {
      throw new Error(step + ": " + said);
    }
    steps.push(step);
  }
  async function walk(page) {
    await page.addInitScript(host_key_keep, {
      name: host_key_name,
      key: host.host_key,
    });
    await busy_open(page);
    await page
      .getByText("Add a busy time", {
        exact: true,
      })
      .click();
    await next(page, "date", start_day);
    await next(page, "time", "14:00");
    await page.getByText("What day does it end?").first().waitFor({
      timeout: 10000,
    });
    let end_first = await page.locator("input[type=date]").first().inputValue();
    check("end_day_starts_on_start_day", end_first === start_day, end_first);
    await next(page, "date", end_day);
    await page.getByText("What time does it end on").first().waitFor({
      timeout: 10000,
    });
    await next(page, "time", "11:00");
    await page
      .getByText("Save busy time", {
        exact: true,
      })
      .click();
    await page
      .getByText("Add a busy time", {
        exact: true,
      })
      .waitFor({
        timeout: 30000,
      });
    async function listed_once(step) {
      let removes = await page
        .getByText("Remove", {
          exact: true,
        })
        .count();
      let body = await page.innerText("body");
      check(
        step,
        removes === 1 && body.split(" · ").length === 3,
        removes + " | " + body.slice(0, 300),
      );
    }
    await listed_once("saved_lists_once");
    await busy_open(page);
    await listed_once("reopened_lists_once");
    await page
      .getByText("Remove", {
        exact: true,
      })
      .click();
    await page.getByText("No busy times yet.").waitFor({
      timeout: 30000,
    });
    await busy_open(page);
    let none = await page.getByText("No busy times yet.").count();
    check("removed_every_day", none === 1, none);
  }
  async function walk_caught(page) {
    try {
      await walk(page);
    } catch (e) {
      failed = String(e.message).split("\n")[0];
    }
  }
  await playwright_test_blank(walk_caught);
  await calendar_e2e_test_hosts_remove();
  let r = {
    ok: failed === null,
    steps,
    failed,
  };
  return r;
}
