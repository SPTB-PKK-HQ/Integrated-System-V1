import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "scripts", "vo-transcript.json")
OUT = os.path.join(ROOT, "src", "data", "vo-data.json")

with open(SRC, encoding="utf-8") as f:
    raw = json.load(f)

# Corrections keep the speaker's actual wording while using standard Malay spelling
# for technical terms that Whisper transcribes phonetically.
CORRECTIONS = {
    "pengesyor": {
        (0, 0): "Pengesyor,",
        (6, 0): "fail",
        (7, 0): "Medan",
        (8, 0): "Malah,",
        (10, 0): "Sebelum",
    },
    "pelulus": {},
    "pka": {},
}

WORD_OVERRIDES = {
    "pengesyor": {
        "file": "fail",
        "cetakkan.": "cetakan.",
        "draft": "draf",
        "menyema": "menyemak",
        "pengesoran.": "pengesyoran.",
        "Pengesuh,": "Pengesyor,",
    },
    "pelulus": {
        "pengesur": "Pengesyor",
        "sure": "syor",
        "pelulus": "Pelulus",
    },
    "pka": {
        "baru": "baharu",
        "grade.": "gred.",
        "grade": "gred",
        "grade,": "gred,",
        "arkep": "arkib",
        "arkep.": "arkib.",
        "modern.": "moden.",
        "modern,": "moden,",
        "card": "kad",
        "graph": "graf",
        "export": "eksport",
    },
}

# Multi-word => single word merges: (segment index, tuple of raw words) -> merged word
MERGE_RULES = {
    "pengesyor": [
        (9, ("tanda", "tangan"), "tandatangan"),
    ],
    "pelulus": [],
    "pka": [],
}

# Single word => two words with proportional timing split.
SPLIT_RULES = {
    "pengesyor": [],
    "pelulus": [],
    "pka": [
        (20, "telahsyur", ["Telah", "Syor"]),
    ],
}


def merge_hyphenated(words):
    """Merge Whisper's 'e' + '-mail' tokens into a single 'e-mel' word."""
    out = []
    i = 0
    while i < len(words):
        w = words[i]
        text = w["word"].strip()
        if i + 1 < len(words):
            nxt = words[i + 1]["word"].strip()
            if text.lower() in ("e", "e-") and nxt.lower().startswith("-mail"):
                merged_text = "e-mel" + nxt[5:]
                out.append({"word": merged_text, "start": w["start"], "end": words[i + 1]["end"]})
                i += 2
                continue
        out.append({"word": text, "start": w["start"], "end": w["end"]})
        i += 1
    return out


def clean_video(key, video):
    merged_words = []
    for si, seg in enumerate(video["segments"]):
        words = merge_hyphenated(seg["words"])
        # Merge multi-word rules
        merge_map = {m[0]: m for m in MERGE_RULES.get(key, [])}
        if si in merge_map:
            _, raw_tuple, merged_word = merge_map[si]
            new_words = []
            i = 0
            while i < len(words):
                if i + len(raw_tuple) <= len(words) and all(
                    words[i + j]["word"].lower().strip(".,!?") == raw_tuple[j] for j in range(len(raw_tuple))
                ):
                    new_words.append({"word": merged_word, "start": words[i]["start"], "end": words[i + len(raw_tuple) - 1]["end"]})
                    i += len(raw_tuple)
                else:
                    new_words.append(words[i])
                    i += 1
            words = new_words

        # Split one-word rules
        split_map = {s[0]: s for s in SPLIT_RULES.get(key, [])}
        if si in split_map:
            _, raw_word, parts = split_map[si]
            new_words = []
            for w in words:
                if w["word"].lower().strip(".,!?") == raw_word:
                    dur = (w["end"] - w["start"]) / len(parts)
                    for pi, p in enumerate(parts):
                        new_words.append({"word": p, "start": round(w["start"] + dur * pi, 3), "end": round(w["start"] + dur * (pi + 1), 3)})
                else:
                    new_words.append(w)
            words = new_words

        for w in words:
            raw = w["word"]
            core = raw.strip(".,!?")
            trailing = raw[len(core):]
            override = WORD_OVERRIDES.get(key, {}).get(raw) or WORD_OVERRIDES.get(key, {}).get(core + trailing)
            if override:
                w["word"] = override
            # Preserve capitalisation for sentence starts where needed
            w["segment"] = si
            merged_words.append(w)

    # Fix a few sentence-initial capitalisations.
    for w in merged_words:
        if w["segment"] in (0, 4, 5, 6, 7, 8, 9, 10, 11) and key == "pengesyor":
            pass
    # Build caption phrases from segment boundaries and punctuation, max 6 words.
    phrases = []
    current = []
    for w in merged_words:
        current.append(w)
        txt = w["word"]
        ends_sentence = bool(re.search(r"[.!?]$", txt))
        has_comma = bool(re.search(r",$", txt))
        if ends_sentence or has_comma or len(current) >= 6:
            if current:
                phrases.append(current)
                current = []
    if current:
        phrases.append(current)

    phrase_objs = []
    for pi, ph in enumerate(phrases):
        start = ph[0]["start"]
        end = ph[-1]["end"]
        # Keep captions visible briefly across short pauses, but never overlap the next phrase.
        next_start = phrases[pi + 1][0]["start"] if pi + 1 < len(phrases) else video["duration"]
        gap_hold = min(0.28, max(0.0, (next_start - end) * 0.6))
        phrase_objs.append({
            "start": round(start, 3),
            "end": round(min(next_start - 0.02, end + gap_hold), 3),
            "words": [{"word": x["word"], "start": x["start"], "end": x["end"]} for x in ph],
        })

    # Group phrase lines into karaoke caption cards (max 10 words, max 4.6s).
    cards = []
    cur = []
    cur_count = 0
    for ph in phrase_objs:
        n = len(ph["words"])
        if cur and (cur_count + n > 10 or ph["start"] - cur[0]["start"] > 4.6 or cur_count >= 7):
            cards.append({"start": cur[0]["start"], "end": ph["start"] - 0.02, "phrases": cur})
            cur = []
            cur_count = 0
        cur.append({"words": ph["words"], "start": ph["start"], "end": ph["end"]})
        cur_count += n
    if cur:
        cards.append({"start": cur[0]["start"], "end": round(min(video["duration"], cur[-1]["end"] + 0.35), 3), "phrases": cur})

    return {
        "voDuration": round(video["duration"], 3),
        "words": [{"word": x["word"], "start": x["start"], "end": x["end"], "segment": x["segment"]} for x in merged_words],
        "phrases": phrase_objs,
        "cards": cards,
    }


data = {}
for key, video in raw.items():
    data[key] = clean_video(key, video)
    print(f"=== {key}: {len(data[key]['words'])} words, {len(data[key]['phrases'])} phrases ===")
    for ph in data[key]["phrases"]:
        print(f"[{ph['start']:6.2f}-{ph['end']:6.2f}] " + " ".join(w["word"] for w in ph["words"]))
    print(f"--- {key} caption cards ({len(data[key]['cards'])}) ---")
    for c in data[key]["cards"]:
        txt = " / ".join(" ".join(w["word"] for w in ph["words"]) for ph in c["phrases"])
        print(f"[{c['start']:6.2f}-{c['end']:6.2f}] {txt}")

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
print("Saved", OUT)
