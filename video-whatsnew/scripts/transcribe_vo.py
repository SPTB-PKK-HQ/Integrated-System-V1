import json
import os
import sys
from faster_whisper import WhisperModel

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VO_DIR = os.path.join(ROOT, "public", "vo")
OUT = os.path.join(ROOT, "scripts", "vo-transcript.json")
MODEL = os.environ.get("WHISPER_MODEL", "medium")

model = WhisperModel(MODEL, device="cpu", compute_type="int8")
files = {
    "pengesyor": "pengesyor.wav",
    "pelulus": "pelulus.wav",
    "pka": "pka.wav",
}
result = {}
for key, filename in files.items():
    path = os.path.join(VO_DIR, filename)
    segments, info = model.transcribe(
        path,
        language="ms",
        task="transcribe",
        beam_size=5,
        vad_filter=True,
        vad_parameters={"min_silence_duration_ms": 350},
        word_timestamps=True,
        condition_on_previous_text=True,
    )
    seg_list = []
    for seg in segments:
        words = []
        for w in (seg.words or []):
            words.append({"word": w.word, "start": round(w.start, 3), "end": round(w.end, 3), "prob": round(w.probability, 3)})
        seg_list.append({
            "start": round(seg.start, 3),
            "end": round(seg.end, 3),
            "text": seg.text.strip(),
            "words": words,
        })
    result[key] = {"duration": info.duration, "language": info.language, "segments": seg_list}
    print(f"=== {key} ({info.duration:.2f}s) ===")
    for seg in seg_list:
        print(f"[{seg['start']:6.2f} - {seg['end']:6.2f}] {seg['text']}")

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(result, f, ensure_ascii=False, indent=2)
print("Saved", OUT)
