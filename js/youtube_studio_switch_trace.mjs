import puppeteer from "puppeteer";
import { youtube_studio_chrome_path } from "./youtube_studio_chrome_path.mjs";
import { youtube_studio_user_data_path } from "./youtube_studio_user_data_path.mjs";
import { sleep } from "./sleep.mjs";
export async function youtube_studio_switch_trace(handle, channel_id) {
  "$plain handle";
  "$plain channel_id";
  "Opens the uploader's browser profile with no window, clicks the channel switcher entry whose text holds handle, and answers every address the browser passes through afterwards, then where studio opens bare and what studio's upload page for channel_id says - so a switch that does not take can be seen step by step.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let browser = await puppeteer.launch({
    headless: true,
    executablePath: youtube_studio_chrome_path(),
    ignoreDefaultArgs: ["--enable-automation"],
    userDataDir: youtube_studio_user_data_path(),
    defaultViewport: {
      width: 1400,
      height: 1000,
    },
  });
  try {
    let pages = await browser.pages();
    let page = pages[0];
    let agent = await browser.userAgent();
    let v = agent.replace("HeadlessChrome", "Chrome");
    await page.setUserAgent(v);
    let passed = [];
    function lambda(f) {
      if (f === page.mainFrame()) {
        let v2 = f.url();
        passed.push(v2);
      }
    }
    page.on("framenavigated", lambda);
    await page.goto("https://www.youtube.com/channel_switcher");
    await sleep(5000);
    let texts = await page.evaluate(
      "Array.from(document.querySelectorAll('ytd-account-item-renderer')).map(e => e.innerText || '')",
    );
    function lambda2(t) {
      let r = t.includes(handle);
      return r;
    }
    let index = texts.findIndex(lambda2);
    let items = await page.$$("ytd-account-item-renderer");
    await items[index].scrollIntoView();
    await items[index].click();
    await sleep(8000);
    let after_click = page.url();
    await page.goto("https://studio.youtube.com/");
    await sleep(6000);
    let studio_bare = page.url();
    await page.goto(
      "https://studio.youtube.com/channel/" +
        channel_id +
        "/videos/upload?d=ud",
    );
    await sleep(6000);
    let upload_text = await page.evaluate(
      "(document.body.innerText || '').replace(/\\s+/g, ' ').slice(0, 300)",
    );
    let r2 = {
      index,
      after_click,
      studio_bare,
      upload_url: page.url(),
      upload_text,
      passed,
    };
    return r2;
  } finally {
    await browser.close();
  }
}
