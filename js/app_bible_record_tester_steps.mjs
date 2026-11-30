import { arguments_assert } from "./arguments_assert.mjs";
export function app_bible_record_tester_steps() {
  "The lines that tell a viewer how to get the record app and read a chapter on camera themselves - the same lines under every reading video and in every post of one.";
  "★ THE GROUP COMES FIRST. The app is in closed testing, open to members of one Google Group; human 2026-11-30: 'Testers must join record-bible-testers@googlegroups.com first. Otherwise the web link says they can't join.' So joining is step one, and step two says to use the same Google account, since the group is checked against the account that opens the link.";
  arguments_assert(arguments, 0);
  let lines = [
    "Record yourself reading the Bible with the app this video was made with (Android, in testing now):",
    "1. Join the testers' group: https://groups.google.com/g/record-bible-testers",
    '2. With the same Google account, open https://play.google.com/apps/testing/org.christarose.record and tap "Become a tester".',
    "3. Install the app from Google Play.",
  ];
  return lines;
}
