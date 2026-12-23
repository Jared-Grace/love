import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
import { calendar_e2e_walk_page_secret } from "./calendar_e2e_walk_page_secret.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { playwright_test_blank } from "./playwright_test_blank.mjs";
import { playwright_test_blank_device } from "./playwright_test_blank_device.mjs";
import { not_equal } from "./not_equal.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
export async function calendar_e2e_guest_walk_secret(url, walk_secret) {
  "$plain url";
  ("walk_secret is null for a page whose spam check passes in a headless browser anyway (the dev build on the test Worker), or the calendar walk secret for the LIVE page: each page then sends it to the calendar server and gets a spam check that passes at once - see ",
    fn_name("calendar_e2e_walk_page_secret"),
    ".");
  ("Walks the calendar booking page at url (a host's link, #host=<name>) as new guests do, in a fresh browser each time: on WhatsApp on a desktop, on Messenger as an iPhone and on WhatsApp as an Android phone. Each presses its app's Confirm button, gets a code, checks the screen asks to confirm first and shows no times, then reloads, presses Confirm again and finds the same code waiting; then checks that Host sign in clears the booking screen. Answers {ok, failures, flows}.");
  ("REWRITTEN FOR THE SCREENS AS THEY ARE (2026-11-28): the guest no longer types a name, number or profile link - the host reads those off the code's message - and the private link moved off the code screen into the host's reply. The walk had kept looking for the old form, so every release stopped at it (human, 2026-11-28: \"live\").");
  ('Meant for before a release (human: "this site will need E2E testing to confirm everything still works when releasing new versions"). It needs a page whose spam check passes in a headless browser - the dev build and the test Worker do; a real Turnstile key will not.');
  ("★ IT STOPS AT THE CODE. Since 2026-11-20 a guest proves who they are before any time shows, and only the host can confirm a code - so the times, Book and the limit per guest are not walked here; the server's own handling of them is what a proven guest reaches.");
  ("Each walk deletes the guest it made, through the key the page keeps in the browser, so the host's page is left with no E2E Test waiting for a code. A walk stopped before that leaves one, named E2E Test so the host can tell, listed for 7 days.");
  let failures = [];
  let flows = [];
  let api_base = url.includes("christarose.org/")
    ? new URL(url).origin + "/calendar/api/"
    : "https://calendar.christarose.workers.dev/calendar/api/";
  async function step_run(flow, name, run) {
    flow.reached = name;
    await run();
  }
  async function page_text_or_empty(page) {
    function lambda11() {
      let r2 = "";
      return r2;
    }
    let shown = await page.innerText("body").catch(lambda11);
    return shown;
  }
  function stopped_push(flow, err, shown) {
    failures.push(
      flow.via +
        ": stopped at " +
        flow.reached +
        " - " +
        err.message.split("\n")[0] +
        " | page: " +
        shown.slice(0, 300) +
        " ... " +
        shown.slice(-300),
    );
  }
  async function confirm_press(page, via) {
    "Presses the first screen's button for via, which opens that app's code - the form before a code is sent, the code screen after.";
    let words = equal(via, "messenger")
      ? "Confirm your Facebook profile to meet on Messenger"
      : "Confirm your WhatsApp phone number";
    await page
      .getByRole("button", {
        name: words,
      })
      .click({
        timeout: 30000,
      });
  }
  async function code_press_until(page, wanted, wait_ms) {
    "The spam check takes a few seconds to pass after the page opens, and Get your code pressed before it only says to wait - so it is pressed again while that is all it says, and any other answer throws, leaving the page as it is for the caller to read.";
    for (let tries = 0; less_than(tries, 20); tries++) {
      await page
        .getByRole("button", {
          name: "Get your ",
        })
        .click({
          timeout: 10000,
        });
      try {
        await page.getByText(wanted).waitFor({
          timeout: wait_ms,
        });
        return;
      } catch (err) {
        let shown_now = await page.innerText("body");
        let b = shown_now.includes("Wait for the check above to finish.");
        if (not(b)) {
          throw err;
        }
      }
    }
    throw new Error("the spam check never passed");
  }
  async function guest_delete(key) {
    "Answers null when the guest was deleted, otherwise why not: the status and what the server said, or the network error.";
    try {
      let answer = await fetch(api_base + "delete_me", {
        method: "POST",
        headers: {
          authorization: "Bearer " + key,
          "content-type": "application/json",
        },
        body: "{}",
      });
      let body_text = await answer.text();
      let read = JSON.parse(body_text);
      let deleted = equal(read.ok, true);
      let r3 = deleted ? null : answer.status + " " + body_text.slice(0, 200);
      return r3;
    } catch (err) {
      let r5 = String(err).slice(0, 200);
      return r5;
    }
  }
  async function prove_walk(via, device_name) {
    "device_name is a phone from Playwright's device list, walked in the engine that phone runs, or \"desktop\" for a plain desktop Chromium. Guests mostly open the link from a chat on a phone, so phones are walked too (human: \"goal with testing is no issue for other people\").";
    let flow = {
      via: via + " on " + device_name,
      reached: "start",
      code: null,
    };
    flows.push(flow);
    let confirmed = equal(via, "messenger")
      ? "Facebook profile"
      : "WhatsApp phone number";
    let key = null;
    async function on_page(page) {
      try {
        await calendar_e2e_walk_page_secret(page, walk_secret);
        await page.goto(url);
        async function lambda_open() {
          await confirm_press(page, via);
          ("Waits for the button, not the words above it: those words were reworded twice in a week, and each time the walk stopped here on a page that was right.");
          await page
            .getByRole("button", {
              name: "Get your ",
            })
            .waitFor({
              timeout: 30000,
            });
          let shown = await page.innerText("body");
          if (shown.includes("Pick a day of the week")) {
            failures.push(flow.via + ": times show before any code");
          }
        }
        await step_run(flow, "form", lambda_open);
        async function lambda_code() {
          "15 seconds, because a phone's browser on a slow answer drew the code screen after 5 had passed, and the walk read a page that was right as a failure.";
          await code_press_until(page, "First confirm your", 15000);
        }
        await step_run(flow, "get code", lambda_code);
        async function lambda_screen() {
          let shown = await page.innerText("body");
          let code = shown.match(/PRAY-[A-Z0-9]{4}/);
          flow.code = code ? code[0] : null;
          ("The code screen's words as ",
            fn_name("app_calendar_guest_proof_waiting"),
            " draws them before Copy code is pressed: one step per screen, copy first for both apps.");
          let wanted = [
            "First confirm your " + confirmed,
            "Copy this code:",
            "Copy code",
          ];
          for (let words of wanted) {
            let b2 = shown.includes(words);
            if (not(b2)) {
              failures.push(flow.via + ': code screen missing "' + words + '"');
            }
          }
          if (equal(code, null)) {
            failures.push(flow.via + ": code screen has no PRAY- code");
          }
          for (let words of ["Pick a day of the week", "Booked", "Get your "]) {
            if (shown.includes(words)) {
              failures.push(
                flow.via + ': code screen still shows "' + words + '"',
              );
            }
          }
        }
        await step_run(flow, "code screen", lambda_screen);
        async function lambda_key() {
          "The page keeps the guest's key in the browser, filed as JSON {value} under the app's name and the word guest_key.";
          "The name it is filed under is worked out here and handed in, because the reader runs inside the browser, where none of this file's imports exist.";
          let combined = text_combine_multiple([
            fn_name("app_calendar"),
            " guest_key",
          ]);
          function key_read(name) {
            let kept = localStorage.getItem(name);
            let r4 = kept ? JSON.parse(kept).value : null;
            return r4;
          }
          key = await page.evaluate(key_read, combined);
          if (equal(key, null)) {
            failures.push(flow.via + ": no guest key kept in the browser");
          }
        }
        await step_run(flow, "guest key", lambda_key);
        async function lambda_back() {
          await page.reload();
          await confirm_press(page, via);
          await page.getByText("First confirm your").waitFor({
            timeout: 30000,
          });
          let shown = await page.innerText("body");
          if (flow.code && not(shown.includes(flow.code))) {
            failures.push(flow.via + ": coming back shows a different code");
          }
        }
        await step_run(flow, "back again", lambda_back);
        flow.reached = "done";
      } catch (err) {
        let shown = await page_text_or_empty(page);
        stopped_push(flow, err, shown);
      }
    }
    if (equal(device_name, "desktop")) {
      await playwright_test_blank(on_page);
    } else {
      await playwright_test_blank_device(device_name, on_page);
    }
    if (key) {
      ("A delete that fails is tried once more after 5 seconds: one network blip after a live deploy should not fail the whole walk. If it fails twice, the failure carries what the server said, so the cause can be read instead of guessed.");
      let first_why = await guest_delete(key);
      let second_why = first_why;
      if (not_equal(first_why, null)) {
        await sleep_seconds(5);
        second_why = await guest_delete(key);
      }
      if (not_equal(second_why, null)) {
        failures.push(
          flow.via +
            ": the E2E Test guest could not be deleted, so the host sees it waiting (" +
            first_why +
            " / then " +
            second_why +
            ")",
        );
      }
    }
  }
  await prove_walk("whatsapp", "desktop");
  await prove_walk("messenger", "iPhone 13");
  await prove_walk("whatsapp", "Pixel 7");
  async function host_walk(page) {
    let flow = {
      via: "host sign in",
      reached: "start",
      code: null,
    };
    flows.push(flow);
    try {
      await calendar_e2e_walk_page_secret(page, walk_secret);
      await page.goto(url);
      await page.getByText("Confirm your WhatsApp phone number").waitFor({
        timeout: 30000,
      });
      flow.reached = "press";
      await page
        .getByRole("button", {
          name: "Host sign in",
          exact: true,
        })
        .click();
      await page.waitForTimeout(3000);
      let shown = await page.innerText("body");
      if (shown.includes("Book a meeting with")) {
        failures.push("host sign in: the booking screen still shows");
      }
      flow.reached = "done";
    } catch (err) {
      failures.push(
        "host sign in: stopped at " +
          flow.reached +
          " - " +
          err.message.split("\n")[0],
      );
    }
  }
  await playwright_test_blank(host_walk);
  let r = {
    ok: equal(failures.length, 0),
    failures,
    flows,
  };
  return r;
}
