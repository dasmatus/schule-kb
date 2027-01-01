"""Prečíta úseky komentára modelom Supertonic 3 na tomto počítači. Spúšťa ho hlas.ts.

Na vstupe má JSON {model, nastavenia, dir, useky: [{kod, sha, jazyk, hlas, casti}]}. Každú časť
nahrá zvlášť, takže je presne známe, kedy zaznie. Uloží <sha>.flac a <sha>.json {kod, casy, dlzka}.
"""
import fcntl
import json
import os
import re
import sys

import numpy as np
import soundfile as sf
from supertonic import TTS

d = json.load(sys.stdin)
n = d["nastavenia"]
NAJVIAC = 21  # znakov za sekundu
# Model sa pri prvom spustení sťahuje. Súbežné procesy by si rozbili spoločný dočasný priečinok, preto naň čakajú v rade.
with open(os.path.join(d["dir"], ".model.zamok"), "w") as zamok:
    fcntl.flock(zamok, fcntl.LOCK_EX)
    tts = TTS(model=d["model"], intra_op_num_threads=1, inter_op_num_threads=1)
sr = tts.sample_rate
hlasy = {h: tts.get_voice_style(h) for h in {u["hlas"] for u in d["useky"]}}


def orez(w):
    """Odstráni ticho na okrajoch a hrany zjemní, aby spoje neklikali."""
    kde = np.flatnonzero(np.abs(w) > 0.01)
    if not len(kde):
        raise ValueError("model vrátil ticho")
    w = w[max(0, kde[0] - int(0.03 * sr)): kde[-1] + int(0.08 * sr)].copy()
    r = min(int(0.01 * sr), len(w) // 2)
    w[:r] *= np.linspace(0, 1, r)
    w[-r:] *= np.linspace(1, 0, r)
    return w


def precitaj(text, u):
    text = re.sub("[„“”]", '"', text)  # model nepozná slovenské úvodzovky
    rychlost = n["rychlost"]
    for _ in range(3):
        w, _ = tts.synthesize(text, voice_style=hlasy[u["hlas"]], lang=u["jazyk"], total_steps=n["kroky"], speed=rychlost)
        w = orez(np.asarray(w).ravel())
        tempo = len(text) / max(0.1, len(w) / sr - 0.15)
        if tempo <= NAJVIAC:
            break
        rychlost = max(0.7, rychlost * 0.93 * NAJVIAC / tempo)  # krátke vety model odbije tak rýchlo, že sa nedajú rozoznať
    return w


for u in d["useky"]:
    # Šum modelu je odvodený z odtlačku textu, aby opakované nahrávanie dalo rovnaký zvuk.
    np.random.seed(int(u["sha"][:8], 16))
    kusy, casy, t = [], [], 0
    for i, cast in enumerate(u["casti"]):
        w = precitaj(cast, u)
        if i:
            kusy.append(np.zeros(int(n["pauza"] * sr), np.float32))
            t += len(kusy[-1])
        casy.append(round(t / sr, 3))
        kusy.append(w)
        t += len(w)
    ciel = os.path.join(d["dir"], u["sha"])
    sf.write(ciel + ".flac", np.concatenate(kusy), sr, subtype="PCM_16")
    with open(ciel + ".json", "w") as f:  # až nakoniec: .json znamená hotovú nahrávku
        json.dump({"kod": u["kod"], "casy": casy, "dlzka": round(t / sr, 3)}, f)
    print(u["kod"], u["sha"], flush=True)
