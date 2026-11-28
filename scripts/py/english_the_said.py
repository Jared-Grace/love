"""Which words make the reader say "the" as "thee", where spelling alone would guess wrong.

The reader says "the" as "thee" when the next word starts with a vowel
sound and "thuh" otherwise ("the end" ði, "the man" ðə).  A phone cannot run
the reader, so the word card guesses from the next word's first letter -
and this lists every bible word whose first letter misleads: "hour" starts
with a consonant letter and a vowel sound, "one" the other way round.

★ THE READER DECIDES EACH WORD, NOBODY PICKS.  Every word of the English
verses is said after "the" in its own short run, and the saying the reader
gives "the" there is compared with what the first letter would guess.

Takes the path of a JSON file holding {"folder": <chapter JSON files, each
{passages: [{texts: [[verse, ...], ...]}]}>}.
Prints one JSON line: {"thee": phonemes of "the" before a vowel sound,
"exceptions": {"thee": [words], "thuh": [words]}}.  It reads only.
"""

import json
import os
import re
import sys

from text_to_speech import g2p_ready

VOWEL_LETTERS = "aeiou"


def the_said(g2p, word):
    _, tokens = g2p(f"the {word}")
    return tokens[0].phonemes if tokens else None


def main(args_path):
    with open(args_path, encoding="utf-8") as fh:
        args = json.load(fh)
    folder = args["folder"]
    words = set()
    for name in sorted(os.listdir(folder)):
        if not name.endswith(".json"):
            continue
        with open(os.path.join(folder, name), encoding="utf-8") as fh:
            chapter = json.load(fh)
        for passage in chapter["passages"]:
            for line in passage["texts"][0]:
                words.update(w.lower() for w in re.findall(r"[A-Za-z]+", line))
    g2p = g2p_ready()
    thee = the_said(g2p, "end")
    exceptions = {"thee": [], "thuh": []}
    for word in sorted(words):
        said = the_said(g2p, word)
        by_letter = word[0] in VOWEL_LETTERS
        by_reader = said == thee
        if by_reader and not by_letter:
            exceptions["thee"].append(word)
        if by_letter and not by_reader:
            exceptions["thuh"].append(word)
    print(json.dumps({"thee": thee, "exceptions": exceptions}, ensure_ascii=False))


if __name__ == "__main__":
    main(sys.argv[1])
