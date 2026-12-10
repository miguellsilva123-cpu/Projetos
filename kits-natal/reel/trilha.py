"""Gera a trilha do reel: "Jingle Bells" (James Lord Pierpont, 1857, domínio público)
em sininhos, baixo, acordes suaves e guizos. Tudo sintetizado aqui, sem gravação de terceiros.
Uso: python3 trilha.py saida.wav
"""
import sys
import wave

import numpy as np

SR = 44100
BPM = 138
BEAT = 60 / BPM

NOTA = {'G3': 196.00, 'A3': 220.00, 'B3': 246.94, 'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F#4': 369.99,
        'G4': 392.00, 'A4': 440.00, 'B4': 493.88, 'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'G2': 98.00,
        'A2': 110.00, 'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F#3': 185.00}

refrao_a = [('B4', 1), ('B4', 1), ('B4', 2), ('B4', 1), ('B4', 1), ('B4', 2),
            ('B4', 1), ('D5', 1), ('G4', 1.5), ('A4', .5), ('B4', 4)]
meio_1 = [('C5', 1), ('C5', 1), ('C5', 1.5), ('C5', .5), ('C5', 1), ('B4', 1), ('B4', 1), ('B4', .5), ('B4', .5),
          ('B4', 1), ('A4', 1), ('A4', 1), ('B4', 1), ('A4', 2), ('D5', 2)]
meio_2 = [('C5', 1), ('C5', 1), ('C5', 1.5), ('C5', .5), ('C5', 1), ('B4', 1), ('B4', 1), ('B4', .5), ('B4', .5),
          ('D5', 1), ('D5', 1), ('C5', 1), ('A4', 1), ('G4', 4)]
melodia = refrao_a + meio_1 + refrao_a + meio_2

# um acorde por compasso (4 tempos)
ACORDES = {'G': ['G3', 'B3', 'D4'], 'C': ['C4', 'E4', 'G4'], 'A7': ['A3', 'C4', 'E4'], 'D7': ['F#3', 'A3', 'D4']}
BAIXO = {'G': 'G2', 'C': 'C3', 'A7': 'A2', 'D7': 'D3'}
compassos = ['G', 'G', 'G', 'G', 'C', 'G', 'A7', 'D7', 'G', 'G', 'G', 'G', 'C', 'G', 'D7', 'G']

total = sum(d for _, d in melodia) * BEAT
n = int((total + 1.5) * SR)
mix = np.zeros(n)


def sino(f, dur):
    t = np.arange(int(dur * SR)) / SR
    parciais = [(1, 1.0, 2.2), (2.0, .45, 3.5), (3.0, .2, 5.0), (4.07, .12, 7.0)]
    s = sum(a * np.exp(-t * dec) * np.sin(2 * np.pi * f * k * t) for k, a, dec in parciais)
    ataque = np.minimum(1, t / .004)
    return s * ataque


def pad(fs, dur):
    t = np.arange(int(dur * SR)) / SR
    env = np.minimum(1, t / .25) * np.minimum(1, (dur - t) / .3).clip(0)
    s = sum(np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t) for f in fs)
    return s * env


def baixo(f, dur):
    t = np.arange(int(dur * SR)) / SR
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 2.5) * np.minimum(1, t / .01)


def add(sig, start, ganho):
    i = int(start * SR)
    j = min(n, i + len(sig))
    mix[i:j] += sig[: j - i] * ganho


# melodia
t = 0.0
for nota, d in melodia:
    add(sino(NOTA[nota], max(d * BEAT, .9) + 1.2), t, .32)
    add(sino(NOTA[nota] * 2, 1.0), t, .06)  # brilho uma oitava acima
    t += d * BEAT

# acordes e baixo
for c, nome in enumerate(compassos):
    ini = c * 4 * BEAT
    add(pad([NOTA[x] for x in ACORDES[nome]], 4 * BEAT), ini, .045)
    for b in (0, 2):
        add(baixo(NOTA[BAIXO[nome]], 1.6 * BEAT), ini + b * BEAT, .30)

# guizos (sleigh bells) nas colcheias, mais fortes no contratempo
rng = np.random.default_rng(7)
k = 0
while k * BEAT / 2 < total:
    dur = .09
    tt = np.arange(int(dur * SR)) / SR
    ruido = rng.standard_normal(len(tt))
    ruido = np.diff(ruido, prepend=0)  # tira os graves
    env = np.exp(-tt * 45)
    add(ruido * env, k * BEAT / 2, .05 if k % 2 == 0 else .085)
    k += 1

# fade de saída e normalização
fim = int(total * SR)
mix[fim:] *= np.linspace(1, 0, n - fim)
mix /= np.max(np.abs(mix)) * 1.12
estereo = np.stack([mix, mix], axis=1)
pcm = (estereo * 32767).astype(np.int16)
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(f'{total:.1f} s')
