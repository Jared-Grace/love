import { text_frozen } from "./text_frozen.mjs";
export function g_verify_suggest_history_namespace() {
  "The word a chapter's list of past suggestions is uploaded under on the shared bucket.";
  "Frozen like its neighbours: once the history is sitting under this word, the page must keep asking for it there.";
  let v = text_frozen("g_verify_suggest_history");
  return v;
}
