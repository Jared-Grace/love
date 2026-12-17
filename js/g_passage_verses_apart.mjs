export function g_passage_verses_apart(passage_a, passage_b) {
  "Whether no verse of one passage sits next to or among the verses of the other.";
  "Verses side by side so often carry one thought across the break that a wrong passage drawn from beside the answer could be argued to answer too; so a wrong passage has to keep at least one verse of distance.";
  arguments_assert(arguments, 2);
  let verses_a = property_get(passage_a, "verse_numbers");
  let verses_b = property_get(passage_b, "verse_numbers");
  let apart = true;
  for (let a of verses_a) {
    for (let b of verses_b) {
      let distance = Math.abs(Number(a) - Number(b));
      if (distance <= 1) {
        apart = false;
      }
    }
  }
  return apart;
}
