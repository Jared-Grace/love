export function g_npc_nickname_base(nickname) {
  "The name from the list that a nickname was made from - the nickname with the round number taken off its end.";
  "A name is handed out again once every name on its list is taken, and the repeat carries a number so no two people share one word. Asking which list a nickname belongs to is asking about the name underneath that number.";
  let r = new RegExp("[0-9]+$");
  let base = nickname.replace(r, "");
  return base;
}
