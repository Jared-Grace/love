export function html_loading_unit() {
  "the length the loading spinner and the gap to the words under it are measured in: the page's ordinary letter size wherever there is room, and smaller on a short screen, so the words are never pushed off the bottom";
  "the words start eleven of these below the middle, and are left seven rem to stand in: their own padding, three lines, and room for a phone whose address bar hides part of the height it claims to have. reported by the human 2026-12-03, and measured: at a window 360 tall the words were wholly off the screen";
  "not picked: the newer height measure that leaves out the address bar, because a browser too old for it throws the whole position away";
  let r = "min(1rem, max(0.25rem, (50vh - 7rem) / 11))";
  return r;
}
