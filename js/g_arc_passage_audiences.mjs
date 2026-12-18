export function g_arc_passage_audiences() {
  "Who each passage of a judged chapter speaks to, as a judgement made by reading the passage and stored here - the passage's verse numbers joined by commas, then one word.";
  "THE GOAL IS VERSE COVERAGE BY THE RIGHT PERSON. A chapter mostly about elders may still hold a command to women, and that command wants a woman's arc rather than an elder bent to fit it.";
  "A PASSAGE NOT LISTED IN A LISTED CHAPTER SPEAKS TO EVERYONE, which is most of them, so only the narrower ones are spelled out.";
  "A CHAPTER NOT LISTED HAS NOT BEEN JUDGED. Nothing is asked of it and its people are picked as they were before this existed.";
  "ORDERS TO TIMOTHY OR TITUS THEMSELVES ARE LEFT TO EVERYONE unless only somebody leading a church could do them, such as laying hands on an elder.";
  "The words are the ones the audience labels list.";
  let r = {
    TIT01: {
      5: "leaders",
      6: "leaders",
      7: "leaders",
      8: "leaders",
      9: "leaders",
    },
    TIT02: {
      2: "older_men",
      3: "older_women",
      "4,5": "younger_wives",
      6: "younger_men",
      "9,10": "bondservants",
    },
    "1TI03": {
      1: "leaders",
      "2,3": "leaders",
      4: "leaders",
      5: "leaders",
      6: "leaders",
      7: "leaders",
      8: "leaders",
      9: "leaders",
      10: "leaders",
      11: "women",
      12: "leaders",
      13: "leaders",
    },
    "1TI05": {
      5: "widows",
      6: "widows",
      "9,10": "older_widows",
      "11,12": "younger_widows",
      13: "younger_widows",
      14: "younger_widows",
      16: "women",
      17: "leaders",
      22: "leaders",
    },
  };
  return r;
}
