import { g_passages_combine } from "./g_passages_combine.mjs";
import { g_arc_prompt_audience_text } from "./g_arc_prompt_audience_text.mjs";
import { not } from "./not.mjs";
import { fn_name } from "./fn_name.mjs";
import { g_arc_chapter_passages_role } from "./g_arc_chapter_passages_role.mjs";
import { g_sermon_chapter_verses_text } from "./g_sermon_chapter_verses_text.mjs";
import { g_npc_pool_convert_turns } from "./g_npc_pool_convert_turns.mjs";
import { random_seed_generator_from_text } from "./random_seed_generator_from_text.mjs";
import { g_npc_pool } from "./g_npc_pool.mjs";
import { list_get_property } from "./list_get_property.mjs";
import { g_profiles } from "./g_profiles.mjs";
import { g_generation_plan } from "./g_generation_plan.mjs";
import { property_get } from "./property_get.mjs";
import { g_profiles_leader } from "./g_profiles_leader.mjs";
import { g_profiles_dealt } from "./g_profiles_dealt.mjs";
import { g_profiles_dealt_rounds } from "./g_profiles_dealt_rounds.mjs";
import { list_get } from "./list_get.mjs";
import { g_arc_written_chapter } from "./g_arc_written_chapter.mjs";
import { g_arc_prompt_written } from "./g_arc_prompt_written.mjs";
import { g_arc_chapter_passages_neighbours } from "./g_arc_chapter_passages_neighbours.mjs";
import { g_arc_prompt } from "./g_arc_prompt.mjs";
export async function g_arc_prompt_chapter_role(chapter, leader, index) {
  "The arc prompt for one written chapter, as one string - what actually gets sent to write a person, with every argument filled from the repo rather than made up here.";
  "A prompt is read before it is trusted, and it cannot be read while its arguments live in as many different places. This gathers them and hands back the result so a change to any of them is visible in one command.";
  ("Its answer is the whole string ",
    fn_name("g_arc_prompt"),
    " returns, uncut.");
  ("It was cut into its lines once, because a JSON print writes a string as one line with every newline spelled as two characters. That read better on one seam and lost content on the other: the human's seam prints through console.log, which stops an array at a hundred items and replaces the rest with a count - and this prompt runs to 135 lines, so 35 of them were silently gone. A string prints there raw and whole.");
  ("To read it as a file instead of in the terminal, ",
    fn_name("function_run_output_file_temp"),
    " writes a string to a .txt of its own and opens it.");
  ("A leader is asked for a different prompt AND a different deck, because both of those are what being the leader means - the elder's turns come from the PLAN rather than from the pool, since the pool deliberately does not count leaders.");
  ("THE NUMBER SAYS WHICH PERSON OF THE CAST, and both the pool and the deal are read at it. It used to be nought in both places, so every convert prompt this ever rendered was for the same person - which reads exactly like a prompt that works, because one person is all it was ever asked to show.");
  ("A LEADER IS ALWAYS THE ONE THERE IS. The elder is dealt from a deck of its own with a cast of one, so its number is nought whatever was asked for - and asking for a second leader is a question the deal cannot answer rather than a person it would find.");
  ("What the chapter already holds is gathered here and handed over as text, because gathering it is reading a store and the prompt is a pure rendering of what it is given.");
  ("The WHOLE cast is dealt to get ONE profile, and that is not waste. The deal is weighted by who the cast is still short of, so who lands in any one position depends on every card drawn around it - ask for a single person alone and the spread that decides who they are was never formed. So the same deal a real run makes is made here, and the card at the npc's own position is the one taken.");
  let passages = await g_arc_chapter_passages_role(chapter, leader);
  let verses_text = g_sermon_chapter_verses_text(passages);
  let turns_wanted = await g_npc_pool_convert_turns();
  let next = random_seed_generator_from_text(g_npc_pool.name);
  let pool = g_npc_pool(turns_wanted, next);
  let turn_target = list_get_property(pool, index, "turns");
  let deck = g_profiles();
  let cast = pool.length;
  let deal_index = index;
  if (leader) {
    let plan = g_generation_plan();
    turn_target = property_get(plan, "leader_turns");
    deck = g_profiles_leader();
    cast = 1;
    deal_index = 0;
  }
  let deal_next = random_seed_generator_from_text(g_profiles_dealt.name);
  let dealt = null;
  if (leader) {
    dealt = g_profiles_dealt(deck, cast, deal_next);
  } else {
    dealt = g_profiles_dealt_rounds(deck, cast, deal_next);
  }
  let profile = list_get(dealt, deal_index);
  let written = await g_arc_written_chapter(chapter);
  ("A CONVERT'S WRITTEN ARCS MAY CITE THE CHAPTER ON EITHER SIDE, so they are counted against those passages too. Counted against this chapter's alone, the first arc filed with a borrowed verse made every later prompt for the chapter throw - and with it every check that reads the prompt for its verses.");
  ("A LEADER IS TALLIED OVER ITS REACH AND THE CONVERTS' NEIGHBOURS TOGETHER. The converts already written for the chapter may cite the chapter on either side, which a leader's reach need not hold - ACT10's reach is ACT10 alone - so counting them against the reach alone threw on the first borrowed verse and no leader prompt could be rendered for that chapter.");
  let neighbours = await g_arc_chapter_passages_neighbours(chapter);
  let tallied = neighbours;
  if (leader) {
    tallied = g_passages_combine(passages, neighbours);
  }
  let written_text = g_arc_prompt_written(written, tallied);
  ("WHO THE CHAPTER IS FOR IS SAID TO A CONVERT ONLY. The elder stands on the whole book so far and is already written as becoming an elder, so a chapter's audience has nothing to add to that prompt.");
  let audience_text = "";
  if (not(leader)) {
    audience_text = await g_arc_prompt_audience_text(chapter, profile);
  }
  let prompt = g_arc_prompt({
    chapter_code: chapter,
    verses_text,
    turn_target,
    profile,
    leader,
    written_text,
    audience_text,
  });
  return prompt;
}
