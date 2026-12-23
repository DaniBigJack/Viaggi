"""Tema musicale del Libro delle saghe: composto e sintetizzato da zero (nessun campione, nessun diritto di terzi).
  nord  — Norvegia e Islanda: bordone di quinta, arpa/lira, flauto di legno, tamburo a cornice, vento (re dorico, 64 bpm)
  sud   — Croazia: mandolino, chitarra, fisarmonica, onde del mare (sol maggiore, 84 bpm)
  animali — pannello Gli animali: kalimba, basso pizzicato, fischio, legnetti (sol maggiore, 96 bpm, un minuto)
Uso: python3 tools/musica-saga.py nord|sud|animali out.wav   (poi ffmpeg per .m4a e .webm)
Il brano è un anello: la coda del riverbero si somma all'inizio, così il loop non ha stacchi."""
import sys, numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

SR = 44100
rng = np.random.default_rng(7)
mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)

def env_adsr(n, a, d, s, r, sr=SR):
    a, d, r = int(a * sr), int(d * sr), int(r * sr)
    e = np.full(n, s, dtype=np.float32)
    a = min(a, n); e[:a] = np.linspace(0, 1, a, endpoint=False) if a else e[:a]
    dd = min(d, n - a); e[a:a + dd] = np.linspace(1, s, dd, endpoint=False) if dd else e[a:a + dd]
    rr = min(r, n); e[n - rr:] *= np.linspace(1, 0, rr) if rr else 1
    return e

def harp(f, dur, amp=1.0, bright=1.0, inharm=.0004):
    """corda pizzicata: armoniche che si spengono prima in alto (arpa, lira, chitarra)"""
    n = int((dur + 2.5) * SR); t = np.arange(n) / SR; y = np.zeros(n, np.float32)
    for k in range(1, 14):
        fk = f * k * np.sqrt(1 + inharm * k * k)
        if fk > SR / 2.2: break
        a = (1 / k ** (1.25 / bright)) * (0.55 if k % 2 == 0 else 1.0)
        dec = (1.4 + .5 * k * k / bright) / max(.6, dur) ** .2
        y += a * np.exp(-t * dec) * np.sin(2 * np.pi * fk * t + rng.random() * 6.28)
    y *= np.minimum(1, t / .004)                                 # attacco del plettro
    damp = np.ones(n); cut = int(dur * SR) + int(.35 * SR)       # la nota si smorza dopo la durata
    if cut < n: damp[cut:] = np.exp(-np.arange(n - cut) / (SR * .25))
    return (y * damp * amp).astype(np.float32)

def flute(f, dur, amp=1.0):
    """flauto di legno: fondamentale, poche armoniche, soffio e vibrato che arriva dopo l'attacco"""
    n = int((dur + .5) * SR); t = np.arange(n) / SR
    vib = 1 + .005 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / .6)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    y = np.sin(ph) + .22 * np.sin(2 * ph) + .08 * np.sin(3 * ph) + .03 * np.sin(4 * ph)
    breath = sosfilt(butter(2, [f * .9, f * 2.2], 'band', fs=SR, output='sos'), rng.standard_normal(n)) * .035 * np.exp(-t * 3)
    e = env_adsr(n, .12, .25, .8, .35)
    return ((y + breath) * e * amp).astype(np.float32)

def reed(freqs, dur, amp=1.0):
    """fisarmonica: due ance leggermente stonate tra loro (il tipico battimento)"""
    n = int((dur + .4) * SR); t = np.arange(n) / SR; y = np.zeros(n, np.float32)
    for f in freqs:
        for det in (1.0, 1.0045):
            ph = 2 * np.pi * f * det * t
            y += sum((1 / k) * np.sin(k * ph) * (.8 if k % 2 == 0 else 1) for k in range(1, 9))
    y = sosfilt(butter(2, 3200, 'low', fs=SR, output='sos'), y)
    return (y * env_adsr(n, .08, .2, .85, .3) * amp / len(freqs)).astype(np.float32)

def drone(freqs, n, amp=1.0):
    """bordone d'archi: dente di sega filtrato, che respira lentamente"""
    t = np.arange(n) / SR; y = np.zeros(n)
    for f in freqs:
        for det in (.998, 1.0, 1.003):
            ph = 2 * np.pi * f * det * t + rng.random() * 6
            y += sum(((-1) ** (k + 1)) / k * np.sin(k * ph) for k in range(1, 16))
    y = sosfilt(butter(2, 900, 'low', fs=SR, output='sos'), y)
    breath = .75 + .25 * np.sin(2 * np.pi * t / 7.5)
    return (y * breath * amp / len(freqs) / 3).astype(np.float32)

