"""Zemin gürültü dokusu (döşenebilir): R su birikintisi, G çatlak, B kir. python3 araclar/sehir/doku.py"""
import numpy as np, os
from PIL import Image
from scipy.spatial import cKDTree
N = 1024; r = np.random.default_rng(5)
def fbm(us, bas, son):
    f = np.fft.fftfreq(N) * N; k = np.hypot(*np.meshgrid(f, f)); a = np.where((k >= bas) & (k <= son), 1 / np.maximum(k, 1) ** us, 0)
    x = np.fft.ifft2(np.fft.fft2(r.normal(size=(N, N))) * a).real; x = x.argsort(axis=None).argsort().reshape(N, N) / N ** 2; return x
su = fbm(1.9, 2, 160); kir = fbm(1.25, 3, 420)
P = r.random((70, 2)); Q = np.concatenate([P + [i, j] for i in (-1, 0, 1) for j in (-1, 0, 1)]); y, x = np.mgrid[0:N, 0:N] / N
w1, w2 = fbm(1.7, 3, 200) - .5, fbm(1.7, 3, 200) - .5; d, _ = cKDTree(Q).query(np.stack([(x + w1 * .05), (y + w2 * .05)], -1).reshape(-1, 2), k=2); e = (d[:, 1] - d[:, 0]).reshape(N, N) * N
cat = np.clip(1 - e / 2.6, 0, 1) * np.clip((fbm(2, 2, 12) - .42) * 6, 0, 1)
Image.fromarray((np.stack([su, cat, kir], -1) * 255).astype('uint8')).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../sehir/zemin.webp'), quality=86, method=6)
