"""Speaks a piece of text into a folder of numbered sound files.

Called as `python text_to_speech.py <json_file>`, where the file holds
{"text": ..., "path_output": ...}.  Writes `{i}.mp3` and `{i}.txt` into
path_output, numbered from zero.

THE RECORDING IS MP3 AND IT IS WRITTEN DIRECTLY, WITHOUT ffmpeg.
libsndfile 1.2.2 is installed and lists MP3 among the formats it can
write, so the encode happens in the same call that used to write the wav
rather than in a second process reading the first one's output.  Measured
on an existing 30 second reading, the wav is 1,462,844 bytes and the mp3
is 222,120 - 6.59 times smaller, which over a whole Bible in one voice is
12.99 GiB against 1.97 GiB.  That ratio is the reason the format changed:
a full cast, or every voice the model has, is a disk question before it is
a compute question.

THE COMPRESSION LEVEL IS STATED AT 0.4 BECAUSE THAT IS WHAT WAS MEASURED.
libsndfile does not document its default and passing nothing leaves it to
a library the repo does not pin.  0.2, 0.3 and 0.4 were written and their
sizes compared, and 0.4 alone came out byte-identical to passing nothing.
So naming it changes no recording today and stops a library update from
silently changing every recording tomorrow.  1.0 is not a choice - it
throws.

THE LINE BREAK IS THE SEAM AND THIS SCRIPT OBEYS IT RATHER THAN GUESSING.
The caller joins verses with a line break on purpose, so one line becomes
one sound file, always.  The pipeline this replaced let the engine choose
its own cuts near a token budget, which is how thousands of files on this
disk ended up unable to say where a verse begins.  Splitting here is a
loop over lines, so the count of files and the count of verses cannot
disagree.

A BLANK LINE STILL GETS A FILE, HOLDING A QUARTER SECOND OF SILENCE.
The note written beside the recording pairs the first piece with the
first verse, the second with the second, and so on by position, so
dropping a piece would not lose one verse - it would shift every verse
after it onto the wrong sound.  A silent file keeps the positions true
and says plainly that the verse handed over had nothing in it.

A LONG LINE IS STILL ONE FILE, SPOKEN IN SENTENCES AND JOINED BACK UP.
The model takes a bounded number of phonemes at a time, so a verse past
that bound has to be spoken in pieces - but the pieces are concatenated
into the single file the verse is owed.  The cut is made at
end-of-sentence punctuation, which is this repo's own convention for
breaking a verse and which measured closest to the pacing of the
recordings already on disk (-2.35% against -3.82% for one shot).

MANY CHAPTERS MAY BE HANDED OVER AT ONCE, AND THAT IS WHAT MAKES A WHOLE
BIBLE REACHABLE.  Given {"jobs": [...]} instead of one text, this speaks
them across several processes that each load the model once and then
drain the list.  One chapter per process cost two things at once - the
model was read off disk again for every chapter, and thirteen of the
fourteen cores sat idle while one of them spoke.

WHAT HAS ACTUALLY BEEN MEASURED IS 0.49 TIMES REAL TIME, AND THE FIGURE
IS WRITTEN DOWN HERE BECAUSE THE FIRST ONE WAS A PROJECTION AND IT WAS
WRONG.  Jonah, four chapters, produced 461 seconds of audio in 945
seconds, with 6.96 cores busy throughout.  0.85 had been expected from a
smaller trial and was quoted before anything was recorded end to end.
Four chapters over three workers is mostly tail, so this number is a
floor rather than the steady rate, and a longer book is what would
settle it.

THE LONGEST CHAPTERS ARE STARTED FIRST, WHICH IS THE WHOLE OF THE TAIL
FIX.  Handed out in the order they were asked for, the last chapter can
be a long one that begins only once a worker comes free, and every other
worker then waits on it having nothing left to take.  Starting with the
longest leaves only short chapters to land at the end.

THREE PROCESSES IS A CHOICE THAT SHOULD BE RE-MEASURED AND NOT TRUSTED.
The engine is already threaded, so processes past the point where they
start queueing for the same cores buy nothing and cost a copy of the
model in memory each.  Each worker is held to a share of the cores for
the same reason: three workers each taking all fourteen is fourteen
cores being asked for forty two.

A WORKER ASKS WHETHER IT MAY START ANOTHER CHAPTER, AND THE ANSWER IS
READ FRESH EVERY TIME.  How many workers to run is decided once, before
any of them starts, and on a machine shared with other work that answer
goes stale while the run is still going.  Measured on 2026-08-28: three
workers were sized against 7.4 gigabytes free and were still three
workers three and a half hours later, by which time the kernel was
killing the browser and the editor to make room.  All five of that
machine's out-of-memory kills in three and a half days fell inside those
three and a half hours.  So the count decided at the start is now only a
ceiling, and each worker re-reads the machine before every chapter.

THE QUESTION IS ASKED BEFORE THE FOLDER IS MADE, WHICH IS WHAT MAKES
STOPPING SAFE.  A chapter is written piece by piece, so a worker cut off
in the middle of one leaves a folder holding some of it - and a folder
that exists counts as recorded, so that chapter would never be asked for
again.  Stopping between chapters leaves nothing half written, which is
what lets this run to a deadline and be stopped by the clock without
losing a chapter every morning.

STOPPING ENDS THE RUN RATHER THAN SLOWING IT DOWN, BECAUSE THE DISK IS
THE RECORD.  What has been recorded is on disk and what has not is
asked for again by looking at the disk, so a run that stops early costs
a relaunch and nothing else.  A worker that paused instead would go on
holding a third of a gigabyte of model weights while waiting for memory
to free, which is the opposite of what it was asked to do.
"""

import json
import multiprocessing
import os
import re
import sys
import time
from pathlib import Path

import numpy as np
import soundfile as sf

sys.stdout.reconfigure(encoding="utf-8")

MODEL_PATH = str(Path.home() / "a/user/kokoro/kokoro-v1.0.onnx")
VOICES_PATH = str(Path.home() / "a/user/kokoro/voices-v1.0.bin")
VOICE = "am_adam"
SPEED = 0.75
PHONEME_LIMIT = 480
COMPRESSION_LEVEL = 0.4
WORKERS = 3

