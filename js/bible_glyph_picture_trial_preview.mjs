import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { bible_glyph_picture_trial } from "./bible_glyph_picture_trial.mjs";
import { bible_glyph_characters_lookup } from "./bible_glyph_characters_lookup.mjs";
import { html_body_div } from "./html_body_div.mjs";
import { html_style_set } from "./html_style_set.mjs";
import { html_p_text } from "./html_p_text.mjs";
import { html_img } from "./html_img.mjs";
import { text_url_encode } from "./text_url_encode.mjs";
import { html_element } from "./html_element.mjs";
import { bible_glyph_verse_draw_html } from "./bible_glyph_verse_draw_html.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { bible_glyph_name_draw_html } from "./bible_glyph_name_draw_html.mjs";
import { html_div } from "./html_div.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { bible_glyph_chapter_fetched } from "./bible_glyph_chapter_fetched.mjs";
import { html_clear } from "./html_clear.mjs";
export async function bible_glyph_picture_trial_preview() {
  "Shows Psalm 18 as the emoji Bible draws it today and again with the trial drawn pictures, verse under verse, on the sandbox app at hash picture_trial, so a person can judge on a phone whether rows of drawn pictures read like text.";
  "BOTH LINES GO THROUGH ONE LOOP, word by word, and the only difference between them is that the second swaps a group the trial has a picture for. So spacing and size can never be what makes one line look better than the other.";
  "A SWAPPED GROUP LOSES ITS MARKS, because a trial picture stands for the whole word and no mark has been drawn to ride beside it yet. The today line keeps every mark, exactly as readers see it.";
  "Yellow behind a word on the today line marks a group the trial replaces; green on the trial line marks the picture that replaced it.";
  let trial = bible_glyph_picture_trial();
  let marks = [
    "doing",
    "thing",
    "describing",
    "manner",
    "doer",
    "person",
    "place",
    "proper_name",
    "crowd",
  ];
  let lookup = bible_glyph_characters_lookup([]);
  let root = html_body_div();
  html_style_set(root, "fontSize", "20px");
  html_style_set(root, "lineHeight", "1.7");
  html_p_text(
    root,
    "Psalm 18. Each verse: first the emoji Bible today (yellow = two pictures the trial replaces), then the trial (green = one drawn picture).",
  );
  function picture(parent, svg, size) {
    let image = html_img(parent, "data:image/svg+xml," + text_url_encode(svg));
    html_style_set(image, "height", size);
    html_style_set(image, "width", size);
    html_style_set(image, "verticalAlign", "-0.15em");
    return image;
  }
  function trial_key(group) {
    function lambda(n) {
      let b = marks.includes(n);
      let n2 = not(b);
      return n2;
    }
    let core = group.filter(lambda);
    let r = core.join("+");
    return r;
  }
  function word_has_trial(word) {
    if (equal(typeof word, "string")) {
      return false;
    }
    function lambda2(p) {
      let r2 =
        not_equal(typeof p, "string") &&
        not_equal(trial[trial_key(p)], undefined);
      return r2;
    }
    let r3 = word.some(lambda2);
    return r3;
  }
  function highlight(span, colour) {
    html_style_set(span, "background", colour);
    html_style_set(span, "borderRadius", "4px");
  }
  function line_draw(parent, words, swapped) {
    for (let word of words) {
      let span = html_element(parent, "span");
      let has = word_has_trial(word);
      if (not(has)) {
        bible_glyph_verse_draw_html(span, [word], lookup);
      } else if (not(swapped)) {
        highlight(span, "#fff2c2");
        bible_glyph_verse_draw_html(span, [word], lookup);
      } else {
        for (let p of word) {
          if (equal(typeof p, "string")) {
            html_span_text(span, p);
            continue;
          }
          let found = trial[trial_key(p)];
          if (not_equal(found, undefined)) {
            let inner = html_element(span, "span");
            highlight(inner, "#d6f5e0");
            picture(inner, found[1], "1em");
            continue;
          }
          for (let name of p) {
            bible_glyph_name_draw_html(span, name, lookup);
          }
        }
      }
      html_span_text(parent, " ");
    }
  }
  let legend = html_div(root);
  for (let key in trial) {
    let cell = html_element(legend, "span");
    html_style_set(cell, "display", "inline-block");
    html_style_set(cell, "width", "90px");
    html_style_set(cell, "textAlign", "center");
    html_style_set(cell, "fontSize", "13px");
    picture(cell, trial[key][1], "48px");
    html_div_text(cell, trial[key][0]);
  }
  let holder = html_div(root);
  html_div_text(holder, "loading Psalm 18");
  let chapter = await bible_glyph_chapter_fetched("PSA018");
  html_clear(holder);
  for (let verse of chapter.verses) {
    let block = html_div(holder);
    html_style_set(block, "marginTop", "14px");
    html_div_text(block, "verse " + verse.verse_number);
    let today = html_div(block);
    line_draw(today, verse.words, false);
    let drawn = html_div(block);
    html_style_set(drawn, "borderTop", "1px dashed #ccc");
    line_draw(drawn, verse.words, true);
  }
}
