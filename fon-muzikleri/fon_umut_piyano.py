"""Original cinematic piano + string pad, ~84 BPM, C major (Cadd9 - Am7 - Fmaj7 - Gsus4/G). Usage: music3.py out.wav DUR"""
import sys, wave, numpy as np

SR = 48000; DUR = float(sys.argv[2]); N = int(DUR * SR)
BPM = 84; BEAT = 60 / BPM; BAR = 4 * BEAT
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(11)


def lp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / fc) ** 4), len(x))


def reverb(x, sec=3.2, wet=0.42, seed=1):
    r = np.random.default_rng(seed); n = int(sec * SR); tt = np.arange(n) / SR
    ir = lp(r.standard_normal(n) * np.exp(-6.9 * tt / sec), 5000); ir /= np.sqrt(np.sum(ir ** 2))
    m = len(x) + n - 1; M = 1 << (m - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, M) * np.fft.rfft(ir, M), M)[:m]
    return np.concatenate([x, np.zeros(n - 1)]) * (1 - wet) + y * wet


def place(s, at, g, pan=0.0):
    i = max(0, int(at * SR))
    if i >= N: return
    s = s[:N - i]
    L[i:i + len(s)] += s * g * np.sqrt(1 - pan); R[i:i + len(s)] += s * g * np.sqrt(1 + pan)


def hz(m): return 440 * 2 ** ((m - 69) / 12)


def felt_piano(m, dur=3.0, vel=1.0):
    """soft 'felt' piano: few inharmonic partials, slow-ish attack, darker with low velocity"""
    f = hz(m); n = int(dur * SR); t = np.arange(n) / SR
    B = 0.0004; s = np.zeros(n)
    for k in range(1, 8):
        fk = f * k * np.sqrt(1 + B * k * k)
        s += np.sin(2 * np.pi * fk * t + rng.uniform(0, 6)) * np.exp(-t * (0.9 + 0.55 * k)) / k ** (1.6 - 0.3 * vel)
    att = np.minimum(t / 0.012, 1)
    s = s * att * (1 + 0.25 * np.exp(-t * 18))          # small hammer bloom
    s += 0.02 * rng.standard_normal(n) * np.exp(-t * 60)   # felt thump
    return lp(s, 3500 + 3000 * vel) / 3


def pad(ms, dur, att=1.4, rel=1.8):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        f = hz(m)
        for d in (-0.07, 0.0, 0.06):                     # ensemble detune
            ph = rng.uniform(0, 6); fm = f * 2 ** (d / 12)
            saw = sum(np.sin(2 * np.pi * fm * k * t + ph * k) / k for k in range(1, 7))
            s += saw * (1 + 0.004 * np.sin(2 * np.pi * 5.2 * t + ph))
    env = np.minimum(t / att, 1) * np.clip((dur - t) / rel, 0, 1)
    return lp(s * env, 2800) / (len(ms) * 6)


def bass(m, dur):
    n = int(dur * SR); t = np.arange(n) / SR; f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.1 * np.sin(2 * np.pi * 3 * f * t)
    return s * np.minimum(t / 0.25, 1) * np.clip((dur - t) / 0.8, 0, 1) * 0.5


# chord: (bass midi, pad notes, arpeggio notes)
CH = [(36, [55, 60, 62, 64], [60, 67, 74, 76, 79, 76, 74, 67]),          # Cadd9
      (45, [57, 60, 64, 67], [57, 64, 67, 72, 76, 72, 67, 64]),          # Am7
      (41, [57, 60, 64, 65], [53, 60, 64, 69, 72, 69, 64, 60]),          # Fmaj7
      (43, [55, 60, 62, 67], [55, 62, 67, 72, 74, 72, 67, 62])]          # Gsus4 -> resolves on the 'B' below
mus = np.zeros(N)
bars = int(np.ceil(DUR / BAR))
for b in range(bars):
    at = b * BAR; bm, pn, arp = CH[b % 4]
    place(reverb(bass(bm, BAR + 0.6), 2.5, 0.3), at, 0.17)
    place(reverb(pad(pn, BAR + 1.6)), at, 0.16, -0.25 if b % 2 else 0.25)
    # felt-piano broken chord in 8ths, gentle velocity shape
    for k, m in enumerate(arp):
        vel = 0.55 + 0.25 * np.sin(np.pi * k / 7)
        place(reverb(felt_piano(m, 2.6, vel), 3.0, 0.45, seed=k), at + k * BEAT / 2 + rng.uniform(-0.008, 0.008),
              0.26 * vel, -0.35 + 0.1 * k)
    if b % 4 == 3:                                       # Gsus4 -> G (B natural) on beat 3
        place(reverb(felt_piano(71, 2.2, 0.7), 3.0, 0.45), at + 2 * BEAT, 0.12, 0.2)
# high soft melody bell every two bars
for b in range(0, bars, 2):
    place(reverb(felt_piano(84 if (b // 2) % 2 == 0 else 81, 3.5, 0.5), 3.5, 0.55), b * BAR + BEAT * 0.02, 0.12, 0.3)

st = np.stack([L, R], 1); st /= np.max(np.abs(st)) / 0.5
T = np.arange(N) / SR
st *= (np.minimum(T / 0.4, 1) * np.clip((DUR - T) / 2.0, 0, 1))[:, None]
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok")