ENGINE = {}


def meminfo_bytes(field):
    """One figure out of what this machine says about its memory, in bytes.

    Nothing at all when this machine will not say, which reads as no
    reason to stop rather than as a reason to stop: a machine that
    cannot be measured must not be second-guessed.
    """
    try:
        with open("/proc/meminfo", "r", encoding="utf-8") as f:
            for line in f:
                if line.startswith(f"{field}:"):
                    return int(line.split(":")[1].strip().split(" ")[0]) * 1024
    except OSError:
        return None
    return None


def start_refusal(job):
    """Why this worker must not begin another chapter, or nothing if it may.

    Three grounds, and the clock is asked first because it is the one
    that is certain.  Both memory figures are read off the machine at
    this moment, and a machine that will not answer is not argued with.

    MEMORY FREE AND SWAP FREE ARE TWO DIFFERENT MARKS AND THE SECOND ONE
    IS THE ONE THAT SAW THE WALL COMING.  On the night this was written
    the kernel killed the browser and the editor five times, and the
    figure for available memory read seven gigabytes throughout - it
    counts pages that can be swapped out, so it goes on reporting room
    that only exists while there is somewhere to put them.  Swap free
    was 382 megabytes of twenty four gigabytes at the same moment.  When
    swap fills there is nowhere left for the kernel to go and killing
    something is all it has, so this is the mark that has to be watched.
    """
    deadline = job.get("deadline")
    if deadline is not None and time.monotonic() > deadline:
        return "the time asked for is up"
    for field, key in (("MemAvailable", "memory_floor_bytes"),
                       ("SwapFree", "swap_floor_bytes")):
        floor = job.get(key)
        if floor is None:
            continue
        free = meminfo_bytes(field)
        if free is not None and free < floor:
            have = int(free / (1024 * 1024))
            want = int(floor / (1024 * 1024))
            return f"{field} is {have} megabytes, under the {want} asked for"
    return None


def said_text_dashes_opened(text):
    """One line with its em dashes opened again, and nothing else done to it.

    ★ THIS UNDOES SOMETHING THE REPO DID ON PURPOSE, AND ONLY HERE.  The Bible
    text arrives through em_dashes_closed, which takes the spaces out from
    around every em dash because that is how English sets the mark.  A closed
    dash is right for the eye and wrong for the voice: with no space in it,
    "Satan-to" is one word, no dictionary holds it, and the reader spells it
    out letter by letter.  Measured over the recorded Bible, that is the whole
    of what it still gets wrong - eleven tokens, every one of them two words an
    em dash had joined.

    So the mark is opened for the reading and left closed everywhere else.
    Doing it here rather than at the source keeps every other reader of that
    text - the glosses, the pages, the other Bibles - exactly as it was, and
    the opened line is what gets written down beside the sound, so the words
    the timing is measured against are the words that were actually said.

    Only a dash with something pressed against it on both sides is opened.  One
    that already has a space on a side was never joining two words together.

    IT IS NAMED APART FROM THE WHOLE TEXT STEP BECAUSE IT IS A TEXT STEP THIS
    REPO ONCE READ WITH: until the fifth of September 2026 it was the whole of
    it.  Anything asking what an older recording would have said has to hand
    the text through exactly this and no further, and writing the same line out
    again somewhere else would let the two answers drift while both looked
    right.
    """
    opened = re.sub(r"(?<=\S)—(?=\S)", " — ", text)
    return opened


def said_text(text):
    """One line as it is to be read aloud, with its em dashes opened again
    and its curly apostrophes straightened.

    ★ THE CURLY APOSTROPHE MAKES THE READER DROP THE END OF A WORD, WHICH ON A
    NEGATIVE MEANS IT SAYS THE OPPOSITE.  The Bible text spells an apostrophe
    as U+2019, which is right on the page.  Handed to the phonemiser it is not
    recognised as part of the word, and measured over the 26 words in the app's
    list that hold one, 16 come back wrong: "isn't" is answered with the sounds
    of "is", "wasn't" with "was", and "didn't", "doesn't" and "aren't" the same
    way - the whole negative gone.  A learner tapping that button hears the
    opposite of the word they tapped.  The rest are possessives, where the
    ending is not dropped but spelled out as a letter: "man's" comes back as
    "man ESS", "mother's" as "mother ESS".  The same word written with the
    straight apostrophe is answered correctly in every one of the sixteen.

    Nothing anywhere reported this.  A dropped ending is not an error to a
    phonemiser - it answered, and what it answered was a real word.

    It is straightened here, next to the dash, for the same reason the dash is:
    this is the last place the text is a sentence before it is a sound, so the
    page keeps the mark English sets and only the voice sees the plain one.  It
    cannot move a recording either, because the name a recording is filed under
    writes both marks the same way.

    The dash is opened first, by the step named for it, which is the whole of
    what this used to do.
    """
    opened = said_text_dashes_opened(text)
    straightened = opened.replace("’", "'").replace("‘", "'")
    return straightened


def pieces_of(text):
    """Cuts one line into runs short enough for the model, at sentence ends."""
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if s.strip()]
    if not sentences:
        return []
    runs = []
    current = ""
    for sentence in sentences:
        candidate = f"{current} {sentence}".strip()
        if current and len(candidate) > PHONEME_LIMIT:
            runs.append(current)
            current = sentence
        else:
            current = candidate
    runs.append(current)
    return runs


def engine_ready(threads):
    """Loads the voice model into this process once, and keeps it for every later job.

    The model is a third of a gigabyte read off disk, so a process that
    speaks twenty chapters must read it once rather than twenty times.
    The thread count is set before the session is built because that is
    when the runtime reads it; setting it afterwards changes nothing.
    """
    if ENGINE:
        return ENGINE
    os.environ["OMP_NUM_THREADS"] = str(threads)
    from kokoro_onnx import Kokoro

    ENGINE["g2p"] = g2p_ready()
    ENGINE["kokoro"] = Kokoro(MODEL_PATH, VOICES_PATH)
    return ENGINE


