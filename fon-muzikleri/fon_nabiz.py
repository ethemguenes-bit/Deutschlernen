"""Fon B 'Nabız' — heartbeat + dark drone + unresolved string clusters + metallic hits, C minor.
Usage: music_b.py out.wav DUR [hit times...]   (last hit = heartbeat stops there)"""
import sys, wave, numpy as np

SR = 48000; DUR = float(sys.argv[2]); N = int(DUR * SR)
HITS = [float(x) for x in sys.argv[3:]] or [8.05, 9.65, 13.0]
L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(5)


def lp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / fc) ** 4), len(x))


def hp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); r = (f / fc) ** 4; return np.fft.irfft(X * np.sqrt(r / (1 + r)), len(x))


def reverb(x, sec=3.5, wet=0.45, seed=1, bright=4500):
    r = np.random.default_rng(seed); n = int(sec * SR); tt = np.arange(n) / SR
    ir = lp(r.standard_normal(n) * np.exp(-6.9 * tt / sec), bright); ir /= np.sqrt(np.sum(ir ** 2))
    m = len(x) + n - 1; M = 1 << (m - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, M) * np.fft.rfft(ir, M), M)[:m]
    return np.concatenate([x, np.zeros(n - 1)]) * (1 - wet) + y * wet


def place(s, at, g, pan=0.0):
    i = max(0, int(at * SR))
    if i >= N: return
    s = s[:N - i]; L[i:i + len(s)] += s * g * np.sqrt(1 - pan); R[i:i + len(s)] += s * g * np.sqrt(1 + pan)


def hz(m): return 440 * 2 ** ((m - 69) / 12)


def beat(strong=1.0):
    """muffled heartbeat thump: pitch-dropping sine + soft click, lowpassed"""
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = 58 + 45 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    s = (np.sin(ph) + 0.45 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)) * np.exp(-t * 11) * np.minimum(t / 0.004, 1)
    s += 0.15 * rng.standard_normal(n) * np.exp(-t * 90)
    return lp(s, 420) * strong


def strings(ms, dur, att=2.0, rel=2.5, fc=1700):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        for d in (-0.09, -0.03, 0.04, 0.1):
            ph = rng.uniform(0, 6); fm = hz(m) * 2 ** (d / 12)
            vib = 1 + 0.0035 * np.sin(2 * np.pi * (4.6 + rng.uniform(0, 0.8)) * t + ph)
            p = 2 * np.pi * np.cumsum(fm * vib) / SR
            s += sum(np.sin(k * p + ph * k) / k for k in range(1, 9))
    env = np.minimum(t / att, 1) ** 1.5 * np.clip((dur - t) / rel, 0, 1)
    return lp(s * env, fc) / (len(ms) * 8)


def drone(m, dur):
    n = int(dur * SR); t = np.arange(n) / SR; f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2.003 * f * t) + 0.25 * np.sin(2 * np.pi * 3.01 * f * t)
    s *= 1 + 0.25 * np.sin(2 * np.pi * 0.13 * t)                     # slow breathing
    noise = lp(hp(rng.standard_normal(n), 60), 400) * 0.25            # dark rumble
    return (s * 0.6 + noise) * np.minimum(t / 2.5, 1) * np.clip((dur - t) / 2.5, 0, 1)


def metal(f0=98, dur=5.0):
    """cold metallic strike: inharmonic partials + noise burst + sub boom"""
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for r, a, dcy in [(1, 1, 1.2), (2.76, .7, 1.6), (5.40, .5, 2.4), (8.93, .35, 3.4), (13.3, .2, 5), (1.5, .4, 1.0)]:
        s += a * np.sin(2 * np.pi * f0 * r * t + rng.uniform(0, 6)) * np.exp(-t * dcy)
    s += 0.6 * hp(rng.standard_normal(n), 1500) * np.exp(-t * 25)
    boom = np.sin(2 * np.pi * np.cumsum(38 + 50 * np.exp(-t * 9)) / SR) * np.exp(-t * 2.2)
    return (s / 3 + boom * 0.9) * np.minimum(t / 0.002, 1)


stop = HITS[-1]
# ---- drone bed (C)
place(reverb(drone(36, DUR + 1), 4, 0.3), 0, 0.22)
# ---- heartbeat: 60 BPM, accelerating to ~76 toward the end, stops dead at the last hit
t = 0.25; k = 0
while t < stop - 0.2:
    g = 0.55 + 0.45 * min(1, t / stop)
    place(beat(1.0), t, 0.9 * g); place(beat(0.6), t + 0.27, 0.9 * g)
    t += 60 / (60 + 16 * (t / stop) ** 1.5); k += 1
# ---- unresolved string clusters (C minor, b9 rubs)
CH = [(0.0, 4.4, [48, 55, 63, 61]),          # C  G  Eb Db  (Db rub)
      (3.8, 8.6, [44, 51, 55, 62]),          # Ab Eb G  D   (maj7 + #11-ish tension)
      (8.0, stop + 0.3, [41, 47, 56, 60, 61]),  # F  B  Ab C Db (diminished cluster)
      (stop - 0.1, DUR + 0.5, [36, 43, 59, 60])]  # after the hit: C G + B/C semitone, high & thin
for i, (a, b, ms) in enumerate(CH):
    place(reverb(strings(ms, b - a + 2.5, att=1.6 if i else 0.6, fc=1500 if i < 3 else 2600), 3.5, 0.5, seed=i), a, 0.42,
          -0.2 if i % 2 else 0.2)
# high tremolo violins rising from scene 2 to the cut
n = int((stop - 3.8) * SR); tt = np.arange(n) / SR
trem = strings([79, 80], stop - 3.8, att=3.0, rel=0.05, fc=4000) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * tt)) * (tt / tt[-1]) ** 1.6
place(reverb(trem, 3, 0.55, seed=9), 3.8, 0.30, 0.3)
# ---- metallic hits (the last one hardest, with silence carved before it)
for j, h in enumerate(HITS):
    last = j == len(HITS) - 1
    place(reverb(metal(98 if not last else 73, 6), 4.5, 0.5, seed=20 + j, bright=6000), h, 0.55 if last else 0.32, 0.0)

st = np.stack([L, R], 1)
T = np.arange(N) / SR
duck = 1 - 0.75 * np.clip((T - (stop - 0.45)) / 0.15, 0, 1) * np.clip((stop - T) / 0.05, 0, 1)   # breath of silence before the cut
st *= duck[:, None]
st /= np.max(np.abs(st)) / 0.5
st *= (np.minimum(T / 0.15, 1) * np.clip((DUR - T) / 1.8, 0, 1))[:, None]
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok")
