import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { not_equal } from "./not_equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { not } from "./not.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { app_shared_encouragement_words } from "./app_shared_encouragement_words.mjs";
import { app_shared_encouragement_step_words } from "./app_shared_encouragement_step_words.mjs";
import { app_learn_js_lesson_video_probe } from "./app_learn_js_lesson_video_probe.mjs";
import { file_overwrite } from "./file_overwrite.mjs";
export async function app_learn_js_lesson_video_plan_answers(
  url_prefix,
  plan_path,
) {
  "Fills in the answers a lesson video's plan leaves open, then reports every screen the finished plan walks through. A step whose press is a question mark is a quiz answer still to be found: every choice on that screen is tried, each in a fresh browser that first replays the presses before it, and the one the app praises is written into the plan in place of the question mark.";
  "THE PRESSES BEFORE A QUESTION ARE REPLAYED EXACTLY, because the app draws its numbers from a fixed seed and a right answer draws new ones - so a question is only the question the video will show when everything pressed before it is what the video will press. Answers are found first to last for the same reason: a later question depends on the earlier answers.";
  "A CHOICE IS A BUTTON WHOSE TEXT STARTS WITH A LETTER OR A DIGIT. Every button that moves around the app starts with an emoji, so what is left is what the question offers.";
  "RIGHT MEANS PRAISE APPEARED THAT WAS NOT THERE BEFORE: more of the app's praise words on the screen after the press than before it. A wrong press shows a hint and no praise.";
  let steps = await file_read_json(plan_path);
  let words2 = app_shared_encouragement_step_words();
  let praise = app_shared_encouragement_words().concat(words2);
  function praise_count(text) {
    let n = 0;
    for (let w of praise) {
      n += subtract(String(text || "").split(w).length, 1);
    }
    return n;
  }
  function words(t) {
    let r = String(t).replace(/\s+/g, " ").trim();
    return r;
  }
  function last_screen(screens) {
    function lambda(s) {
      let r2 = s.url || s.missing;
      return r2;
    }
    let real = screens.filter(lambda);
    let r3 = real[subtract(real.length, 1)];
    return r3;
  }
  let answers = [];
  for (let i = 0; less_than(i, steps.length); i++) {
    if (not_equal(steps[i].press, "?")) {
      continue;
    }
    function lambda2(s) {
      let r4 = s.press;
      return r4;
    }
    function lambda3(p) {
      return p;
    }
    let before = steps.slice(0, i).map(lambda2).filter(lambda3);
    let clicks = before.join("|");
    let screens = await app_learn_js_lesson_video_probe(url_prefix, clicks);
    let here = last_screen(screens);
    if (here.missing) {
      answers.push({
        step: i,
        missing: here.missing,
      });
      break;
    }
    function lambda4(b) {
      let r5 = /^[A-Za-z0-9]/.test(b);
      return r5;
    }
    let choices = here.buttons.map(words).filter(lambda4);
    let right = [];
    for (let c of choices) {
      let clicks2 = before.concat([c]).join("|");
      let tried = await app_learn_js_lesson_video_probe(url_prefix, clicks2);
      let after = last_screen(tried);
      if (after.missing) {
        continue;
      }
      let a = praise_count(after.text);
      let b2 = praise_count(here.text);
      if (greater_than(a, b2)) {
        right.push(c);
      }
    }
    answers.push({
      step: i,
      choices,
      right,
    });
    if (not_equal(right.length, 1)) {
      break;
    }
    steps[i].press = right[0];
  }
  await file_overwrite(plan_path, JSON.stringify(steps, null, 2) + "\n");
  function lambda5(s) {
    let r6 = s.press;
    return r6;
  }
  function lambda6(p) {
    let r7 = p && not_equal(p, "?");
    return r7;
  }
  let presses = steps.map(lambda5).filter(lambda6);
  let clicks3 = presses.join("|");
  let walked = await app_learn_js_lesson_video_probe(url_prefix, clicks3);
  let screens = [];
  for (let s of walked) {
    if (s.missing) {
      screens.push({
        missing: s.missing,
      });
      continue;
    }
    if (not(s.url)) {
      screens.push(s);
      continue;
    }
    screens.push({
      pressed: s.pressed || null,
      text: words(s.text),
      buttons: s.buttons.map(words),
    });
  }
  let r8 = {
    answers,
    screens,
  };
  return r8;
}
