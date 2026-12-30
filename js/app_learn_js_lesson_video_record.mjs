import { each_async } from "./each_async.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { folder_exists_ensure } from "./folder_exists_ensure.mjs";
import { text_to_speech } from "./text_to_speech.mjs";
import { audio_file_duration } from "./audio_file_duration.mjs";
import { playwright_chromium } from "./playwright_chromium.mjs";
import { app_learn_js_screens_seed_script } from "./app_learn_js_screens_seed_script.mjs";
import { ffmpeg_words_run } from "./ffmpeg_words_run.mjs";
export async function app_learn_js_lesson_video_record(
  url_prefix,
  plan_path,
  folder,
) {
  "Records a narrated video of the code app being used, upright at 1080 by 1920 for a YouTube Short. The plan is a JSON list of steps, each { say, press }: the words are spoken first, then a large cursor glides to the button whose text is press, pulses, and presses it. Writes speech/, the browser's raw recording, and video.mp4 into folder, and hands back the path of the video and how long it is.";
  "THE SEED IS THE ONE THE SCREEN CRAWL USES, so the numbers a lesson draws come out the same every time the same buttons are pressed in the same order - which is what lets the words of a plan be written ahead, from a probe of the same path, and still match what the video shows.";
  "THE CURSOR IS DRAWN INTO THE PAGE, because a headless browser has no pointer of its own to film. It hangs off the document element rather than the body, so a screen that clears the body to draw itself does not take the cursor with it.";
  "THE SPEECH IS PLACED BY THE CLOCK, not joined end to end: the moment each line starts is read off the clock while the browser is filmed, so the words land on the screen they belong to however long a screen takes to draw.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let steps = await file_read_json(plan_path);
  let speech_folder = folder + "/speech";
  let raw_folder = folder + "/raw";
  await each_async([speech_folder, raw_folder], folder_exists_ensure);
  function lambda(s) {
    let r2 = s.say || "";
    return r2;
  }
  let lines = steps.map(lambda);
  await text_to_speech({
    text: lines.join("\n"),
    path_output: speech_folder,
    speed: 1,
    voice: "am_adam",
  });
  let durations = [];
  for (let i = 0; i < lines.length; i++) {
    let seconds = 0;
    if (lines[i] !== "") {
      seconds = await audio_file_duration(speech_folder + "/" + i + ".mp3");
    }
    durations.push(seconds);
  }
  let cursor_script = [
    "(() => {",
    "  let c = document.getElementById('video_cursor');",
    "  if (c) return;",
    "  c = document.createElement('div');",
    "  c.id = 'video_cursor';",
    "  c.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none;transition:transform 0.7s cubic-bezier(.45,.05,.25,1);transform:translate(180px,560px)';",
    "  c.innerHTML = '<div id=video_ripple style=\"position:absolute;left:-36px;top:-36px;width:72px;height:72px;border-radius:50%;background:rgba(255,200,0,0.55);border:4px solid rgba(255,140,0,0.95);transform:scale(0);opacity:0\"></div>' +",
    '    \'<svg id=video_arrow width="52" height="62" viewBox="0 0 26 31" style="position:absolute;left:-3px;top:-2px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.6));transition:transform 0.12s"><path d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12 17 L20 17 Z" fill="white" stroke="black" stroke-width="2" stroke-linejoin="round"/></svg>\';',
    "  document.documentElement.appendChild(c);",
    "})()",
  ].join("\n");
  let target_script = [
    "((press) => {",
    "  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };",
    "  const words = b => b.innerText.replace(/\\s+/g, ' ').trim();",
    "  const bare = b => words(b).replace(/^[^A-Za-z0-9]+/, '');",
    "  const all = [...document.querySelectorAll('button')].filter(seen);",
    "  const b = all.find(b => words(b) === press) || all.find(b => bare(b) === press) || all.find(b => words(b).includes(press));",
    "  if (!b) return null;",
    "  document.querySelectorAll('[data-video-target]').forEach(e => e.removeAttribute('data-video-target'));",
    "  b.setAttribute('data-video-target', '1');",
    "  b.scrollIntoView({block: 'center', behavior: 'smooth'});",
    "  return true;",
    "})",
  ].join("\n");
  let move_script = [
    "(() => {",
    "  const b = document.querySelector('[data-video-target]');",
    "  const r = b.getBoundingClientRect();",
    "  const x = r.left + Math.min(r.width / 2, 60);",
    "  const y = r.top + r.height / 2;",
    "  document.getElementById('video_cursor').style.transform = 'translate(' + x + 'px,' + y + 'px)';",
    "})()",
  ].join("\n");
  let pulse_script = [
    "(() => {",
    "  const p = document.getElementById('video_ripple');",
    "  const a = document.getElementById('video_arrow');",
    "  p.animate([{transform: 'scale(0.2)', opacity: 1}, {transform: 'scale(1.3)', opacity: 0}], {duration: 600, easing: 'ease-out'});",
    "  a.style.transform = 'scale(0.85)';",
    "  setTimeout(() => { a.style.transform = ''; }, 180);",
    "})()",
  ].join("\n");
  let click_script = "document.querySelector('[data-video-target]').click()";
  let chromium = await playwright_chromium();
  let browser = await chromium.launch({
    headless: true,
    args: ["--disable-dev-shm-usage"],
  });
  let starts = [];
  let ready = 0;
  let ended = 0;
  let raw_path = null;
  let missing = null;
  try {
    let context = await browser.newContext({
      viewport: {
        width: 360,
        height: 640,
      },
      deviceScaleFactor: 3,
      recordVideo: {
        dir: raw_folder,
        size: {
          width: 1080,
          height: 1920,
        },
      },
    });
    let page = await context.newPage();
    let t0 = Date.now();
    let script = app_learn_js_screens_seed_script();
    await page.addInitScript(script);
    await page.goto(url_prefix);
    await page.waitForTimeout(1500);
    await page.evaluate(cursor_script);
    await page.waitForTimeout(300);
    ready = (Date.now() - t0) / 1000;
    for (let i = 0; i < steps.length; i++) {
      let step = steps[i];
      starts.push((Date.now() - t0) / 1000);
      await page.waitForTimeout(Math.round(durations[i] * 1000) + 300);
      if (!step.press) {
        continue;
      }
      await page.evaluate(cursor_script);
      let found = await page.evaluate(
        target_script + "(" + JSON.stringify(step.press) + ")",
      );
      if (!found) {
        missing = step.press;
        break;
      }
      await page.waitForTimeout(600);
      await page.evaluate(move_script);
      await page.waitForTimeout(800);
      await page.evaluate(pulse_script);
      await page.waitForTimeout(200);
      await page.evaluate(click_script);
      await page.waitForTimeout(1200);
    }
    await page.waitForTimeout(1500);
    ended = (Date.now() - t0) / 1000;
    let video = page.video();
    await context.close();
    raw_path = await video.path();
  } finally {
    await browser.close();
  }
  let output = folder + "/video.mp4";
  let v2 = ready.toFixed(3);
  let inputs = ["-ss", v2, "-i", raw_path];
  let filters = [];
  let labels = [];
  let n = 0;
  for (let i = 0; i < starts.length; i++) {
    if (durations[i] === 0) {
      continue;
    }
    n = n + 1;
    inputs.push("-i", speech_folder + "/" + i + ".mp3");
    let v = Math.round((starts[i] - ready) * 1000);
    let ms = Math.max(0, v);
    filters.push("[" + n + ":a]adelay=" + ms + "|" + ms + "[a" + n + "]");
    labels.push("[a" + n + "]");
  }
  filters.push(
    labels.join("") +
      "amix=inputs=" +
      labels.length +
      ":normalize=0,apad[aout]",
  );
  let length = (ended - ready).toFixed(3);
  let v3 = filters.join(";");
  let words = ["-y", "-loglevel", "error"].concat(inputs, [
    "-filter_complex",
    v3,
    "-map",
    "0:v",
    "-map",
    "[aout]",
    "-t",
    length,
    "-vf",
    "scale=1080:1920,fps=30",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    "18",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-movflags",
    "+faststart",
    output,
  ]);
  await ffmpeg_words_run(words);
  let r = {
    output,
    seconds: Number(length),
    missing,
    starts,
    durations,
  };
  return r;
}
