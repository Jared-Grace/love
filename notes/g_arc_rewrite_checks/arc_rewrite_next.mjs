// NT chapters, canon order, with no arc_rewrite_done_<CH>.json yet. Args: <count>
import fs from "fs";
const books = [["MAT",28],["MRK",16],["LUK",24],["JHN",21],["ACT",28],["ROM",16],["1CO",16],["2CO",13],["GAL",6],["EPH",6],["PHP",4],["COL",4],["1TH",5],["2TH",3],["1TI",6],["2TI",4],["TIT",3],["PHM",1],["HEB",13],["JAS",5],["1PE",5],["2PE",3],["1JN",5],["2JN",1],["3JN",1],["JUD",1],["REV",22]];
const all = [];
for (const [b, n] of books) for (let i = 1; i <= n; i++) all.push(b + String(i).padStart(2, "0"));
const left = all.filter(c => !fs.existsSync("/home/j/a/repos/love/scripts/temp/arc_rewrite_done_" + c + ".json"));
console.log(JSON.stringify({ nt: all.length, left: left.length, next: left.slice(0, Number(process.argv[2] || 10)).join(" ") }));
