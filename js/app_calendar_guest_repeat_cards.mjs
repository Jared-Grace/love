import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_calendar_guest_repeat_cards(day, time, words) {
  arguments_assert(arguments, 3);
  ("The two How often cards for the chosen day and time: once, and every week, which says what words (from ",
    fn_name("app_calendar_guest_repeat_words"),
    ") says.");
  let r = [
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
      details: words.every_details,
      unavailable: words.unavailable,
      disabled: words.shut,
    },
  ];
  return r;
}
