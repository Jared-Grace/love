"""How every recorded English word is said, and which source each sound came from.

Takes the path of a JSON file holding {"keys": [...]}: the recorded words'
file names without ".mp3".  A key is the word in small letters with every
character outside a-z, 0-9 and "-" written as "_", so "abraham_s" is
"abraham's"; "lives-2" is the second sound of "lives".

Each word is read the way a tapped word is read (text_to_speech.line_samples
with citation on), so the sound written here is the sound recorded.  The
source is the weakest source any part of the word was read from, so a
possessive of a known name whose ending was guessed says "guessed".

Prints one JSON line: {"count", "by_source", "text"}, where "text" is the whole
document to publish, one word per line, licence notices included - every
outside source asks that its notice travel with copies.  It reads only.
"""

import json
import sys
from collections import Counter
from importlib.metadata import distribution

import text_to_speech as t
from bible_pronunciations import (
    LEXICON_PATH,
    lexicon_named,
    lexicon_ordinary,
    lexicon_parted,
    lexicon_text_now,
    said_text_now,
)

RANK = [
    "guessed",
    "built",
    "cmudict",
    "biblevox",
    "misaki_silver",
    "misaki_gold",
    "hand",
]

SOURCES = {
    "misaki_gold": "The voice's own English dictionary, main list (misaki, Apache 2.0).",
    "misaki_silver": "The voice's own English dictionary, second list (misaki, Apache 2.0).",
    "biblevox": "BibleVox, a pronunciation lexicon of Bible names (MIT). A half of a joined name may be worked out from the whole.",
    "cmudict": "The CMU Pronouncing Dictionary (BSD), for an ordinary word the voice's dictionary lacks.",
    "hand": "Written by hand in this project, from Oxford's Dictionary of Scripture Proper Names and Wikipedia.",
    "hand_alone": "Picked by ear in this project: how a small word sounds said on its own.",
    "bible_usage": "A word with two sounds: the one the Bible text uses most.",
    "bible_usage_other": "A word's second sound, for the verses that use it; the key ends in -2.",
    "built": "A known word plus an ending, built from the known word.",
    "number": "A number, read out as words.",
    "guessed": "Sounded out from the spelling; no source had it.",
}

NOTATION = (
    "Sounds are in misaki's phoneme letters, the ones the Kokoro voice reads: "
    "IPA, except that A = ay (eɪ), I = eye (aɪ), O = oh (oʊ), W = ow (aʊ), "
    "Y = oy (ɔɪ), T = the flapped t of 'butter', ᵻ and ᵊ are reduced vowels. "
    "ˈ marks the main stress and ˌ a lesser one, written before the vowel."
)


def biblevox_notice():
    lines = LEXICON_PATH.read_text(encoding="utf-8").split("\n")
    start = next(i for i, l in enumerate(lines) if l.startswith("; MIT License"))
    notice = []
    for line in lines[start:]:
        if line.startswith("; ----"):
            break
        notice.append(line[2:])
    return "\n".join(notice).strip()


def main(args_path):
    keys = json.load(open(args_path, encoding="utf-8"))["keys"]

    plain = t.g2p_plain()
    misaki_gold = set(plain.lexicon.golds)
    misaki_silver = set(getattr(plain.lexicon, "silvers", {}))
    lexicon = lexicon_text_now()
    hand = set(json.loads(said_text_now()))
    biblevox_named = set(lexicon_named(lexicon))
    biblevox_gap = set(lexicon_ordinary(lexicon)) | set(lexicon_parted(lexicon))
    cmudict = set(json.loads(t.CMUDICT_PATH.read_text()))
    g2p = t.g2p_ready()
    before = set(g2p.lexicon.golds)
    alone = t.said_alone()
    alone_bible = t.said_alone_bible()
    other = t.said_alone_bible_other()

    def token_source(tk):
        rating = t.token_rating(tk)
        if rating is None or rating <= t.GUESS_RATING_MAX:
            return "guessed"
        for w in (tk.text, tk.text.lower()):
            if w in hand:
                return "hand"
            if w in biblevox_named:
                return "biblevox"
            if w not in before and w in g2p.lexicon.golds:
                return "built"
            if w in misaki_gold:
                return "misaki_gold"
            if w in misaki_silver:
                return "misaki_silver"
            if w in biblevox_gap:
                return "biblevox"
            if w in cmudict:
                return "cmudict"
        if rating == 4:
            return "misaki_gold"
        return "misaki_silver"

    rows = []
    for key in sorted(keys):
        word = key.replace("_", "'")
        lower = word.strip().lower()
        row = {"key": key, "word": word}
        if lower in other:
            row["phonemes"] = t.said_alone_phonemes(word, other[lower], "any")
            row["source"] = "bible_usage_other"
            rows.append(row)
            continue
        run = t.said_alone_spelling(g2p, word)
        t.said_built_fill(g2p, run)
        phonemes, tokens = g2p(run)
        sources = [
            token_source(tk) for tk in tokens if any(c.isalpha() for c in tk.text)
        ]
        if sources:
            source = min(sources, key=RANK.index)
        elif any(c.isdigit() for c in word):
            source = "number"
        else:
            source = "guessed"
        if run.strip().lower() in alone_bible:
            phonemes = alone_bible[run.strip().lower()]
            source = "bible_usage"
        if lower in alone:
            source = "hand_alone"
            if not isinstance(alone[lower], str):
                row["by_voice"] = alone[lower]
        row["phonemes"] = t.said_alone_phonemes(run, phonemes, "any")
        row["source"] = source
        rows.append(row)

    by_source = dict(Counter(r["source"] for r in rows).most_common())
    head = {
        "about": "How the learn_eng app says every English word it can play aloud, and where each sound came from.",
        "notation": NOTATION,
        "keys": "key is the word in small letters with any character outside a-z, 0-9 and - written as _; word puts the apostrophe back. by_voice, where present, gives a sound per voice, any for the rest.",
        "count": len(rows),
        "by_source": by_source,
        "sources": SOURCES,
        "licences": {
            "misaki": distribution("misaki").read_text("LICENSE"),
            "biblevox": biblevox_notice(),
            "cmudict": (t.CMUDICT_PATH.parent / "speech_pronunciations_cmudict_LICENSE").read_text(encoding="utf-8"),
        },
    }
    head_text = json.dumps(head, ensure_ascii=False, indent=1)
    words_text = ",\n".join(json.dumps(r, ensure_ascii=False) for r in rows)
    text = head_text[:-2] + ',\n "words": [\n' + words_text + "\n ]\n}\n"
    json.loads(text)
    print(json.dumps({"count": len(rows), "by_source": by_source, "text": text}, ensure_ascii=False))


if __name__ == "__main__":
    main(sys.argv[1])
