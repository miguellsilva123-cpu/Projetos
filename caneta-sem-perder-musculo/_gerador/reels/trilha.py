"""Trilha original e sintetizada (sem direitos de terceiros) para os Reels.
Uso: python3 trilha.py <duracao_s> <saida.wav> [tempos de impacto separados por vírgula]"""
import sys
import wave

import numpy as np

SR = 44100
BPM = 96
BEAT = 60 / BPM


def env(n, a, r):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def kick(dur=0.45, f0=110, f1=42, vol=0.9):
    t = np.arange(int(dur * SR)) / SR
    f = f1 + (f0 - f1) * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return vol * np.sin(ph) * np.exp(-t * 7)


def boom(dur=1.4):
    t = np.arange(int(dur * SR)) / SR
    f = 34 + 36 * np.exp(-t * 6)
    ph = 2 * np.pi * np.cumsum(f) / SR
    rng = np.random.default_rng(3)
    ruido = rng.standard_normal(len(t)) * np.exp(-t * 18) * 0.25
    return (np.sin(ph) * np.exp(-t * 2.6) + ruido) * 0.8


def hp_noise(n, seed, alpha=0.85):
    rng = np.random.default_rng(seed)
    x = rng.standard_normal(n)
    y = np.empty_like(x)
    prev_x = prev_y = 0.0
    for i in range(n):  # passa-altas de um polo
        prev_y = alpha * (prev_y + x[i] - prev_x)
        prev_x = x[i]
        y[i] = prev_y
    return y


def clap(dur=0.22):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return hp_noise(n, 7, 0.7) * np.exp(-t * 22) * 0.35


def hat(dur=0.05):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return hp_noise(n, 11, 0.97) * np.exp(-t * 90) * 0.12


def tom(freq, dur, vol):
    t = np.arange(int(dur * SR)) / SR
    x = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2 * t)
    return vol * np.tanh(1.6 * x) * env(len(t), 0.01, min(0.15, dur / 2))


def pad(freqs, dur, vol=0.05):
    t = np.arange(int(dur * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.004 * t) for f in freqs)
    return vol * x * env(len(t), 0.6, 0.6)


def add(buf, sig, at):
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i]


def gerar(dur, impactos):
    buf = np.zeros(int(dur * SR) + SR)
    # Am - F - C - G, 1 compasso cada
    acordes = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 261.63, 329.63], [196.0, 246.94, 293.66]]
    baixos = [55.0, 43.65, 65.41, 49.0]
    compasso = 4 * BEAT
    n_comp = int(dur / compasso) + 1
    for c in range(n_comp):
        t0 = c * compasso
        add(buf, pad(acordes[c % 4], compasso + 0.3), t0)
        if t0 < 1.2:  # intro só com pad
            continue
        add(buf, tom(baixos[c % 4], BEAT * 1.5, 0.28), t0)
        add(buf, tom(baixos[c % 4], BEAT * 0.9, 0.22), t0 + BEAT * 2.5)
        for b in range(4):
            tb = t0 + b * BEAT
            if b in (0, 2):
                add(buf, kick(), tb)
            if b == 2 and c % 2 == 1:
                add(buf, kick(vol=0.6), tb + BEAT * 0.75)
            if b in (1, 3):
                add(buf, clap(), tb)
            add(buf, hat(), tb + BEAT / 2)
            add(buf, hat() * 0.6, tb)
    for t in impactos:
        add(buf, boom(), t)
    buf = buf[: int(dur * SR)]
    # fade de saída e limitador suave
    buf *= env(len(buf), 0.02, 1.2)
    buf = np.tanh(buf * 1.4)
    buf = buf / np.max(np.abs(buf)) * 0.89
    return buf


if __name__ == "__main__":
    dur = float(sys.argv[1])
    out = sys.argv[2]
    imp = [float(x) for x in sys.argv[3].split(",")] if len(sys.argv) > 3 and sys.argv[3] else [0.0]
    x = gerar(dur, imp)
    pcm = (x * 32767).astype(np.int16)
    estereo = np.column_stack([pcm, pcm]).ravel()
    with wave.open(out, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(estereo.tobytes())
    print("WAV", out, f"{dur}s")
