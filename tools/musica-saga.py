"""Tema musicale del Libro delle saghe: composto e sintetizzato da zero (nessun campione, nessun diritto di terzi).
  nord  — Norvegia e Islanda: bordone di quinta, arpa/lira, flauto di legno, tamburo a cornice, vento (re dorico, 64 bpm)
  sud   — Croazia: mandolino, chitarra, fisarmonica, onde del mare (sol maggiore, 84 bpm)
  Per Gli animali, tre brani adulti tra cui scegliere (la prima versione, con la kalimba, a Daniele sembrava infantile):
  notte  — pianoforte col feltro e archi lontani (si minore, 63 bpm)
  terra  — archi bassi in ostinato e tamburi lontani, da documentario (re minore, 76 bpm)
  strada — chitarra acustica, piano, archi leggeri (re maggiore, 92 bpm)
Uso: python3 tools/musica-saga.py nord|sud|notte|terra|strada out.wav   (poi ffmpeg per .m4a e .webm)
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

def piano(f, dur, amp=1.0, soft=1.0):
    """pianoforte col feltro: tre corde appena stonate, armoniche che si spengono in fretta, il rumore morbido del martelletto"""
    n = int((dur + 3.2) * SR); t = np.arange(n) / SR; y = np.zeros(n)
    B0 = .00035
    for k in range(1, 11):
        fk = f * k * np.sqrt(1 + B0 * k * k)
        if fk > 6500: break
        a = np.exp(-(k - 1) * (.75 + f / 900) * soft) * (1 if k != 7 else .3)
        d1, d2 = (1.1 + .45 * k) * (f / 262) ** .45, (.28 + .16 * k) * (f / 262) ** .45
        dec = .62 * np.exp(-t * d1 * 1.6) + .38 * np.exp(-t * d2)
        for det in (.9996, 1.0, 1.0005): y += a / 3 * dec * np.sin(2 * np.pi * fk * det * t + rng.random() * .8)
    knock = sosfilt(butter(2, [90, 520], 'band', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-t * 55) * .10
    y = (y + knock) * np.minimum(1, t / .007)
    cut = int(dur * SR)
    if cut < n: y[cut:] *= np.exp(-np.arange(n - cut) / (SR * .55))
    y[-800:] *= np.linspace(1, 0, 800)
    return (y * amp).astype(np.float32)

def archi(f, dur, amp=1.0, att=1.4, rel=1.8, cut=1500):
    """sezione d'archi: cinque dente di sega stonati tra loro, ciascuno col suo vibrato, filtrati"""
    n = int((dur + rel) * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for _ in range(5):
        det = 1 + rng.uniform(-.0035, .0035); vr = rng.uniform(4.6, 5.6)
        ph = 2 * np.pi * np.cumsum(f * det * (1 + .003 * np.sin(2 * np.pi * vr * t + rng.random() * 6) * np.minimum(1, t / 1.2))) / SR + rng.random() * 6
        K = max(2, min(14, int(4500 / f)))
        for k in range(1, K + 1): y += np.sin(k * ph) / k
    y = sosfilt(butter(2, min(cut, 6000), 'low', fs=SR, output='sos'), y)
    e = np.minimum(1, t / att) ** 1.5; r = int(rel * SR); e[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)) ** 2
    return (y * e * amp / 5).astype(np.float32)

def chitarra(f, dur, amp=1.0):
    """corda di chitarra (Karplus-Strong) con la cassa"""
    from scipy.signal import lfilter
    n = int((dur + 2.2) * SR); N = SR / f - .5; Ni = int(N); fr = N - Ni
    ex = np.zeros(n); b = rng.uniform(-1, 1, Ni); b = sosfilt(butter(1, 2600, 'low', fs=SR, output='sos'), b)
    q = max(1, int(Ni * .22)); b = b - np.roll(b, q); ex[:Ni] = b
    g = .5 * 10 ** (-3 / (f * 4.2))
    a = np.zeros(Ni + 3); a[0] = 1; a[Ni] -= g * (1 - fr); a[Ni + 1] -= g * (1 - fr) + g * fr; a[Ni + 2] -= g * fr
    y = lfilter([1.0], a, ex)
    y = y + .5 * sosfilt(butter(2, [95, 210], 'band', fs=SR, output='sos'), y)
    y /= np.abs(y).max() + 1e-9; k = int(dur * SR)
    if k < n: y[k:] *= np.exp(-np.arange(n - k) / (SR * .4))
    y[-800:] *= np.linspace(1, 0, 800)
    return (y * amp).astype(np.float32)

def um(x=.012): return float(rng.uniform(0, x))     # nessuno suona a tempo perfetto