def g2p_plain():
    """The letters-to-sound step with the fallback in it and no dictionary yet.

    A word the dictionary does not hold has to go somewhere, and with no
    fallback it goes nowhere: the word is rendered as silence while the caption
    still shows it.  Measured over the 738 chapters recorded before this
    changed, that lost 11192 words across 508 of them - almost all Hebrew proper
    names, so "the son of Amittai, saying" was read as "the son of saying".  The
    fallback sounds a name out instead of dropping it.

    It is built rather than caught, so that a machine without espeak stops the
    night loudly instead of quietly recording another Bible with the names
    missing.

    IT IS NAMED APART FROM THE WHOLE READING BECAUSE IT IS A READING THIS REPO
    ONCE SPOKE WITH, and for three days it was the only one there was: the
    fallback arrived on the first of September 2026 and the dictionary of names
    on the fourth.  Anything asking what a recording made in between would have
    said has to ask this exact object, and building those settings a second time
    somewhere else would let the two answers drift while both looked right.
    """
    from misaki import en, espeak

    return en.G2P(
        trf=False, british=False, fallback=espeak.EspeakFallback(british=False)
    )


def g2p_ready():
    """Builds the letters-to-sound step the reading speaks with, dictionary and all.

    This is a function of its own so that anything checking a chapter for
    dropped words asks the same object the reading speaks with.  Two copies of
    these settings would let the check pass while the reading dropped words.

    THE NAMES THIS REPO SAYS ITSELF ARE FILED IN THE READER'S OWN DICTIONARY,
    WHICH IS WHY THE CAPTION KEEPS SPELLING THE NAME THE WAY THE BIBLE DOES.
    The other way to mend a mispronounced name is to hand the voice a
    respelling - to write "Ponshus Pylut" and let the letters-to-sound step do
    what it likes with it.  That fixes the sound and breaks two things behind
    it: the words on the screen come from the same text, and so do the words
    the aligner is asked to find in the recording, so a respelling would put a
    misspelling on the video and hand the aligner letters that are not in the
    sound.  A dictionary entry changes only what is said.

    AN ENTRY IS FILED UNDER THE NAME AS WRITTEN AND UNDER THAT SPELLING ONLY,
    WHICH IS WHAT KEEPS A NAME THAT IS ALSO AN ORDINARY WORD FROM EATING THE
    ORDINARY WORD.  Job, Mark, Rose and Reed are names in this book and words
    in the language, and the small-letter entry is the one the language uses.
    Measured over the same sentence four ways: filing nothing left "Pontius
    Pilate" wrong; filing the written spelling alone mended it; filing the
    small letters alone mended the name standing on its own and left it wrong
    inside the sentence, which is the shape it is always read in; filing both
    did no more than the written spelling had already done.  The dictionary
    shipped with the model files its own proper names exactly this way -
    "Abraham" and "Jesus" among the curated words, their small letters among
    the guessed ones.

    ★ THE SETS ARE FILED WITH DIFFERENT AUTHORITY, AND THE ORDER IS THE WHOLE
    OF IT.  A Bible name somebody wrote down overwrites whatever the reader
    thought - that is the point of having a Bible lexicon at all, and where the
    two disagree about a Bible name the Bible lexicon is the one that looked.
    The other two go in first and only into gaps.  A half of a joined name was
    not written down anywhere; it was worked out by subtracting the syllables
    of the half that has its own entry.  An ordinary word was written down, but
    a reading of an ordinary word is exactly what must not be forced on a
    reader that already has one, because an ordinary word can be a homograph.
    So both are put only where the reader had no answer at all, which is what
    the two dictionaries below are read for.  Otherwise a derived half would
    quietly restate common words the reader already says correctly - Havens,
    Hill, Sea and Ghost all fall out of joined names.
    """
    from bible_pronunciations import lexicon_text_now, said_text_now

    g2p = g2p_with(lexicon_text_now(), said_text_now())
    cmudict_fill(g2p, CMUDICT_PATH.read_text())
    phrases_fill(g2p, PHRASES_PATH.read_text(encoding="utf-8"))
    return g2p


CMUDICT_PATH = (
    Path(__file__).resolve().parents[2]
    / "data/given/speech_pronunciations_cmudict.json"
)


def cmudict_fill(g2p, cmudict_text):
    """Puts CMUdict's reading of an ordinary word where the reader had none at all.

    The file is made by cmudict_ordinary.py, which says which words it holds
    and why.  It goes in last and only into gaps, so every reading this repo
    or the voice's own dictionary gives still wins; what it replaces is a
    reading made up from the spelling - "prophesied" sounded out as
    PROF-uh-seed, "copied" with the wrong last vowel.

    It is filled here rather than in g2p_with, because cmudict_ordinary.py asks
    g2p_with what the reading says without it.  The text is handed in so that
    the reading of an earlier day can be filled from the file of that day.
    """
    silvers = getattr(g2p.lexicon, "silvers", {})
    for word, sounds in json.loads(cmudict_text).items():
        if word not in g2p.lexicon.golds and word not in silvers:
            g2p.lexicon.golds[word] = sounds


def g2p_with(lexicon_text, said_text):
    """The reading's letters-to-sound step, built from these two files' contents.

    g2p_ready hands it the files on disk.  Handed the files as they were on an
    earlier day, it builds the reading a recording made that day was spoken
    with, which is how a pronunciation mended since is found in the sound.
    """
    g2p = g2p_plain()
    from bible_pronunciations import lexicon_ordinary, lexicon_parted, pronunciations

    known = set(g2p.lexicon.golds) | set(getattr(g2p.lexicon, "silvers", {}))
    filled = {**lexicon_ordinary(lexicon_text), **lexicon_parted(lexicon_text)}
    for word, sounds in filled.items():
        if word not in known:
            g2p.lexicon.golds[word] = sounds
    for word, sounds in pronunciations(lexicon_text, said_text).items():
        g2p.lexicon.golds[word] = sounds
    return g2p


STRESS_MARKS = "ˈˌ"

VOWELS = "ɑæɐʌɛɜɚɔɒəiɪuʊoeaAIOWYY"

SAID_ALONE_PATH = (
    Path(__file__).resolve().parents[2] / "data/given/speech_pronunciations_alone.json"
)


