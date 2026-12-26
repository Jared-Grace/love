import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
import { app_g_chapter_chooser } from "./app_g_chapter_chooser.mjs";
import { equal } from "./equal.mjs";
export function app_g_arcs_chapter_buttons(
  chooser,
  codes,
  chosen,
  status_working,
  render,
) {
  "Where the bench is - back a chapter, the book, the chapter, on a chapter - as the same row the verify page and the Bible readers show, offering only the chapters that have arcs written.";
  "IT IS THE SHARED ROW AND NOT A BUTTON PER CHAPTER, because a row of every written chapter's code was hundreds of presses long and named each chapter by a code nobody reads, where a book and a chapter are found the way every other page finds them.";
  "THE PERSON IS FORGOTTEN WHEN THE CHAPTER CHANGES, because a nickname belongs to one chapter's pool of people and a name carried across would name nobody there. A chapter opens on its first person, which is where a reader who has just chosen the chapter is starting anyway.";
  "WHAT WAS CHOSEN IS A RECORD RATHER THAN A NAME OF ITS OWN, because a press writes to it long after this has returned. A name handed in would be a copy, and the write would land on the copy while the page went on reading the old one.";
  let chapter_code = property_get(chosen, "chapter_code");
  async function go(code) {
    if (equal(code, chapter_code)) {
      return;
    }
    property_set(chosen, "chapter_code", code);
    property_set(chosen, "nickname", null);
    status_working(code);
    await render();
  }
  ("Nothing is coloured finished here: finished is the sermon review's word, and arcs have no review of their own yet.");
  let done = {
    chapters: [],
    books: [],
  };
  app_g_chapter_chooser(chooser, codes, done, chapter_code, go);
}
