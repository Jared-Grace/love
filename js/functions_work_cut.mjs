import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_comma } from "./text_split_comma.mjs";
import { ai_git_noted } from "./ai_git_noted.mjs";
import { function_work_size } from "./function_work_size.mjs";
import { function_call_commit } from "./function_call_commit.mjs";
import { function_plumbing_collapse } from "./function_plumbing_collapse.mjs";
import { function_nested_lift_pass } from "./function_nested_lift_pass.mjs";
import { function_span_cut_pass } from "./function_span_cut_pass.mjs";
import { list_add } from "./list_add.mjs";
export async function functions_work_cut(names_comma) {
  arguments_assert(arguments, 1);
  ("Brings the named functions down toward the work-size ceiling with the three moves the cutting guide names, in the order it names them: the plumbing collapse, then lifting every piece written inside, then the span cut. Answers each name beside its size before and after.");
  ("Which functions is a choice, not something derived - a walk of every oversize function would rewrite files other people have open, so the caller names the set they are already working in. Each move commits itself under its own name, so nothing here commits.");
  ("What the moves leave behind is a machine-picked name on each piece, and choosing better ones is a person's job, so the answer is the place to start reading rather than the end of the work.");
  let names = text_split_comma(names_comma);
  await ai_git_noted();
  let sizes = [];
  for (let f_name of names) {
    let before = await function_work_size(f_name);
    await function_call_commit(function_plumbing_collapse, [f_name]);
    await function_nested_lift_pass(f_name);
    await function_span_cut_pass(f_name);
    let after = await function_work_size(f_name);
    list_add(sizes, {
      f_name,
      before,
      after,
    });
  }
  return sizes;
}