def said_alone():
    """Every word this repo says differently when it is said on its own.

    ★ IT IS A FILE BESIDE speech_pronunciations.json RATHER THAN A DICTIONARY
    IN THIS SOURCE, BECAUSE THE LIST GROWS AND SOMEBODY WITHOUT PYTHON HAS TO
    BE ABLE TO GROW IT.  Every entry here was picked by an ear off a page of
    candidates, and that is a thing a person does again next week for the next
    word that comes back wrong.  Asking them to edit a literal in the middle of
    the speech engine to do it puts the whole engine at risk of a stray comma
    for the sake of adding a word.

    ★ IT IS A SECOND FILE RATHER THAN MORE ENTRIES IN THE FIRST ONE, AND THE
    SPLIT IS THE WHOLE POINT.  speech_pronunciations.json says how a word is
    said always, chapters included.  This one says how a word is said only when
    it stands alone, and those are opposite answers for exactly the words in
    here: "the" said alone is "thuh" with weight on it, and "the" put into
    "the God of Israel" with that same weight on it is a chapter read by
    somebody who has never seen the sentence before.  One file with both kinds
    in it would have no way to tell them apart, so which file a new word goes
    in is the question worth asking, and it has a plain answer - would you say
    it that way inside a sentence too?

    A word's answer is either one spelling or a small table of them keyed by
    voice, with "any" holding the one for the voices not named - see
    said_alone_voice_spelling(), which is also where it is written down why a
    voice ever needs its own.
    """
    return json.loads(SAID_ALONE_PATH.read_text(encoding="utf-8"))


SAID_ALONE_BIBLE_PATH = (
    Path(__file__).resolve().parents[2]
    / "data/given/speech_pronunciations_alone_bible.json"
)


def said_alone_bible():
    """How a word with two sayings is said on its own: as the bible says it most.

    ★ WRITTEN BY A COMMAND, NEVER BY HAND.  `bible_audio_heteronyms_said_write`
    lets the reader say every such word in its own verse and keeps the saying it
    used most; a word said alone has no sentence to choose by, so the bible's
    habit chooses.  Measured 2026-11-27, the guess without it said "sows" as
    the pig and "content" as a table of contents.

    A missing file is an empty one: the reader's own guess stands, as before.
    """
    if not SAID_ALONE_BIBLE_PATH.exists():
        return {}
    return json.loads(SAID_ALONE_BIBLE_PATH.read_text(encoding="utf-8"))


SAID_ALONE_BIBLE_OTHER_PATH = (
    Path(__file__).resolve().parents[2]
    / "data/given/speech_pronunciations_alone_bible_other.json"
)
SAID_ALONE_THE_PATH = (
    Path(__file__).resolve().parents[2]
    / "data/given/speech_pronunciations_alone_the.json"
)


def said_alone_bible_other():
    """A word's other saying, recorded under its own name: "lives-2".

    ★ WRITTEN BY A COMMAND, NEVER BY HAND - `bible_gloss_heteronyms_verses_write`
    keeps, for each word some verse says the other way, the saying it used
    there.  The button in that verse asks for "lives-2" instead of "lives", so
    a verse about a person's life is not read as the verb.

    The name is what gets recorded, so it is looked up whole and said from the
    file; it is never handed to the reader, which would spell out the digit.

    ★ "the-2" COMES FROM A SECOND FILE, written by `english_the_said_write`:
    "the" said as "thee", chosen on the card by the next word rather than by
    the verse, so a separate command owns it and re-running either one never
    drops the other's names.
    """
    found = {}
    for path in (SAID_ALONE_BIBLE_OTHER_PATH, SAID_ALONE_THE_PATH):
        if path.exists():
            found.update(json.loads(path.read_text(encoding="utf-8")))
    return found


def said_alone_voice_spelling(said, voice):
    """One entry from the said-alone file, for the voice about to speak it.

    An entry is either a spelling, which every voice gets, or a small table of
    spellings with "any" holding the one for the voices not named in it.  Both
    shapes are allowed because most words need only the first, and a file a
    person has to edit should not make them write a table to say one thing.

    ★ A VOICE MAY NEED ITS OWN SPELLING, AND THAT IS A MEASUREMENT AND NOT A
    THEORY.  The same four spellings of "the" were listened to in all four
    voices and the answers did not agree: af_sarah wanted the stress kept on a
    schwa, af_bella wanted no stress at all, and the two male voices were right
    already.  Asked outright whether one spelling could serve all four, the
    answer was that each voice needs its own.

    ★ af_bella's SPELLING IS THE REDUCED ONE, WHICH LOOKS LIKE THE BUG THE
    STRESS RULE BELOW EXISTS TO FIX.  It is not a mistake and it is not an
    argument against the rule.  The rule is right about what a lone word
    normally needs; her voice renders a stressed schwa as a different vowel
    altogether - reported as "thy" - and for her the reduced form is the one
    that is heard correctly.  A rule that is right in general still has to
    lose to an ear on the case it is wrong about.
    """
    if isinstance(said, str):
        return said
    return said.get(voice, said.get("any"))


