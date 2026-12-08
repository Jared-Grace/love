import { facebook_page_launch } from "./facebook_page_launch.mjs";
import { retry_generic } from "./retry_generic.mjs";
import { identity } from "./identity.mjs";
import { sleep } from "./sleep.mjs";
export async function facebook_page_open(url) {
  "$plain url";
  "Opens a facebook address with no window in the signed-in page profile and answers the browser and the page. The caller closes the browser.";
  "It waits up to two minutes for a page: on 2026-10-19 facebook's own page took longer than thirty seconds, twice running.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let browser = await facebook_page_launch();
  let pages = await browser.pages();
  let page = pages[0];
  page.setDefaultTimeout(120000);
  let agent = await browser.userAgent();
  let v = agent.replace("HeadlessChrome", "Chrome");
  await page.setUserAgent(v);
  ("★ A PAGE THAT FAILS TO LOAD CLOSES THE BROWSER HERE, because the caller is never handed it and so cannot. On 2026-10-26 the internet dropped during a reel check; the browser stayed open, the run never exited, and its hold on the one profile would have refused every later run.");
  ("★ OPENING IS TRIED THREE TIMES, TWO MINUTES APART. On 2026-12-08 the internet dropped at 10:01 for one passage message, and the next two, at 10:13 and 10:30, sent fine. Only the opening is repeated: nothing has been typed or clicked yet, so a second try cannot send or post anything twice.");
  async function lambda() {
    await page.goto(url);
  }
  try {
    await retry_generic(lambda, 120000, identity, 3);
  } catch (e) {
    await browser.close();
    throw e;
  }
  await sleep(6000);
  let r = {
    browser,
    page,
  };
  return r;
}
