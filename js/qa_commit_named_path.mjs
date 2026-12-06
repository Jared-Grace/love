import { fn_name } from "./fn_name.mjs";
import { qa_record_folder } from "./qa_record_folder.mjs";
import { path_join } from "./path_join.mjs";
export function qa_commit_named_path() {
  "Where the record of which functions each red gate named, commit by commit, is kept";
  "It sits in the repo and is committed, because judging one commit costs a couple of minutes and the answer is the same for everyone who asks - so one of us paying it is all of us knowing.";
  "What is kept for good is the names and not the hundreds of lines that carried them. The names are what a later question needs, they are bounded where the printed reasons are not, and a fresh asking gives the same reasons again. The lines are held for a while all the same, so that a reader corrected today can redo its reading of a judgement made yesterday instead of spending a quarter of an hour asking the gates again; they are let go once the judgement they belong to has fallen too far behind to authorise anything, which is what keeps a file that is committed on every write from growing without end.";
  "The file is deliberately NOT named after the function that reads it, the same way its neighbour holding the plain verdicts is not. A word here that matches a function name is rewritten by the canonicalizing pass into a reference to that function, and the path then follows every later rename of it - while nothing renames the file already sitting on disk, so the whole record is silently left behind and read back as empty.";
  "It sits beside the data folder rather than inside it, because what it holds is a record of the past and the data folder is read as a record of the present. The two commands that ask whether a name is still spoken for - one before a delete, one during a rename - read every file in the data folder, so a function this record ever named was answered still in use and a rename would have rewritten what a past run said. Two hundred and fifty-two live functions were held undeletable by this file alone on the day it was moved out.";
  ('★ NOW A FOLDER OF ONE FILE PER JUDGED COMMIT, IN ITS OWN REPOSITORY (human, 2026-12-06: "what about qa log into its own repo, small pieces, full history?"). As one committed file it reached 110 MiB after 2,533 commits, both hosts refuse a file over 100 MiB, and its copies were the bulk of the 724 MB history - so the rewritten history could not be pushed at all. The paragraphs above about committing the file in the repo describe what it was; read them as history. It is still the same record, read whole by ',
    fn_name("qa_record_read"),
    " and written by ",
    fn_name("qa_record_entry_write"),
    " and ",
    fn_name("qa_record_replace"),
    ".");
  let record = qa_record_folder();
  let path = path_join([record, "live"]);
  return path;
}