def said_alone_phonemes(word, phonemes, voice):
    """The same word as a person says it on its own, not inside a sentence.

    ★ THE PHONEMISER ANSWERS WITH THE SENTENCE FORM, AND A BUTTON IS NOT A
    SENTENCE.  Asked for "the" it answers a schwa with no stress on it at all,
    which is right for "the" running into the next word and wrong for a button
    whose whole job is to teach a learner what the word sounds like.  A reduced
    vowel played on its own is heard as a mumble, and it was: reported as "the
    sounds more like duh".

    The rule is mechanical, which is why it can be applied to a whole
    vocabulary rather than argued about word by word: a word said on its own is
    stressed somewhere, so an answer carrying no stress mark anywhere is a
    reduced form, and the stress goes before its first vowel.  Measured over
    the app's list, 32 words of 1,674 come back that way - a closed class of
    function words, exactly the ones English leans on.

    The words in said_alone() are given their citation form outright instead,
    because for them the reduced form differs in the *vowel* and not only in
    the weight, and no rule reads that off the sentence form.  A reduced vowel
    is a schwa whatever it started as, so the stress rule above puts the weight
    back on a vowel that is already the wrong one - "than" came out as a
    stressed schwa and was heard, correctly, as "then".  Every spelling in that
    file is one a person picked by ear off a page of candidates, so do not
    re-derive them, and three of them will look like mistakes to somebody
    tidying up:

    "of" and "with" carry no stress mark at all, and adding one is not a
    correction.  The rule above would have marked both; they were listened to
    marked and unmarked and the unmarked ones won, which is why the answer is
    taken before the rule runs rather than after it.  A voiced th at the end of
    "with" has nothing to run into and is released as an audible puff - that
    was the report of "with-uh" - so the unvoiced one is deliberate too.

    "a" is spelled "ˈeɪ" and not "ˈA", which in this notation is the same
    diphthong written the short way.  Both were spoken and they did not sound
    the same, and the long spelling is the one that was picked.  Nobody knows
    why the model treats them differently; what is known is which one a person
    said was right.

    ★ DO NOT PUT A FULL STOP ON THE END TO SETTLE THE PROSODY.  It was tried,
    for a real fault - a lone syllable has nothing telling the model it is the
    end of anything, so the pitch stays up as if more were coming.  A full
    stop in the phoneme string does not read as an ending, it reads as a stop
    consonant: "than." was heard as "thant" and "an." as "ant", and the same
    word without it was heard as right.  Four of the five words it was tried
    on came back worse.  The rising pitch is real and remains unsolved; this
    is not the way to solve it.
    """
    said = said_alone().get(word.strip().lower())
    if said is not None:
        return said_alone_voice_spelling(said, voice)
    return said_alone_ending_split(said_alone_stressed(phonemes))


def said_alone_stressed(phonemes):
    """A lone word's phonemes with a stress put before the first vowel if none is marked."""
    if any(mark in phonemes for mark in STRESS_MARKS):
        return phonemes
    for i, sound in enumerate(phonemes):
        if sound in VOWELS:
            return phonemes[:i] + "ˈ" + phonemes[i:]
    return phonemes


SAID_ALONE_ENDING_JOINED = "ʤ"
SAID_ALONE_ENDING_SPLIT = "dʒ"


def said_alone_ending_split(phonemes):
    """A lone word's last j sound written as two sounds.

    ★ THE VOICES DROP A LAST ʤ WHEN NOTHING FOLLOWS IT, AND WRITING IT AS dʒ
    BRINGS IT BACK.  Measured 2026-12-08 by ear, on two pages of six words
    each in all four button voices.  After a consonant or a weak vowel
    (avenge, challenge, change, judge, knowledge, message): spelled ʤ, 6 of 24
    clips were heard whole ("change" came out "chain"); spelled dʒ, 21 of 24.
    Straight after a stressed vowel (age, edge, huge, stage, siege, wage):
    spelled ʤ, 6 of 24; spelled dʒ, 24 of 24.

    ★ "judge" IS THE ONE WORD IT MADE WORSE, AND IT IS FILED, NOT EXEMPTED BY
    SHAPE.  Its old spelling was whole in three voices and dʒ made those three
    faint.  A rule exempting every ʤ after a stressed vowel was tried first on
    the strength of that one word, and the second page proved its shape was
    not the reason - the other six words of that shape all wanted dʒ.  So
    judge carries its own entry in the said-alone file, which wins over this.
    """
    if not phonemes.endswith(SAID_ALONE_ENDING_JOINED):
        return phonemes
    before = phonemes[: -len(SAID_ALONE_ENDING_JOINED)]
    return before + SAID_ALONE_ENDING_SPLIT


GUESS_RATING_MAX = 2


def token_rating(tk):
    """How sure the reader was of one word: 3 and up was looked up, below was guessed.

    The reader files the rating of a word it answered whole on the token
    itself, and only the rating of a word it took apart under "_" - so reading
    "_" alone calls every whole word unrated, which reads as a guess.
    """
    rating = getattr(tk, "rating", None)
    if rating is None:
        rating = tk._.rating
    return rating


def guessed_is(g2p, text):
    """Whether the reader sounded out any word of this text from its spelling."""
    _, tokens = g2p(text)
    for tk in tokens:
        if not any(c.isalpha() for c in tk.text):
            continue
        rating = token_rating(tk)
        if rating is None or rating <= GUESS_RATING_MAX:
            return True
    return False


def said_alone_spelling(g2p, word):
    """The spelling a lone word is read from: with its capital, when only that one is known.

    ★ A BUTTON'S WORD ARRIVES IN SMALL LETTERS AND THE BIBLE NAMES ARE FILED
    UNDER THEIR CAPITAL ONLY.  The word list the buttons are recorded from is
    lowercased, so "abidan" missed the name written down for "Abidan" and was
    sounded out - AB-ih-dan where the entry says uh-BY-dan.  Measured
    2026-11-25 over the BSB's button words: 3,052 of 14,747 were guessed, and
    2,395 of those had an entry under the capital.

    Only a word the reader cannot answer in small letters is lifted, which is
    what keeps the ordinary word of a pair: "job" is answered as the word, so it
    stays the word and never becomes the man.  The capital is used only when it
    turns a guess into an answer, so a word with no entry either way is read
    exactly as before.
    """
    if word != word.lower() or not any(c.isalpha() for c in word):
        return word
    if not guessed_is(g2p, word):
        return word
    if "-" in word:
        return said_alone_joined_spelling(g2p, word)
    capital = word[:1].upper() + word[1:]
    if guessed_is(g2p, capital):
        return word
    return capital


