import { arguments_assert } from "./arguments_assert.mjs";
import { html_div } from "./html_div.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { app_calendar_guest_meet_where_draw } from "./app_calendar_guest_meet_where_draw.mjs";
import { app_calendar_guest_repeat_make } from "./app_calendar_guest_repeat_make.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_problem_show } from "./app_shared_problem_show.mjs";
import { app_shared_problem_clear_marked } from "./app_shared_problem_clear_marked.mjs";
import { app_calendar_guest_book_press } from "./app_calendar_guest_book_press.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { equal } from "./equal.mjs";
import { app_calendar_guest_form_problem } from "./app_calendar_guest_form_problem.mjs";
import { not } from "./not.mjs";
export function app_calendar_guest_book_final_make({
  step,
  pick_field,
  proof,
  slug,
  zone,
  key,
  host,
  on_booked,
}) {
  arguments_assert(arguments, 1);
  ("The last screen of picking a time - where the meeting will be, repeat weekly, and Book - drawn hidden in step. Answers {chosen_clear, chosen_set, show}: the pickers above clear the chosen time when a screen starts, set it when a time is pressed, then show this screen. chosen and marked change as the guest goes, and every reader and writer of them is in here.");
  ("The last screen shows only once a time is picked, so each screen asks one thing.");
  let chosen = null;
  ("marked is the problem now ringed in red, or null.");
  let marked = null;
  let final_area = html_div(step);
  function final_set(shown) {
    html_component_element_get(final_area).style.display = shown ? "" : "none";
  }
  ('★ HOW OFTEN IS ASKED AS BIG CHOICE CARDS, the karate app\'s radio cards (human, 2026-11-25: "radio button for every week: Meet ... only / Meet every week Monday at ..."). Which app to meet on is its own screen before the days, and only when both apps are confirmed (human: "should wa/msg be its own screen as choice?").');
  ("Rejected: a tick box for every week (human named it first, then offered the pair); the pair says both answers in full, so the reader sees exactly what each one books.");
  app_calendar_guest_meet_where_draw(final_area, proof);
  function chosen_get() {
    return chosen;
  }
  let repeat = app_calendar_guest_repeat_make(final_area, chosen_get);
  ("No spam check here: only a guest the host has proven can book, and the server refuses everyone else.");
  let status = html_div_text(final_area, "");
  ('A press of Book with something missing scrolls to the part that needs it and rings it in red, says what is missing in red, and gives Book a thick red edge; all of it comes off as soon as that part is filled in (human: "should it scroll up to the offending field and circle it in red until satsifies check?").');
  ("Rejected: a red box around the whole form (it says something is wrong without saying where); greying Book until the form is complete (a guest pressing a grey button learns nothing about why).");
  function problem_show(problem) {
    problem_clear();
    marked = problem;
    app_shared_problem_show(problem.field, problem.words, status, book_button);
  }
  function problem_clear() {
    marked = app_shared_problem_clear_marked(marked, status, book_button);
  }
  async function book_press() {
    let weekly = repeat.weekly_get();
    await app_calendar_guest_book_press({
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
    });
  }
  let book_button = app_shared_button_green(final_area, "Book", book_press);
  function chosen_clear() {
    chosen = null;
    final_set(false);
  }
  function chosen_set(slot) {
    chosen = slot;
    repeat.weekly_reset();
    ("A ringed problem the new time puts right comes off.");
    if (equal(marked, null)) {
      return;
    }
    let problem = app_calendar_guest_form_problem(chosen, pick_field);
    if (equal(problem, null) || not(equal(problem.words, marked.words))) {
      problem_clear();
    }
  }
  function show(day, time) {
    repeat.draw(day, time);
    final_set(true);
  }
  let r = {
    chosen_clear,
    chosen_set,
    show,
  };
  return r;
}
