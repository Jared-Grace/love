import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_form_problem } from "./app_calendar_guest_form_problem.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_calendar_guest_book_send } from "./app_calendar_guest_book_send.mjs";
import { app_calendar_guest_book_refusal } from "./app_calendar_guest_book_refusal.mjs";
import { app_shared_problem_words_set } from "./app_shared_problem_words_set.mjs";
import { app_calendar_guest_booked_draw_done_of } from "./app_calendar_guest_booked_draw_done_of.mjs";
export async function app_calendar_guest_book_press({
  chosen,
  weekly,
  pick_field,
  status,
  problem_show,
  problem_clear,
  slug,
  zone,
  proof,
  key,
  host,
  on_booked,
}) {
  arguments_assert(arguments, 1);
  ("A press of Book: rings what is missing, else books chosen (weekly or once) and hands the Booked box to on_booked, or says why the server refused.");
  let problem = app_calendar_guest_form_problem(chosen, pick_field);
  let b = equal(problem, null);
  if (not(b)) {
    problem_show(problem);
    return;
  }
  problem_clear();
  html_text_content_set(status, "Booking...");
  html_style_assign(status, {
    color: "",
  });
  let booked = await app_calendar_guest_book_send(
    slug,
    zone,
    chosen,
    weekly,
    proof,
    key,
  );
  html_text_content_set(status, "");
  if (not(booked.body.ok)) {
    let refusal = app_calendar_guest_book_refusal(
      booked.body.reason,
      pick_field,
    );
    let b2 = equal(refusal.field, null);
    if (not(b2)) {
      problem_show(refusal);
      return;
    }
    app_shared_problem_words_set(status, refusal.words);
    return;
  }
  let draw_done = app_calendar_guest_booked_draw_done_of(
    booked,
    host,
    proof,
    weekly,
    slug,
    key,
  );
  await on_booked(draw_done);
}