def said_alone_joined_spelling(g2p, word):
    """The spelling a lone joined name is read from: its parts, each as it is known.

    ★ THE READER HAS NO ENTRY FOR A JOINED NAME AND SOUNDS THE WHOLE OF IT OUT,
    EVEN WHEN EVERY PART HAS ONE.  "kiriath-jearim" is guessed as one long
    word, while "Kiriath" and "Jearim" are each written down.  Measured
    2026-11-25: 273 of the BSB's guessed button words were joined.

    Each part is read with its capital when only the capital is known, and as
    written when it is known as written.  The parts are then joined by a space,
    which the reader answers part by part.  If any part has no entry either way,
    the name closed up into one word is tried, and failing that the word is
    read exactly as before - the point is to read from what is written down,
    never to trade one guess for another.
    """
    parts = word.split("-")
    said = []
    for part in parts:
        if not any(c.isalpha() for c in part):
            return word
        capital = part[:1].upper() + part[1:]
        if not guessed_is(g2p, capital):
            said.append(capital)
        elif not guessed_is(g2p, part):
            said.append(part)
        else:
            return said_alone_closed_spelling(g2p, word)
    return " ".join(said)


def said_alone_closed_spelling(g2p, word):
    """A joined name written as one word, when the Bible list has it that way.

    ★ A NAME WITH A PART NOBODY WROTE DOWN IS OFTEN WRITTEN DOWN WHOLE, WITHOUT
    ITS HYPHEN.  Measured 2026-11-26: the twelve joined BSB names left guessed
    after reading by parts - Ish-bosheth, Esh-baal, Ishbi-benob and the rest -
    are every one in the Bible list closed up, as "Ishbosheth" and so on.

    ★ IT IS ONLY THE FALLBACK, SO NO NAME ALREADY READ BY ITS PARTS CHANGES.
    Those were recorded on 2026-11-26; putting this first would make every one
    of them due again for a difference nobody has heard.

    If the closed-up spelling has no entry either, the word is read as before.
    """
    parts = word.split("-")
    closed = parts[0][:1].upper() + parts[0][1:] + "".join(p.lower() for p in parts[1:])
    if guessed_is(g2p, closed):
        return word
    return closed


SIBILANTS = "szʃʒʧʤ"
VOICELESS = "ptkfθ"
VOWELS_LOOSE = "ɑæɐʌɛɜɚɔɒəiuʊoeaAIOWY"
LOOSE = {"T": "t", "ᵻ": "ə", "ᵊ": "ə", "ɪ": "ə", "ˈ": "", "ˌ": ""}


def loose(phonemes):
    """A sound with what a listener does not hear as the word taken out.

    Stress moves when two words join, and the unstressed vowels the reader
    writes three ways all sound like "uh" or "ih" in passing; a consonant
    written twice where two words meet is said once.
    """
    plain = "".join(LOOSE.get(c, c) for c in phonemes)
    said = []
    for c in plain:
        if said and said[-1] == c and c not in VOWELS_LOOSE:
            continue
        said.append(c)
    return "".join(said)


def known(g2p, word):
    """The reader's sound for a word it looks up, or None when it would guess."""
    if len(word) < 2 or guessed_is(g2p, word):
        return None
    phonemes, _ = g2p(word)
    return phonemes.strip() or None


def known_any(g2p, word):
    """A known spelling of this word and its sound: as written, small, or capitalised."""
    for spelling in dict.fromkeys([word, word.lower(), word[:1].upper() + word[1:].lower()]):
        said = known(g2p, spelling)
        if said:
            return spelling, said
    return None


def s_ending(base):
    last = loose(base)[-1:]
    if last in SIBILANTS:
        return "ɪz"
    if last in VOICELESS:
        return "s"
    return "z"


def ed_ending(base):
    last = loose(base)[-1:]
    if last in "td":
        return "ɪd"
    if last in VOICELESS + "sʃʧ":
        return "t"
    return "d"


def builds_ending(g2p, word):
    """Every sound this word can be built as: a known word plus an ending.

    Each answer is {"from", "how", "built"}.  The endings are the ones whose
    sound follows a fixed rule from the word they are added to - 's and s',
    -ied from -y, -ed, -ites and -ite, -est, -er, -ness and a plural -s.
    """
    found = []

    def add(stem, ending_of, how):
        hit = known_any(g2p, stem)
        if hit:
            spelling, said = hit
            found.append({"from": spelling, "how": how, "built": said + ending_of(said)})

    lower = word.lower()
    if lower.endswith("'s"):
        add(word[:-2], s_ending, "'s")
    elif lower.endswith("s'"):
        add(word[:-1], lambda b: "", "s'")
    if lower.endswith("ied"):
        add(word[:-3] + "y", lambda b: "d", "y+ed")
    elif lower.endswith("ed"):
        add(word[:-2], ed_ending, "ed")
        add(word[:-1], ed_ending, "e+d")
    if lower.endswith("ites"):
        add(word[:-4], lambda b: "Its", "ites")
    elif lower.endswith("ite"):
        add(word[:-3], lambda b: "It", "ite")
    if lower.endswith("est"):
        add(word[:-3], lambda b: "ɪst", "est")
        add(word[:-2], lambda b: "ɪst", "e+st")
    if lower.endswith("er") and not lower.endswith("ier"):
        add(word[:-2], lambda b: "əɹ", "er")
        add(word[:-1], lambda b: "əɹ", "e+r")
    if lower.endswith("ness"):
        add(word[:-4], lambda b: "nəs", "ness")
    if lower.endswith("s") and not lower.endswith("'s") and not lower.endswith("ss"):
        add(word[:-1], s_ending, "s")
    unique = {}
    for b in found:
        unique.setdefault(loose(b["built"]), b)
    return list(unique.values())


WORD = re.compile(r"[A-Za-z]+(?:'[A-Za-z]*)?")


def said_built_fill(g2p, run):
    """Files a built sound for each word of this run the reader would guess.

    ★ A GUESSED WORD THAT IS A KNOWN WORD PLUS AN ENDING IS SAID AS THAT WORD
    PLUS THE ENDING.  Measured 2026-11-27 over the recorded BSB: of 419 guessed
    words, 367 could be built this way and 35 of those were guessed differently
    from what was built - "prophesied" as prophe-seed, "Jehoshaphat's" with no
    "sh" although "Jehoshaphat" is written down, "Issacharites" with a "ch".

    ★ ONLY WHEN EVERY WAY OF BUILDING IT AGREES.  "purest" is "pure" plus -est
    or "pur" plus -est, and those differ; a word with two answers is left to
    the reader, which is what it did before.  Two whole words run together are
    never built here ("cannot" is not "can" and "not" said apart).

    The sound is filed in the reader's own dictionary under the word as
    written, the same way every other mended word is, so the line beside the
    sound keeps its spelling and every later run meets the entry already
    there.  A word the reader answers is never touched.
    """
    for match in WORD.finditer(run):
        word = match.group(0)
        if word in g2p.lexicon.golds or not guessed_is(g2p, word):
            continue
        made = builds_ending(g2p, word)
        if len(made) != 1:
            continue
        g2p.lexicon.golds[word] = made[0]["built"]


