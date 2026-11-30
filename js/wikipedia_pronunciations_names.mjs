import { not } from "./not.mjs";
import { greater_than } from "./greater_than.mjs";
import { error_json } from "./error_json.mjs";
import { http_json } from "./http_json.mjs";
export async function wikipedia_pronunciations_names(names) {
  "$plain names";
  "English Wikipedia's written pronunciations for up to fifty names, comma-joined, asked from this machine: for each name the article it lands on and every English pronunciation template in that article, as the template's own pieces - the whole article, because a long infobox pushes the opening line past any fixed cut (Bethlehem's did, at 4000 characters).";
  "The site and the shape of the request are fixed here and the names are the only thing a caller chooses, so it can hold a grant once where a curl would have to be read afresh every time. Anything but plain letters is refused before any request leaves.";
  "★ IT ANSWERS THE ARTICLE IT LANDED ON BESIDE WHAT WAS ASKED, BECAUSE A NAME OFTEN LANDS SOMEWHERE ELSE. Casluhites is sent on to Casluhim, and a pronunciation of Casluhim is not one of Casluhites; a name that is also a disambiguation page has no pronunciation of its own at all. Whoever reads the answer decides whether it fits, which needs both.";
  let list = names.split(",");
  function lambda(n) {
    let b = /^[A-Za-z]+$/.test(n);
    let n2 = not(b);
    return n2;
  }
  let bad = list.filter(lambda);
  if (greater_than(bad.length, 0) || greater_than(list.length, 50)) {
    error_json({
      bad,
      count: list.length,
      hint: "up to fifty names of plain letters, comma-joined",
    });
  }
  let v = list.join("|");
  let url =
    "https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&redirects=1&titles=" +
    encodeURIComponent(v);
  let answer = await http_json(url, {
    headers: {
      "User-Agent": "love-bible-reader/1.0 (pronunciation lookup)",
    },
  });
  let query = answer.query || {};
  let moved = {};
  for (let step of [...(query.normalized || []), ...(query.redirects || [])])
    moved[step.from] = step.to;
  let pages = {};
  for (let page of query.pages || []) {
    let text = page.missing ? "" : page.revisions[0].slots.main.content;
    let top = text;
    function lambda3(m) {
      function lambda2(p) {
        let b2 = p.includes("=");
        let n3 = not(b2);
        return n3;
      }
      let r = m[1].split("|").filter(lambda2).join(" ");
      return r;
    }
    let templates = [...top.matchAll(/\{\{IPAc-en\|([^}]*)\}\}/g)].map(lambda3);
    pages[page.title] = {
      missing: Boolean(page.missing),
      disambiguation: /\{\{(disambiguation|dab|hndis|geodis)/i.test(text),
      templates,
    };
  }
  let out = {};
  for (let name of list) {
    let title = name;
    while (moved[title]) title = moved[title];
    out[name] = {
      title,
      ...(pages[title] || {
        missing: true,
        disambiguation: false,
        templates: [],
      }),
    };
  }
  return out;
}