def notte():
    """pianoforte col feltro e archi lontani, si minore / re maggiore, 63 bpm"""
    B = 60 / 63; bar = 4 * B; bars = 20; M = Mix(bars * bar)
    P = {'Bm': (35, [54, 59, 62]), 'G': (31, [55, 59, 62]), 'D': (38, [54, 57, 62]), 'A': (33, [52, 57, 61]), 'Em': (40, [55, 59, 64]), 'F#m': (30, [54, 57, 61])}
    prog = 'Bm G D A Bm G D A Em G D A Em G Bm A G D Em A'.split()
    for b, c in enumerate(prog):
        r, v = P[c]; piena = 4 <= b < 16
        M.add(piano(mtof(r), bar * .95, .34), b * bar + um(), pan=-.2)
        if piena: M.add(piano(mtof(r + 12), bar * .7, .16), b * bar + um(), pan=-.2)
        pat = [v[0], v[1], v[2], v[1], v[0] + 12, v[2], v[1], v[2]] if piena else [v[0], None, v[1], None, v[2], None, v[1], None]
        for i, m in enumerate(pat):
            if m: M.add(piano(mtof(m), B * 1.6, (.12 if piena else .14) * rng.uniform(.8, 1.1)), b * bar + i * B / 2 + um(), pan=-.1 + .06 * i)
        if b >= 2:
            g = .05 if b < 4 or b >= 18 else .085 if b < 8 else .12
            for j, m in enumerate([r + 12] + v): M.add(archi(mtof(m), bar * 1.02, g, cut=900 if b < 8 else 1300), b * bar - .25 if b else 0, pan=[-.5, .5, -.25, .3][j])
    mel = {4: [(0, 78, 2), (2, 76, 1), (3, 74, 1)], 5: [(0, 74, 3), (3, 71, 1)], 6: [(0, 69, 2.5), (2.5, 74, 1.5)], 7: [(0, 73, 1.5), (1.5, 71, .5), (2, 69, 2)],
           8: [(0, 71, 1.5), (1.5, 74, .5), (2, 79, 2)], 9: [(0, 78, 1), (1, 76, 1), (2, 74, 2)], 10: [(0, 78, 3), (3, 81, 1)], 11: [(0, 76, 4)],
           12: [(0, 79, 1.5), (1.5, 78, .5), (2, 76, 2)], 13: [(0, 74, 2), (2, 71, 2)], 14: [(0, 74, 1), (1, 73, 1), (2, 71, 2)], 15: [(0, 73, 4)],
           16: [(0, 74, 3)], 17: [(0, 69, 3)], 18: [(0, 71, 2), (2, 67, 2)], 19: [(0, 69, 3)]}
    for b, ns in mel.items():
        for at, m, d in ns: M.add(piano(mtof(m), d * B, .36 * rng.uniform(.9, 1.05), .9), b * bar + at * B + um(.02), pan=.12)
    for b in range(8, 16):                                       # nella parte piena un violoncello canta sotto
        m = {8: 52, 9: 50, 10: 54, 11: 52, 12: 55, 13: 50, 14: 47, 15: 49}[b]
        M.add(archi(mtof(m), bar * .98, .13, att=.7, rel=1.2, cut=1500), b * bar, pan=-.35)
    return M

def terra():
    """documentario: ostinato di archi bassi, tamburi lontani, un corno d'archi che sale; re minore, 76 bpm"""
    B = 60 / 76; bar = 4 * B; bars = 24; M = Mix(bars * bar)
    P = {'Dm': (38, [50, 57, 62, 65]), 'Bb': (34, [50, 58, 62, 65]), 'F': (41, [53, 57, 60, 65]), 'C': (36, [52, 55, 60, 64]), 'Gm': (43, [50, 55, 58, 62])}
    prog = 'Dm Dm Bb Bb Dm Dm F C Bb Bb F C Dm Bb F C Gm Bb F C Dm Dm Bb C'.split()
    for b, c in enumerate(prog):
        r, v = P[c]; f = min(1, max(0, (b - 1) / 9)) if b < 20 else max(.1, 1 - (b - 19) / 4.5)
        for i, k in enumerate((0, 1, 2, 1, 0, 1, 2, 3)):         # archi corti in crome
            M.add(archi(mtof(v[k]), B * .26, (.13 + .1 * f) * (1.25 if i in (0, 3, 6) else .85), att=.03, rel=.16, cut=900 + 1300 * f), b * bar + i * B / 2 + um(.008), pan=-.3)
        M.add(archi(mtof(r), bar * .97, .20, att=.5, rel=1, cut=600), b * bar, pan=.05)
        if b >= 4:
            for j, m in enumerate(v[1:]): M.add(archi(mtof(m), bar, .05 + .07 * f, cut=900 + 900 * f), b * bar, pan=(-.55, .1, .55)[j])
        if 6 <= b < 22:
            M.add(drum(.42 * f + .1, 52), b * bar); M.add(drum(.22 * f, 60), b * bar + 1.5 * B, pan=.2); M.add(drum(.28 * f, 56), b * bar + 3 * B, pan=-.2)
    mel = {8: [(0, 65, 4)], 9: [(0, 62, 4)], 10: [(0, 69, 3), (3, 67, 1)], 11: [(0, 67, 4)], 12: [(0, 69, 2), (2, 74, 2)], 13: [(0, 74, 3), (3, 72, 1)], 14: [(0, 72, 2), (2, 69, 2)], 15: [(0, 67, 4)],
           16: [(0, 70, 2), (2, 74, 2)], 17: [(0, 77, 3), (3, 74, 1)], 18: [(0, 72, 4)], 19: [(0, 76, 4)], 20: [(0, 74, 4)], 21: [(0, 69, 4)]}
    for b, ns in mel.items():
        for at, m, d in ns:
            M.add(archi(mtof(m), d * B * .98, .20, att=.35, rel=.8, cut=2300), b * bar + at * B, pan=.2)
            M.add(archi(mtof(m - 12), d * B * .98, .16, att=.35, rel=.8, cut=1300), b * bar + at * B, pan=-.2)
    return M