JOINED_WORD = re.compile(r"[A-Za-z]+(?:-[A-Za-z]+)+")


def said_run(g2p, run):
    """One run as the reader is handed it, with each guessed word that is a
    known word plus an ending filed as built (see `said_built_fill`), and each
    word of a listed phrase marked with its saying (see `said_phrases_marked`).

    The marks go in last, because the steps before them read every run of
    letters as a word and would take the sounds for one."""
    said = said_run_joined(g2p, run)
    said_built_fill(g2p, said)
    return said_phrases_marked(g2p, said)


PHRASES_PATH = (
    Path(__file__).resolve().parents[2]
    / "data/given/speech_pronunciations_phrases.json"
)


def phrase_pattern(phrase):
    """What finds one listed phrase in a line, with the marked word as its group.

    The phrase is written as bare words, so whatever stands between two of them
    on the page - a comma, a quotation mark, a verse's own dash - is let
    through.  Its capitals must match.  Either apostrophe is accepted, because
    the page keeps the curly one and the reader is handed the straight one.
    """
    words = [
        f"({re.escape(word[1:])})" if word.startswith("*") else re.escape(word)
        for word in phrase.split()
    ]
    return r"(?<!\w)" + r"[^\w]+".join(words).replace("'", "['’]") + r"(?!\w)"


def phrases_fill(g2p, phrases_text):
    """Gives this reading its list of phrases that settle a word said two ways."""
    g2p.said_phrases = [
        (re.compile(phrase_pattern(phrase)), sounds)
        for phrase, sounds in json.loads(phrases_text).items()
    ]


def said_phrases_marked(g2p, run):
    """This run with each two-way word the list settles marked with its saying.

    ★ ONE SPELLING WITH TWO SAYINGS CANNOT BE MENDED IN THE DICTIONARY.  "Lead"
    is a metal and "lead" is what a shepherd does; the reader picks by the part
    of speech it guesses, and over the BSB it guessed wrong in about 115 places:
    "sank like lead" as "leed", "Seek Me and live" as in "live music".  Filing
    either saying would break the places that were right.

    ★ THE PLACE IS FOUND BY ITS WORDS, NOT ITS VERSE, because the step that
    speaks is handed a line and never told which verse it came from.  So each
    entry is a phrase just long enough to be about one place, or about places
    that all want the same saying, with the word itself behind a star.

    The mark is the reader's own way of being told a sound.  It takes the mark
    off again before it splits the line into words, so the words around it are
    read exactly as before.  A reading with no list, which is every one before
    the thirtieth of December 2026, is left as it was.
    """
    found = {}
    for pattern, sounds in getattr(g2p, "said_phrases", []):
        for match in pattern.finditer(run):
            found[match.span(1)] = sounds
    for (start, end), sounds in sorted(found.items(), reverse=True):
        run = f"{run[:start]}[{run[start:end]}](/{sounds}/){run[end:]}"
    return run


def said_run_joined(g2p, run):
    """One run of a chapter as the reader is handed it: each joined name it
    can only guess, read part by part where every part is written down.

    ★ A JOINED NAME IS GUESSED WHOLE INSIDE A CHAPTER JUST AS IT IS ON A BUTTON.
    Measured 2026-11-25 over the recorded BSB: 290 joined words were guessed,
    789 times, while their parts were mostly written down.  The button's own
    rule for a joined word is used here, so a word reads the same in both.

    ★ ONLY THE LETTERS HANDED TO THE READER CHANGE, NEVER THE LINE WRITTEN
    BESIDE THE SOUND.  That line is compared against the translation to find
    pieces that went stale, and against the page to time each verse; a space
    where the page has a hyphen would count every such piece as changed.

    A joined word the reader already answers is left as written, and so is one
    with any part nobody has written down.
    """

    def joined_said(match):
        word = match.group(0)
        if not guessed_is(g2p, word):
            return word
        return said_alone_joined_spelling(g2p, word)

    said = JOINED_WORD.sub(joined_said, run)
    return said


def line_samples(g2p, kokoro, text, speed, citation, voice):
    """Speaks one line, returning the samples and the rate.

    ★ THE SPEED IS ASKED FOR RATHER THAN TAKEN FROM THE MODULE, BECAUSE A
    CHAPTER AND A SINGLE WORD WANT DIFFERENT ONES.  Reading a chapter aloud
    is slowed on purpose so a learner can follow it; a lone word has nothing
    to follow, so the reason does not apply and the slowing only stretches
    it - measured, a quarter to a third longer at three quarters speed.
    Same engine, and the caller says which job it is.

    ★ THE VOICE IS ASKED FOR THE SAME WAY, AND THE TWO JOBS NOW DISAGREE.
    Four voices were listened to on the words already known to be hard, and
    the one picked for the word buttons is not the one the chapters are
    recorded in.  That is a real cost and it is being paid knowingly: a
    learner who taps a word and then hears the chapter read hears two people.
    The chapters are hours of recording and the words are minutes, so the
    words moved first; whether the chapters follow is a decision about time,
    not about the sound.

    Do not read this as the cure for a word that sounds wrong.  It was
    changed while chasing a report of "with" heard as "with-uh", and it did
    not fix that; the better suspect turned out to be the phonemes, which
    come back in sentence form - "the" as an unstressed schwa, "with" with a
    voiced ending that is released audibly when no word follows it.  That is
    what `citation` is for, and it is the caller's call for the same reason:
    a chapter is a sentence and wants the sentence form, a button is not.
    """
    if citation:
        other = said_alone_bible_other().get(text.strip().lower())
        if other:
            phonemes = said_alone_phonemes(text.strip(), other, voice)
            return kokoro.create(phonemes, voice=voice, speed=speed, is_phonemes=True)
    parts = []
    rate = 24000
    for run in pieces_of(text):
        if citation:
            run = said_alone_spelling(g2p, run)
            said_built_fill(g2p, run)
        else:
            run = said_run(g2p, run)
        phonemes, _ = g2p(run)
        if citation:
            phonemes = said_alone_bible().get(run.strip().lower(), phonemes)
            phonemes = said_alone_phonemes(run, phonemes, voice)
        samples, rate = kokoro.create(
            phonemes, voice=voice, speed=speed, is_phonemes=True
        )
        parts.append(samples)
    if not parts:
        return None, rate
    if len(parts) == 1:
        return parts[0], rate
    return np.concatenate(parts), rate


