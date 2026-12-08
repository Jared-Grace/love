import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { equal } from "./equal.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { calendar_slots_by_month } from "./calendar_slots_by_month.mjs";
import { app_shared_unavailable_box } from "./app_shared_unavailable_box.mjs";
import { calendar_days_by_weekday } from "./calendar_days_by_weekday.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_div } from "./html_div.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { each } from "./each.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { greater_than } from "./greater_than.mjs";
import { not } from "./not.mjs";
import { app_calendar_guest_days_open } from "./app_calendar_guest_days_open.mjs";
import { app_shared_button_back_arrow } from "./app_shared_button_back_arrow.mjs";
import { text_combine } from "./text_combine.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { app_shared_field_title } from "./app_shared_field_title.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { calendar_weekly_series_plan } from "./calendar_weekly_series_plan.mjs";
import { app_calendar_guest_week_text } from "./app_calendar_guest_week_text.mjs";
import { app_calendar_guest_clash_text } from "./app_calendar_guest_clash_text.mjs";
import { list_map } from "./list_map.mjs";
import { app_shared_choice_cards } from "./app_shared_choice_cards.mjs";
import { app_shared_problem_show } from "./app_shared_problem_show.mjs";
import { app_shared_problem_clear } from "./app_shared_problem_clear.mjs";
import { app_calendar_guest_form_problem } from "./app_calendar_guest_form_problem.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_loading } from "./html_loading.mjs";
import { app_shared_problem_words_set } from "./app_shared_problem_words_set.mjs";
import { app_calendar_guest_draw_done } from "./app_calendar_guest_draw_done.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_guest_times_start(
  step,
  free,
  back_button,
  booking_window,
  times_back,
  proof,
  key,
  slug,
  zone,
  host,
  on_booked,
) {
  arguments_assert(arguments, 11);
  html_clear(step);
  let slots = free.body.slots;
  if (equal(slots.length, 0)) {
    back_button(step);
    html_div_text(
      step,
      "No open hours in the next " + booking_window.days_ahead + " days.",
    );
    return;
  }
  ("A time is picked in steps: first a day of the week or, when the open hours reach into more than one month, a month; then a date; then a time. Each step has a Back button to the one before.");
  ("Rejected: month only (a guest free only on Saturdays must open every date to find them); weekday only (a guest planning a set week thinks in dates).");
  ("A weekday, month or date with no open hour - closed, or fully booked - shows as text saying it is unavailable, never as a button (human: \"Instead of a button, text should say 'x is unavailable'\").");
  let now_iso = new Date().toISOString();
  let months = calendar_slots_by_month(
    slots,
    now_iso,
    booking_window.notice_hours,
    booking_window.days_ahead,
  );
  function unavailable_show(words, tail) {
    let line = app_shared_unavailable_box(list, words + " unavailable" + tail);
    return line;
  }
  let weekdays = calendar_days_by_weekday(months);
  let chosen = null;
  ("marked is the problem now ringed in red, or null. It is declared here, above every button, because a press can land while the spam check below is still loading, and a name declared after that wait does not exist yet - picking an app then threw and drew nothing.");
  let marked = null;
  ('The prompt and its buttons sit in one field, spaced off from what follows like the host\'s fields (human: "Pick a day of the week and its buttons should look like a group").');
  let pick_field = app_shared_field(step);
  ("back_box holds this screen's Back, above its prompt, as every screen has it at the top.");
  let back_box = html_div(pick_field);
  let chosen_line = html_div_text(pick_field, "");
  ('The picked date and time stand out larger than the prompts before it (human: "choosen date/time should be larger font").');
  function chosen_line_set(words, big) {
    html_text_content_set(chosen_line, words);
    html_style_assign(chosen_line, {
      "font-size": big ? "1.3em" : "",
      "font-weight": big ? "bold" : "",
    });
  }
  ('No scroll box: each screen holds one short list, and a box scrolling inside the page hid where one choice ended and the next began (human, 2026-11-25: "container below with scroll but it includes pick month - this isn\'t correct?").');
  let list = html_div(pick_field);
  function screen_start(words, back) {
    chosen = null;
    final_set(false);
    each([list, back_box], html_clear);
    chosen_line_set(words, false);
    let text5 = app_shared_button_back_text();
    app_shared_button_uncolored(
      back_box,
      text5,
      equal(back, null) ? times_back : back,
    );
  }
  function first_show() {
    'WEEKDAY OR MONTH IS ITS OWN SCREEN (human, 2026-11-25: "should it be two buttons: I want to choose a day of the week / I want to choose a month?"), overriding the earlier rejection of "a first screen asking which way to browse": one choice per screen now outranks one press saved. With the open hours inside one month there is no month to pick, so the weekdays come at once.';
    let b5 = greater_than(months.length, 1);
    if (not(b5)) {
      weekdays_show();
      return;
    }
    ('Worded by the human (2026-11-25: "What day do you want to meet?").');
    screen_start("What day do you want to meet?", null);
    app_shared_button_uncolored(
      list,
      "Choose a day of the week",
      weekdays_show,
    );
    app_shared_button_uncolored(list, "Choose a month", months_show);
  }
  function weekdays_show() {
    screen_start(
      "Pick a day of the week:",
      greater_than(months.length, 1) ? first_show : null,
    );
    for (let weekday of weekdays) {
      let b = app_calendar_guest_days_open(weekday.days);
      if (not(b)) {
        ('"right now" because a weekday comes again: it is only full or closed inside the next two weeks.');
        let closed_line = unavailable_show(
          weekday.label + "s are",
          " right now",
        );
        html_style_assign(closed_line, {
          display: "inline-block",
          width: "auto",
          "margin-right": "0.3em",
        });
        continue;
      }
      function weekday_pick() {
        days_show({
          label: weekday.label + "s",
          days: weekday.days,
          back: weekdays_show,
        });
      }
      ("Weekday buttons are as wide as their word and sit side by side (human: thin, not wide), so all seven fit in a line or two.");
      let weekday_button = app_shared_button_uncolored(
        list,
        weekday.label,
        weekday_pick,
      );
      html_style_assign(weekday_button, {
        width: "auto",
        "margin-right": "0.3em",
      });
    }
  }
  function months_show() {
    screen_start("Pick a month:", first_show);
    for (let month of months) {
      let b2 = app_calendar_guest_days_open(month.days);
      if (not(b2)) {
        unavailable_show(month.label + " is", "");
        continue;
      }
      function month_pick() {
        days_show({
          label: "in " + month.label,
          days: month.days,
          back: months_show,
        });
      }
      app_shared_button_uncolored(list, month.label, month_pick);
    }
  }
  function days_show(group) {
    screen_start("Pick a date - " + group.label + ":", group.back);
    for (let day of group.days) {
      if (equal(day.times.length, 0)) {
        unavailable_show(day.label + " is", "");
        continue;
      }
      function day_pick() {
        times_show(group, day);
      }
      app_shared_button_uncolored(list, day.label, day_pick);
    }
  }
  function times_show(group, day) {
    function day_back() {
      days_show(group);
    }
    screen_start("Pick a time on " + day.label + ":", day_back);
    for (let time of day.times) {
      function time_pick() {
        chosen = time.slot;
        weekly_chosen = false;
        problems_recheck();
        each([list, back_box], html_clear);
        chosen_line_set("Chosen: " + day.label + ", " + time.label, true);
        function time_back() {
          times_show(group, day);
        }
        let left = app_shared_button_back_arrow();
        let text4 = text_combine(left, " Change time");
        app_shared_button_uncolored(back_box, text4, time_back);
        repeat_draw(day, time);
        final_set(true);
      }
      app_shared_button_uncolored(list, time.label, time_pick);
    }
  }
  ("The last screen - where the meeting will be, repeat weekly, and Book - shows only once a time is picked, so each screen asks one thing.");
  let final_area = html_div(step);
  function final_set(shown) {
    html_component_element_get(final_area).style.display = shown ? "" : "none";
  }
  ('★ HOW OFTEN IS ASKED AS BIG CHOICE CARDS, the karate app\'s radio cards (human, 2026-11-25: "radio button for every week: Meet ... only / Meet every week Monday at ..."). Which app to meet on is its own screen before the days, and only when both apps are confirmed (human: "should wa/msg be its own screen as choice?").');
  ("Rejected: a tick box for every week (human named it first, then offered the pair); the pair says both answers in full, so the reader sees exactly what each one books.");
  ("The proven guest is told where the meeting will be, in the number or link the host proved, so a wrong one is seen before booking; changing it is on the first screen, and means a new code.");
  let who_field = app_shared_field(final_area);
  html_div_text(
    who_field,
    "✅ " +
      (equal(proof.via, "messenger")
        ? "We meet on Facebook Messenger"
        : "We meet on WhatsApp: " + proof.whatsapp),
  );
  ("weekly_chosen is false until the reader picks the every-week card; picking a new time puts it back to once, since the every-week card may be shut at the new time.");
  let weekly_chosen = false;
  let weekly_row = app_shared_field(final_area);
  function repeat_draw(day, time) {
    html_clear(weekly_row);
    app_shared_field_title(weekly_row, "How often");
    let clashes = property_get_or(chosen, "weekly_clashes", []);
    ('Every week was first shut when anything was booked at this time on a later week; now only a meeting that itself repeats shuts it (see the plan below). The sentence still names what is in the way: a meeting that itself repeats takes every week from its date, a single one takes its date (human: "this should not be selectable if someone else has already booked every week at this time starting at a future week").');
    ('The taken weeks are skipped, not the card shut (human, 2026-11-25: "These mondays will be scheduled: ... And then every week beginning on ..."), by the plan the server books from. With nothing taken the card says only what it gives (human: "or if it\'s open, then don\'t need to explain"); the weeks it cannot give go on a line of their own in dark red (human: "I am not available to meet on these Mondays at ... (and different color or style so it\'s clear unavailable)").');
    let plan = calendar_weekly_series_plan(chosen.day, clashes);
    ("A host day is drawn as the guest's own date by moving the chosen meeting's moment on by whole days; across a clock change that is an hour off, which moves the date only for a meeting within an hour of midnight.");
    function week_text(d) {
      let r14 = app_calendar_guest_week_text(d, chosen);
      return r14;
    }
    function weekly_clash(c) {
      let r13 = c.weekly;
      return r13;
    }
    let weekday_plural = day.weekday + "s";
    let every_details = "The same time every week, until you cancel.";
    let unavailable = "";
    if (not(plan.open)) {
      let theirs = clashes.find(weekly_clash);
      every_details = "Not available.";
      unavailable =
        "I am not available to meet every " +
        day.weekday +
        " at " +
        time.label +
        " from " +
        app_calendar_guest_clash_text({
          start_utc: theirs.start_utc,
          weekly: false,
        }) +
        ".";
    } else if (greater_than(plan.taken.length, 0)) {
      every_details =
        "These " +
        weekday_plural +
        " will be scheduled: " +
        list_map(plan.singles, week_text).join(", ") +
        ". And then every week beginning on " +
        week_text(plan.weekly_from) +
        ".";
      unavailable =
        "I am not available to meet on these " +
        weekday_plural +
        " at " +
        time.label +
        ": " +
        list_map(plan.taken, week_text).join(", ") +
        ".";
    }
    let shut = not(plan.open);
    let cards = [
      {
        key: "once",
        title: [
          {
            text: "Meet ",
            bold: false,
          },
          {
            text: day.label,
            bold: true,
          },
          {
            text: " at ",
            bold: false,
          },
          {
            text: time.label,
            bold: true,
          },
          {
            text: " only",
            bold: true,
          },
        ],
        details: "Just this one meeting.",
        disabled: false,
      },
      {
        key: "weekly",
        title: [
          {
            text: "Meet ",
            bold: false,
          },
          {
            text: "every " + day.weekday,
            bold: true,
          },
          {
            text: " at ",
            bold: false,
          },
          {
            text: time.label,
            bold: true,
          },
        ],
        details: every_details,
        unavailable,
        disabled: shut,
      },
    ];
    function repeat_choose(k) {
      weekly_chosen = equal(k, "weekly");
      repeat_draw(day, time);
    }
    app_shared_choice_cards(
      weekly_row,
      cards,
      weekly_chosen ? "weekly" : "once",
      repeat_choose,
    );
  }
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
    if (equal(marked, null)) {
      return;
    }
    app_shared_problem_clear(marked.field, status, book_button);
    marked = null;
  }
  function problems_recheck() {
    if (equal(marked, null)) {
      return;
    }
    let problem = app_calendar_guest_form_problem(chosen, pick_field);
    if (equal(problem, null) || not(equal(problem.words, marked.words))) {
      problem_clear();
    }
  }
  async function lambda2() {
    let problem = app_calendar_guest_form_problem(chosen, pick_field);
    let b3 = equal(problem, null);
    if (not(b3)) {
      problem_show(problem);
      return;
    }
    problem_clear();
    html_text_content_set(status, "Booking...");
    html_style_assign(status, {
      color: "",
    });
    ('The shared loading cover sits over the page while the booking goes through (human: "maybe while booking show loading?"), so a second press can\'t send it twice.');
    async function book_send() {
      let r = await calendar_api_call("POST", "book", book_body, key);
      return r;
    }
    let book_body = {
      host: slug,
      timezone: zone,
      day: chosen.day,
      start_minute: chosen.start_minute,
      weekly: weekly_chosen,
      via: proof.via,
    };
    let booked = await html_loading(book_send);
    html_text_content_set(status, "");
    if (not(booked.body.ok)) {
      let words = {
        unproven:
          "I have not seen your code yet. Open this page again to send it.",
        taken: "Someone just booked that time. Pick another.",
        not_open: "That time is no longer open. Pick another.",
        limit:
          "You already have the most upcoming meetings this host allows. To book another time, cancel one first.",
        rate: "Too many tries. Wait a minute and try again.",
        network: "No connection. Try again.",
      };
      let text = property_get_or(
        words,
        booked.body.reason,
        "Could not book. Try again.",
      );
      ("A refusal that names a part of the form rings that part the same way; the rest are said in red with nothing ringed.");
      let fields = {
        taken: pick_field,
        not_open: pick_field,
      };
      let field = property_get_or(fields, booked.body.reason, null);
      let b4 = equal(field, null);
      if (not(b4)) {
        problem_show({
          field,
          words: text,
        });
        return;
      }
      app_shared_problem_words_set(status, text);
      return;
    }
    let app_name = equal(proof.via, "messenger") ? "Messenger" : "WhatsApp";
    let weekly_booked = weekly_chosen;
    function draw_done(box) {
      let r15 = app_calendar_guest_draw_done(
        box,
        booked,
        host,
        app_name,
        weekly_booked,
        slug,
        key,
      );
      return r15;
    }
    await on_booked(draw_done);
  }
  let book_button = app_shared_button_green(final_area, "Book", lambda2);
  first_show();
}
