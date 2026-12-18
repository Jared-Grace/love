import { g_arc_chapter_audience_text } from "./g_arc_chapter_audience_text.mjs";
import { g_arc_passages_audience_text } from "./g_arc_passages_audience_text.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { g_arc_prompt_written } from "./g_arc_prompt_written.mjs";
import { g_arc_answer_example } from "./g_arc_answer_example.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
import { json_format_to } from "./json_format_to.mjs";
import { list_includes } from "./list_includes.mjs";
import { text_lower_to } from "./text_lower_to.mjs";
import { text_ends_with_space } from "./text_ends_with_space.mjs";
import { text_starts_with_space } from "./text_starts_with_space.mjs";
import { g_arc_prompt } from "./g_arc_prompt.mjs";
import { g_profiles } from "./g_profiles.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { text_includes } from "./text_includes.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { each } from "./each.mjs";
import { list_add } from "./list_add.mjs";
import { assert_json } from "./assert_json.mjs";
export function g_arc_prompt_style_assert() {
  "QA gate: prove the arc prompt keeps the three conventions a prompt written by many hands loses first - it says person rather than npc, no line trails whitespace, and an indented line is indented by exactly two spaces.";
  "A prompt is prose assembled from several files, so nothing about it fails when it drifts. It just reads slightly worse to the model on every call, in a way nobody notices while writing one more line into the middle of it.";
  "NPC is the one worth a gate rather than a docstring. It is the word the surrounding code correctly uses for the thing being generated, so it is always at the writer's fingertips - and it is the wrong word to hand a model that is being asked to write a human being. The prompt already says person everywhere else.";
  "Trailing whitespace and a one-space indent are invisible in a JS string literal and only appear in the assembled prompt, which is the one place nobody reads. That is exactly what a gate is for.";
  "It builds the prompt from a stand-in profile because it is checking the SHAPE of the lines rather than any particular person's. The leader form is checked too, since it is a different set of lines and can drift on its own.";
  "The JSON blocks are INJECTED rather than authored, and they are skipped. Serialized data is printed at the one-space indent this repo prints JSON at everywhere, so holding it to a prose convention would be asking the formatter to be prose. What is checked is the lines somebody wrote by hand.";
  "There are TWO such blocks and there was one, which is why they are gathered from a list rather than named singly. The profile went over from the start; the answer example arrived later and tripped this gate on its first run, correctly - it is the same kind of thing and wanted the same exemption, not a loosened rule.";
  "WHAT IS ALREADY WRITTEN IS RENDERED FROM A STAND-IN RATHER THAN LEFT EMPTY, because empty leaves that whole section out of the prompt and its lines are prose somebody wrote by hand like every other line here. One stand-in person with no turns is enough: the summary and the counts are content and are indented, and what is being checked is the heading and the paragraphs around them.";
  let deck = g_profiles();
  let profile = deck[0];
  let stand_in = {
    summary: "a stand-in, so the lines around it have something to sit under",
    conversations: [],
  };
  let written_text = g_arc_prompt_written(
    [
      {
        arc: stand_in,
      },
    ],
    [],
  );
  ("The leaders section is rendered in, so its words are held to the same style as every other line.");
  let leaders_text = g_arc_chapter_audience_text("leaders");
  ("One passage for men and one for women, so whoever the stand-in is, both halves of the passages section are rendered and held to the style too.");
  let passages_text = g_arc_passages_audience_text(
    [
      {
        reference: "Titus 2:3",
        audience: "women",
      },
      {
        reference: "Titus 2:2",
        audience: "leaders",
      },
    ],
    profile,
  );
  let audience_text = list_join_newline([leaders_text, "", passages_text]);
  let s = json_format_to(profile);
  let example = g_arc_answer_example();
  let blocks = [s, example];
  let injected = [];
  function block_add(block) {
    let lines = text_split_newline(block);
    list_add_multiple(injected, lines);
  }
  each(blocks, block_add);
  let faults = [];
  function check_prompt(leader) {
    let prompt = g_arc_prompt({
      chapter_code: "JHN04",
      verses_text: "verses",
      turn_target: 36,
      profile,
      leader,
      written_text,
      audience_text,
    });
    let lines = text_split_newline(prompt);
    function check_line(line) {
      if (list_includes(injected, line)) {
        return;
      }
      let lower = text_lower_to(line);
      if (text_includes(lower, "npc")) {
        list_add(faults, {
          leader,
          line,
          hint: "say person rather than npc - the prompt asks for a human being, not a game object",
        });
      }
      if (text_ends_with_space(line)) {
        list_add(faults, {
          leader,
          line,
          hint: "a line must not end in whitespace",
        });
      }
      let one = text_starts_with_space(line);
      let two = text_starts_with(line, "  ");
      if (one && not(two)) {
        list_add(faults, {
          leader,
          line,
          hint: "an indented line is indented by exactly two spaces",
        });
      }
    }
    each(lines, check_line);
  }
  check_prompt(false);
  check_prompt(true);
  let b = equal(faults.length, 0);
  assert_json(b, {
    faults,
    hint: "the arc prompt says person rather than npc, trails no whitespace, and indents by two spaces",
  });
}