def write_mp3(path, samples, rate, level):
    """Writes one mono mp3 at the compression level the caller asked for.

    ★ THE LEVEL IS ASKED FOR RATHER THAN TAKEN FROM THE MODULE, FOR THE SAME
    REASON THE SPEED IS: A CHAPTER AND A SINGLE WORD ARE NOT THE SAME JOB.
    Squeezing hard is worth it for a chapter, where a whole Bible in one voice
    is the difference between two gigabytes and three.  It is not worth it for
    a word button: a word is half a second, and the entire vocabulary of the
    app at the best setting is under twenty megabytes.  What the squeezing
    takes first is the breath of a fricative, which on a button whose only job
    is teaching a learner what a word sounds like is the part that matters -
    a person listening to both picked the unsqueezed one.
    """
    with sf.SoundFile(
        str(path),
        "w",
        samplerate=rate,
        channels=1,
        format="MP3",
        compression_level=level,
    ) as f:
        f.write(samples)


def job_spoken(job):
    """Speaks one chapter into its own folder, and says what it wrote.

    A job that throws is reported rather than raised, because one bad
    chapter must not take the other workers' finished chapters down with
    it - a run of a whole book is hours long, and the report is how the
    caller finds out which chapters need asking for again.

    Whether it may start at all is asked before the folder is made, so a
    chapter that is refused leaves no trace of having been considered.
    """
    threads, text, path_output = job["threads"], job["text"], job["path_output"]
    refusal = start_refusal(job)
    if refusal:
        return {"folder": path_output, "spoken": False, "stopped": refusal}
    try:
        engine = engine_ready(threads)
        out_dir = Path(path_output)
        out_dir.mkdir(parents=True, exist_ok=True)
        lines = [said_text(line.strip()) for line in text.split("\n")]
        speed = job.get("speed", SPEED)
        level = job.get("compression_level", COMPRESSION_LEVEL)
        citation = job.get("citation", False)
        voice = job.get("voice", VOICE)
        # ★ A JOB MAY NAME THE PIECES IT WANTS, AND THE REST ARE LEFT AS THEY
        # ARE.  A change to how a few words are read touches a few lines of a
        # chapter, and speaking the whole chapter again for them measured
        # 2026-11-26 at five minutes a chapter.  Pieces are numbered by their
        # line in the chapter, so a named piece lands exactly where it was.
        only = job.get("lines")
        silent = 0
        written = 0
        for i, line in enumerate(lines):
            if only is not None and i not in only:
                continue
            written += 1
            samples, rate = line_samples(
                engine["g2p"], engine["kokoro"], line, speed, citation, voice
            )
            if samples is None:
                samples = np.zeros(int(rate / 4), dtype=np.float32)
                silent += 1
            write_mp3(out_dir / f"{i}.mp3", samples, rate, level)
            with open(out_dir / f"{i}.txt", "w", encoding="utf-8") as f:
                f.write(line)
        return {
            "lines": len(lines),
            "written": written,
            "silent": silent,
            "folder": path_output,
        }
    except Exception as e:
        return {"folder": path_output, "spoken": False, "error": repr(e)}


def jobs_of(data):
    """The chapters this call was asked for, whether it named one or a list."""
    if "jobs" in data:
        return list(data["jobs"])
    one = {"text": data["text"], "path_output": data["path_output"]}
    for carried in ("speed", "compression_level", "citation", "voice", "lines"):
        if carried in data:
            one[carried] = data[carried]
    return [one]


def main():
    if len(sys.argv) < 2:
        print("Usage: python text_to_speech.py <json_file>")
        sys.exit(1)

    with open(sys.argv[1], "r", encoding="utf-8") as f:
        data = json.loads(f.read())

    jobs = jobs_of(data)
    jobs.sort(key=lambda job: -len(job["text"]))
    workers = min(int(data.get("workers", WORKERS)), len(jobs))
    threads = max(1, (os.cpu_count() or workers) // max(1, workers))
    seconds_at_most = data.get("seconds_at_most")
    deadline = None
    if seconds_at_most is not None:
        deadline = time.monotonic() + seconds_at_most
    for job in jobs:
        job["threads"] = threads
        job["deadline"] = deadline
        job["memory_floor_bytes"] = data.get("memory_floor_bytes")
        job["swap_floor_bytes"] = data.get("swap_floor_bytes")

    if workers < 2:
        reports = [job_spoken(job) for job in jobs]
    else:
        with multiprocessing.Pool(workers) as pool:
            reports = pool.map(job_spoken, jobs, chunksize=1)

    if "jobs" not in data:
        print(json.dumps(reports[0]))
        return
    spoken = [r for r in reports if r.get("spoken") is not False]
    stopped = [r for r in reports if r.get("stopped")]
    failed = [r for r in reports if r.get("spoken") is False and not r.get("stopped")]
    print(json.dumps({
        "chapters": len(reports),
        "spoken": len(spoken),
        "workers": workers,
        "threads_each": threads,
        "limits": {
            "seconds_at_most": seconds_at_most,
            "memory_floor_bytes": data.get("memory_floor_bytes"),
            "swap_floor_bytes": data.get("swap_floor_bytes"),
        },
        "stopped": len(stopped),
        "stopped_why": sorted({r["stopped"] for r in stopped}),
        "not_started": [r["folder"] for r in stopped],
        "failed": failed,
        "reports": reports,
    }))


if __name__ == "__main__":
    main()
