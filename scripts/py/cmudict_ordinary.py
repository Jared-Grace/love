"""Prints, as JSON, CMUdict's reading of every ordinary word the reader would otherwise guess.

Run it over a copy of CMUdict (the stressed one, cmusphinx/cmudict on GitHub)
and file what it prints as data/given/speech_pronunciations_cmudict.json:

    python cmudict_ordinary.py <cmudict.dict> > ../../data/given/speech_pronunciations_cmudict.json

★ A WORD IS TAKEN ONLY WHERE THE READER HAD NO ANSWER OF ITS OWN.  The
dictionary shipped with the voice is curated and knows the voice's own
phonemes; CMUdict is wider and plainer.  So a word the reader already looks up,
or builds from a stem it knows, is left to the reader, and CMUdict only
replaces a reading made up from the spelling.

★ A WORD IS TAKEN ONLY WHEN THE SYSTEM WORD LIST SPELLS IT IN SMALL LETTERS,
BECAUSE CMUdict FILES SURNAMES THE SAME WAY AS WORDS.  It has "lema" as
LEE-mah, the surname, where the Bible's "lema sabachthani" is LAH-mah; it has
"ludites" as the Luddites.  The reader falls back from a capitalized word to
its small-letter entry, so a surname filed here would be said for a Bible name.
The word list writes names with their capital, so a small-letter spelling
there is an ordinary English word.

A word CMUdict reads more than one way is skipped: which one is meant depends
on the sentence, and this file has no sentence.
"""

import json
import os
import sys

sys.path.insert(0, os.getcwd())
from bible_pronunciations import lexicon_text_now, said_text_now
from text_to_speech import GUESS_RATING_MAX, g2p_with, token_rating

WORD_LIST = "/usr/share/dict/american-english"

VOWELS_STRESSED = {
    "AA": "ɑ", "AE": "æ", "AH": "ʌ", "AO": "ɔ", "AW": "W", "AY": "I",
    "EH": "ɛ", "ER": "ɜɹ", "EY": "A", "IH": "ɪ", "IY": "i", "OW": "O",
    "OY": "Y", "UH": "ʊ", "UW": "u",
}

VOWELS_UNSTRESSED = {**VOWELS_STRESSED, "AH": "ə", "ER": "əɹ"}

CONSONANTS = {
    "B": "b", "CH": "ʧ", "D": "d", "DH": "ð", "F": "f", "G": "ɡ", "HH": "h",
    "JH": "ʤ", "K": "k", "L": "l", "M": "m", "N": "n", "NG": "ŋ", "P": "p",
    "R": "ɹ", "S": "s", "SH": "ʃ", "T": "t", "TH": "θ", "V": "v", "W": "w",
    "Y": "j", "Z": "z", "ZH": "ʒ",
}

STRESS = {"0": "", "1": "ˈ", "2": "ˌ"}


def phonemes_of(arpabet):
    """CMUdict's phones written in the voice's phonemes, stress mark before its vowel."""
    out = ""
    for phone in arpabet:
        if phone in CONSONANTS:
            out += CONSONANTS[phone]
            continue
        base, stress = phone[:-1], phone[-1]
        table = VOWELS_UNSTRESSED if stress == "0" else VOWELS_STRESSED
        out += STRESS[stress] + table[base]
    return out


def sounded_out(g2p, word):
    """Whether the reader made this word up from its spelling, by a rating it gave.

    ★ A WORD WITH NO RATING AT ALL IS NOT A GUESS HERE, THOUGH guessed_is
    COUNTS IT AS ONE.  The reader leaves the rating off a word it put together
    from parts - "water's" is "water" plus its ending, said with the soft
    American t the voice's own dictionary gives.  CMUdict writes every t hard,
    so taking those 268 Bible possessives from it would have made them worse.
    """
    _, tokens = g2p(word)
    ratings = [token_rating(tk) for tk in tokens if any(c.isalpha() for c in tk.text)]
    return any(r is not None and r <= GUESS_RATING_MAX for r in ratings)


def readings(path):
    """Each word CMUdict reads exactly one way, with that reading."""
    seen = {}
    for line in open(path, encoding="utf-8"):
        line = line.split("#")[0].strip()
        if not line:
            continue
        head, *phones = line.split()
        word = head.split("(")[0]
        seen.setdefault(word, []).append(phones)
    return {w: p[0] for w, p in seen.items() if len(p) == 1}


def main():
    ordinary = set(
        w.strip() for w in open(WORD_LIST, encoding="utf-8") if w.strip().islower()
    )
    g2p = g2p_with(lexicon_text_now(), said_text_now())
    known = set(g2p.lexicon.golds) | set(getattr(g2p.lexicon, "silvers", {}))
    out = {}
    for word, phones in sorted(readings(sys.argv[1]).items()):
        if word not in ordinary or word in known:
            continue
        if not word.replace("'", "").isalpha():
            continue
        if not sounded_out(g2p, word):
            continue
        out[word] = phonemes_of(phones)
    print(json.dumps(out, ensure_ascii=False, indent=0, sort_keys=True))


if __name__ == "__main__":
    main()