def drum(amp=1.0, f0=70):
    n = int(.9 * SR); t = np.arange(n) / SR
    body = np.sin(2 * np.pi * (f0 * t + 40 * (1 - np.exp(-t * 30)) / 30)) * np.exp(-t * 6)
    skin = sosfilt(butter(2, [150, 900], 'band', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-t * 40) * .2
    return ((body + skin) * amp).astype(np.float32)

def shaker(amp=1.0):
    n = int(.12 * SR); t = np.arange(n) / SR
    return (sosfilt(butter(2, 5000, 'high', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-t * 45) * amp).astype(np.float32)

def noise_bed(n, kind):
    """vento (nord) oppure onde che arrivano e si ritirano (sud)"""
    t = np.arange(n) / SR; w = np.cumsum(rng.standard_normal(n)); w -= sosfilt(butter(1, .5, 'low', fs=SR, output='sos'), w)
    w /= np.abs(w).max() + 1e-9
    if kind == 'nord':
        w = sosfilt(butter(2, [180, 1100], 'band', fs=SR, output='sos'), rng.standard_normal(n))
        return (w * (.45 + .55 * (np.sin(2 * np.pi * t / 11) * .5 + .5) ** 2)).astype(np.float32)
    w = sosfilt(butter(2, [200, 1800], 'band', fs=SR, output='sos'), rng.standard_normal(n))
    wave = np.clip(np.sin(2 * np.pi * t / 7.3), 0, 1) ** 2.5
    return (w * (.15 + .85 * wave)).astype(np.float32)

def reverb(x, secs=2.8, wet=.32):
    n = int(secs * SR); t = np.arange(n) / SR
    out = []
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-t * 6.9 / secs)
        ir = sosfilt(butter(1, 5200, 'low', fs=SR, output='sos'), ir); ir[:int(.012 * SR)] *= np.linspace(0, 1, int(.012 * SR))
        ir /= np.sqrt((ir ** 2).sum())
        out.append(fftconvolve(x[ch], ir)[: len(x[ch]) + n] * wet)
    dry = np.pad(x, ((0, 0), (0, n))); wetp = np.zeros_like(dry)
    for ch in range(2): m = min(len(out[ch]), dry.shape[1]); wetp[ch, :m] = out[ch][:m]
    return dry * (1 - wet * .4) + wetp

class Mix:
    def __init__(s, secs): s.L = int(secs * SR); s.buf = np.zeros((2, s.L + 6 * SR), np.float32)
    def add(s, sig, at, pan=0.0, gain=1.0):
        i = int(at * SR); j = min(len(s.buf[0]), i + len(sig)); sig = sig[: j - i]
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        s.buf[0, i:j] += sig * l * gain * 1.41; s.buf[1, i:j] += sig * r * gain * 1.41

def chord(root, q):   # triade: radice MIDI, 'm' minore / 'M' maggiore
    return [root, root + (3 if q == 'm' else 4), root + 7]

def nord():
    bpm = 64; B = 60 / bpm; bar = 4 * B; bars = 16; L = bars * bar; M = Mix(L)
    prog = [(50, 'm'), (50, 'm'), (50, 'm'), (48, 'M'), (50, 'm'), (45, 'm'), (50, 'm'), (48, 'M'), (43, 'M'), (50, 'm'), (50, 'm'), (48, 'M'), (50, 'm'), (45, 'm'), (50, 'm'), (50, 'm')]
    # arpa: arpeggi in crome, più fitti nelle parti centrali
    for b, (r, q) in enumerate(prog):
        c = chord(r, q); pat = [c[0], c[2], c[0] + 12, c[1] + 12, c[2] + 12, c[0] + 12, c[2], c[1] + 12]
        dens = 4 if b < 2 or b >= 14 else 8
        for i in range(dens):
            step = 8 // dens; note = pat[i * step]
            M.add(harp(mtof(note), B * step / 2 * 1.6, .16 if dens == 8 else .2, bright=.9), b * bar + i * step * B / 2, pan=-.25 + .5 * (i % 2), gain=1)
    # melodia (in battiti): A all'arpa, B al flauto, A' al flauto con l'arpa un'ottava sopra
    A = [(69, 1), (74, 1), (72, .5), (69, .5), (67, 1), (65, 1.5), (67, .5), (69, 2), (69, 1), (74, 1), (76, .5), (77, .5), (76, 1), (74, 3), (72, 1)]
    Bm = [(74, 2), (72, 1), (69, 1), (67, 1.5), (69, .5), (65, 2), (64, 1), (65, 1), (67, 1), (69, 1), (62, 4)]
    def play(seq, start_bar, inst, oct=0, gain=1.0, pan=0.0):
        t = start_bar * bar
        for m, d in seq:
            f = mtof(m + oct)
            sig = harp(f, d * B, .5, bright=1.3) if inst == 'harp' else flute(f, d * B * .97, .42)
            M.add(sig, t, pan=pan, gain=gain); t += d * B
    play(A, 2, 'harp', gain=1.0, pan=.15)
    play(Bm, 6, 'flute', gain=1.0, pan=-.1)
    play(A, 10, 'flute', gain=.95, pan=-.1)
    play(A, 10, 'harp', oct=12, gain=.45, pan=.3)
    for i, m in enumerate([74, 69, 65, 62]): M.add(harp(mtof(m), 2.2, .45, bright=1.2), 14 * bar + i * B * 2, pan=.1)
    # tamburo a cornice nelle parti centrali
    for b in range(6, 14):
        M.add(drum(.55), b * bar, pan=0); M.add(drum(.25, 80), b * bar + 2 * B, pan=0); M.add(drum(.14, 90), b * bar + 3.5 * B, pan=.1)
    n = len(M.buf[0])
    d = drone([mtof(38), mtof(45), mtof(50)], n, .22); M.buf[0] += d; M.buf[1] += d * .97
    w = noise_bed(n, 'nord') * .035; M.buf[0] += w; M.buf[1] += np.roll(w, 900)
    return M

def sud():
    bpm = 84; B = 60 / bpm; bar = 4 * B; bars = 16; L = bars * bar; M = Mix(L)
    prog = [(55, 'M'), (48, 'M'), (50, 'M'), (55, 'M'), (52, 'm'), (48, 'M'), (50, 'M'), (55, 'M')] * 2
    for b, (r, q) in enumerate(prog):   # chitarra: arpeggio in crome
        c = chord(r - 12 if r > 50 else r, q); pat = [c[0], c[2], c[1] + 12, c[2], c[0] + 12, c[2], c[1] + 12, c[2]]
        for i, note in enumerate(pat): M.add(harp(mtof(note), B * .7, .17, bright=.8, inharm=.0002), b * bar + i * B / 2, pan=-.35)
        if b >= 8: M.add(reed([mtof(x) for x in chord(r, q)], bar * .96, .10), b * bar, pan=.3)   # fisarmonica nella seconda metà
    mel = [(71, 1), (74, 1), (79, 1), (78, .5), (76, .5), (76, 2), (74, 1), (72, 1), (74, 1), (69, 1), (71, 1), (72, 1), (71, 3), (0, 1),
           (67, 1), (71, 1), (76, 1.5), (74, .5), (72, 1), (76, 1), (79, 2), (78, 1), (76, 1), (74, 1), (72, 1), (71, 2), (67, 2)]
    def mandolin(seq, start_bar, gain, oct=0):
        t = start_bar * bar
        for m, d in seq:
            if m:
                f = mtof(m + oct)
                if d >= 1.5:   # note lunghe: il tremolo del mandolino
                    k = int(d * 4)
                    for j in range(k): M.add(harp(f, B / 4 * 1.2, .22 * (1 - .25 * (j % 2)), bright=1.6, inharm=.0001), t + j * B / 4, pan=.2, gain=gain)
                else:
                    M.add(harp(f, d * B, .38, bright=1.6, inharm=.0001), t, pan=.2, gain=gain)
            t += d * B
    mandolin(mel, 0, 1.0)
    mandolin(mel, 8, .85)
    t = 8 * bar
    for m, d in mel:   # seconda metà: la fisarmonica canta la melodia un'ottava sotto
        if m: M.add(reed([mtof(m - 12)], d * B * .95, .16), t, pan=-.15)
        t += d * B
    for b in range(4, 16):   # tamburello leggero
        for i in range(8): M.add(shaker(.022 if i % 2 else .04), b * bar + i * B / 2, pan=.4)
    n = len(M.buf[0]); w = noise_bed(n, 'sud') * .03; M.buf[0] += w; M.buf[1] += np.roll(w, 1400)
    return M

def kalimba(f, dur, amp=1.0):
    """lamella di metallo su legno: fondamentale rotonda, un tintinnio che svanisce subito, il colpo del pollice"""
    n = int(1.9 * SR); t = np.arange(n) / SR
    y = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.1) + .16 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6)
    y += .13 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t * 24) * (5.4 * f < SR / 2.2)
    y += sosfilt(butter(2, [200, 900], 'band', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-t * 70) * .12
    e = np.minimum(1, t / .003); k = int((dur + .5) * SR)
    if k < n: e[k:] *= np.exp(-np.arange(n - k) / (SR * .2))
    e[-400:] *= np.linspace(1, 0, 400)
    return (y * e * amp).astype(np.float32)

def legnetto(f=900, amp=1.0):
    n = int(.12 * SR); t = np.arange(n) / SR
    return ((np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 60) * np.minimum(1, t / .001) * amp).astype(np.float32)

def animali():
    bpm = 96; B = 60 / bpm; bar = 4 * B; bars = 24; L = bars * bar; M = Mix(L)
    PA = [(43, 'M'), (40, 'm'), (48, 'M'), (38, 'M'), (43, 'M'), (40, 'm'), (45, 'm'), (43, 'M')]
    PB = [(40, 'm'), (47, 'm'), (48, 'M'), (43, 'M'), (40, 'm'), (47, 'm'), (45, 'm'), (38, 'M')]
    prog = PA + PB + PA
    for b, (r, q) in enumerate(prog):
        lo = r if r >= 40 else r + 12
        for at, m, a in ((0, r, .5), (1.5, r + 7, .3), (2.5, r, .36)): M.add(harp(mtof(m if m >= 38 else m + 12), B * .5, a, bright=.7), b * bar + at * B)
        c = [x + 12 for x in chord(lo, q)]                       # accordi in levare, piano
        for at in (1, 3):
            for j, m in enumerate(c): M.add(kalimba(mtof(m), B * .4, .085), b * bar + at * B + j * .012, pan=-.35 + .2 * j)
    A = [(74, .5), (0, .5), (71, .5), (67, 1), (69, .5), (71, 1), (76, .5), (0, .5), (74, .5), (71, 1.5), (0, 1), (72, .5), (76, .5), (79, 1), (76, .5), (74, .5), (72, 1), (74, 1.5), (69, .5), (0, 2),
         (74, .5), (0, .5), (71, .5), (67, 1), (69, .5), (71, 1), (76, .5), (0, .5), (79, .5), (76, 1.5), (0, 1), (76, .5), (74, .5), (72, 1), (74, .5), (72, .5), (69, 1), (67, 2), (0, 2)]
    F = [(71, 2), (74, 1), (76, 1), (78, 1.5), (74, .5), (71, 2), (76, 2), (74, 1), (72, 1), (71, 3), (0, 1), (71, 1), (74, 1), (76, 1), (79, 1), (78, 1.5), (76, .5), (74, 2), (72, 1), (76, 1), (74, 1), (72, 1), (69, 2), (74, 2)]
    assert sum(d for _, d in A) == 32 and sum(d for _, d in F) == 32
    def play(seq, start, fn, pan, oct=0):
        t = start * bar
        for i, (m, d) in enumerate(seq):
            if m: M.add(fn(mtof(m + oct), d * B), t + (.006 * ((i * 7) % 3)), pan=pan)
            t += d * B
    play(A, 0, lambda f, d: kalimba(f, d, .42), .12)
    play(F, 8, lambda f, d: flute(f, d * .95, .15), -.12)
    for b in range(8, 16):                                        # sotto il fischio la kalimba fa le crome
        r, q = prog[b]; c = [x + 24 for x in chord(r if r >= 40 else r + 12, q)]; c = [x if x < 80 else x - 12 for x in c]
        for i, k in enumerate((0, 1, 2, 1, 0, 2, 1, 2)): M.add(kalimba(mtof(c[k]), B * .5, .11 if i % 4 else .15), b * bar + i * B / 2, pan=.35 - .1 * (i % 3))
    play(A, 16, lambda f, d: kalimba(f, d, .4), .12)
    play(A, 16, lambda f, d: kalimba(f, d, .09), .4, 12)
    for b in range(bars):
        for at, f, a in ((1.5, 880, .05), (3, 660, .06)): M.add(legnetto(f, a), b * bar + at * B, pan=.45 if f > 800 else -.45)
        if b >= 4:
            for i in range(8): M.add(shaker(.012 if i % 2 else .022), b * bar + i * B / 2, pan=.3)
    return M

kind = sys.argv[1]; out = sys.argv[2]
M = {'nord': nord, 'sud': sud, 'animali': animali}[kind]()
y = reverb(M.buf, *{'nord': (3.2, .34), 'sud': (2.0, .24), 'animali': (1.5, .2)}[kind])
L = M.L; tail = y[:, L:]; y = y[:, :L].copy(); k = min(L, tail.shape[1]); y[:, :k] += tail[:, :k]   # anello senza stacchi
y /= np.abs(y).max() * 1.12
import wave
with wave.open(out, 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
    f.writeframes((np.clip(y.T, -1, 1) * 32767).astype('<i2').tobytes())
print(kind, round(L / SR, 1), 's', 'peak', round(float(np.abs(y).max()), 3), 'rms', round(float(np.sqrt((y ** 2).mean())), 3))
