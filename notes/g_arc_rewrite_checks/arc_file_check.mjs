import { g_arc_file_check } from "../../js/g_arc_file_check.mjs";
const [file, chapter, nickname] = process.argv.slice(2);
const r = await g_arc_file_check(file, chapter, nickname);
console.log(JSON.stringify(r).slice(0, 1500));
