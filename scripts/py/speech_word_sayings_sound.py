"""Speaks, for each word asked, its sentence once per way of saying the word.

bible_pronunciation_choices_sound.py puts exactly two sayings side by side -
what the recordings said and what the reading says now.  A word the voice
mangles has no "was" worth keeping; what it needs is several candidate
spellings tried in the same line, so the ear can pick the one the voice
actually says.  This is that, for any number of candidates.

★ THE PHONEMES BEING RIGHT DOES NOT MEAN THE SOUND IS.  The voice is handed a
phoneme string and can still swallow part of it - an unstressed last consonant
most of all.  So a candidate is judged by ear, never by its string.

★ A LONE WORD'S CANDIDATE STILL PASSES THROUGH THE BUTTON RULES.  With
citation on, said_alone_ending_split rewrites a last ʤ as dʒ (unless a
stressed vowel is just before it), so two candidates differing only there
come out as one sound.  Measured 2026-12-08 when that rule landed.

The number of samples each saying came out as is printed beside its file.  Two
sayings of different length cannot be the same sound; two of the same length
prove nothing, so it is a hint for what to listen for and never a verdict.
"""

import json
import os
import sys

import text_to_speech
from text_to_speech import (
    COMPRESSION_LEVEL,
    SPEED,
    VOICE,
    engine_ready,
    line_samples,
    said_text,
    write_mp3,
)


def item_spoken(engine, folder, item, citation, voices, speeds, written):
    """Speaks one word's candidates, per voice and speed, appending to written."""
    g2p = engine["g2p"]
    word = item["word"]
    # ★ A WORD ALREADY IN THE SAID-ALONE FILE WOULD BE SPOKEN FROM THERE AND
    # NOT FROM THE CANDIDATE.  Measured 2026-12-08: once "scavenge" was filed,
    # nine candidates for af_bella all came out as the filed spelling, the
    # same length to the sample.  So the word is taken out of that file while
    # it is spoken, and the candidate in the dictionary is what gets said.
    def said_alone_without_word():
        filed = SAID_ALONE_FILED()
        filed.pop(word, None)
        return filed

    text_to_speech.said_alone = said_alone_without_word
    sentence = said_text(item["sentence"])
    for index, phonemes in enumerate(item["sayings"]):
        g2p.lexicon.golds[word] = phonemes
        for voice in voices:
            for speed in speeds:
                samples, rate = line_samples(
                    g2p, engine["kokoro"], sentence, speed, citation, voice
                )
                name = "_".join([word, str(index), voice, str(speed)]) + ".mp3"
                write_mp3(folder + "/" + name, samples, rate, COMPRESSION_LEVEL)
                written.append(
                    {
                        "file": name,
                        "word": word,
                        "phonemes": phonemes,
                        "voice": voice,
                        "speed": speed,
                        "samples": len(samples),
                    }
                )


SAID_ALONE_FILED = text_to_speech.said_alone


def main(args_path):
    with open(args_path, encoding="utf-8") as fh:
        args = json.load(fh)
    folder = args["folder"]
    os.makedirs(folder, exist_ok=True)
    engine = engine_ready(args["threads"])
    # A lone word (a word button) is spoken in citation form, by the button
    # cast, at the button speeds; a sentence is spoken as a chapter is.
    citation = args["citation"]
    voices = args["voices"] or [VOICE]
    speeds = args["speeds"] or [SPEED]
    written = []
    for item in args["items"]:
        item_spoken(engine, folder, item, citation, voices, speeds, written)
    print(json.dumps({"folder": folder, "written": written}, ensure_ascii=False))


if __name__ == "__main__":
    main(sys.argv[1])