def strada():
    """viaggio: chitarra acustica arpeggiata, note di piano, archi leggeri; re maggiore, 92 bpm"""
    B = 60 / 92; bar = 4 * B; bars = 24; M = Mix(bars * bar)
    P = {'D': [38, 50, 57, 62, 66], 'Bm': [35, 47, 54, 62, 66], 'G': [43, 50, 55, 59, 66], 'A': [45, 52, 57, 62, 64], 'F#m': [42, 49, 57, 61, 64], 'Em': [40, 52, 55, 62, 66]}
    prog = 'D D G G Bm A G G D F#m G G Bm A G A Em G D A G A D D'.split()
    for b, c in enumerate(prog):
        v = P[c]
        for i, (k, a) in enumerate(((0, .5), (2, .24), (3, .32), (1, .28), (4, .36), (2, .24), (3, .32), (2, .22))):
            M.add(chitarra(mtof(v[k]), B * 1.5 if k else bar * .8, a * rng.uniform(.88, 1.08)), b * bar + i * B / 2 + um(.01), pan=-.28)
        if b >= 8:                                                # una seconda chitarra, più rada
            for at, k in ((.5, 4), (2, 3), (3.5, 4)): M.add(chitarra(mtof(v[k] + (12 if k == 3 else 0)), B * 1.2, .15), b * bar + at * B + um(.015), pan=.5)
        if b >= 4:
            g = .05 if b < 8 else .085
            for j, m in enumerate((v[1], v[2], v[3])): M.add(archi(mtof(m), bar, g, cut=1200), b * bar, pan=(-.5, .5, .1)[j])
        if 8 <= b < 22: M.add(drum(.26, 58), b * bar); M.add(drum(.13, 64), b * bar + 2.5 * B)
    mel = {4: [(0, 66, 3)], 5: [(0, 64, 3)], 6: [(0, 62, 2), (2, 66, 2)], 7: [(0, 69, 4)], 8: [(0, 74, 2), (2, 69, 2)], 9: [(0, 73, 3)], 10: [(0, 71, 1.5), (1.5, 74, 2.5)], 11: [(0, 69, 3)],
           12: [(0, 74, 1.5), (1.5, 78, 2.5)], 13: [(0, 76, 3)], 14: [(0, 74, 2), (2, 71, 2)], 15: [(0, 73, 4)], 16: [(0, 71, 2), (2, 78, 2)], 17: [(0, 74, 4)], 18: [(0, 69, 2), (2, 66, 2)], 19: [(0, 64, 4)], 20: [(0, 71, 3)], 21: [(0, 69, 3)], 22: [(0, 66, 4)]}
    for b, ns in mel.items():
        for at, m, d in ns: M.add(piano(mtof(m), d * B, .34, .85), b * bar + at * B + um(.02), pan=.15)
    return M

kind = sys.argv[1]; out = sys.argv[2]
M = {'nord': nord, 'sud': sud, 'notte': notte, 'terra': terra, 'strada': strada}[kind]()
y = reverb(M.buf, *{'nord': (3.2, .34), 'sud': (2.0, .24), 'notte': (3.4, .36), 'terra': (3.0, .3), 'strada': (2.0, .2)}[kind])
L = M.L; tail = y[:, L:]; y = y[:, :L].copy(); k = min(L, tail.shape[1]); y[:, :k] += tail[:, :k]   # anello senza stacchi
y /= np.abs(y).max() * 1.12
import wave
with wave.open(out, 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
    f.writeframes((np.clip(y.T, -1, 1) * 32767).astype('<i2').tobytes())
print(kind, round(L / SR, 1), 's', 'peak', round(float(np.abs(y).max()), 3), 'rms', round(float(np.sqrt((y ** 2).mean())), 3))
