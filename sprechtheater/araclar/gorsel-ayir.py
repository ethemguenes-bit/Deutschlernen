#!/usr/bin/env python3
"""Üç sahneli görseli (üstte bir, altta iki) ayırır: gorsel-ayir.py girdi.webp ust sol-alt sag-alt   ("-" = atla)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

OUT = Path(__file__).resolve().parents[1] / "feature/src/main/assets/gorseller"
im = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(int)
H, W, _ = im.shape
bg = np.median(np.concatenate([im[:40, :200].reshape(-1, 3), im[:40, -200:].reshape(-1, 3)]), axis=0)
fark = nd.gaussian_filter(np.abs(im - bg).max(axis=2).astype(float), 1)
# Sahneler gölgeden birbirine değiyorsa eşik yükseltilir.
for esik in range(14, 60, 4):
    etiket, n = nd.label(fark > esik)
    alan = nd.sum(np.ones_like(etiket), etiket, range(1, n + 1))
    cy = nd.center_of_mass(np.ones_like(etiket), etiket, range(1, n + 1))
    # Büyük parçalar sahnedir; kopuk küçük parçalar en yakın sahneye katılır.
    tohum = np.zeros((H, W), int)
    for k in range(n):
        if alan[k] > 30000:
            y, x = cy[k]
            tohum[etiket == k + 1] = 1 if y < H * .47 else 2 if x < W / 2 else 3
    if set(np.unique(tohum)) == {0, 1, 2, 3}: break
else: sys.exit("üç sahne ayrılamadı")
yer = nd.distance_transform_edt(tohum == 0, return_distances=False, return_indices=True)
sahip = tohum[yer[0], yer[1]]
for no, ad in enumerate(sys.argv[2:5], 1):
    if ad == "-": continue
    ys, xs = np.where((sahip == no) & (fark > 6))
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    yumusak = nd.gaussian_filter((sahip == no).astype(float), 1.5)[..., None]
    tek = (im * yumusak + bg * (1 - yumusak))[y0:y1, x0:x1]
    w = int(max((x1 - x0) * 1.03, (y1 - y0) * 1.03 * 4 / 3)); h = round(w * 3 / 4)
    o = Image.new("RGB", (w, h), tuple(int(v) for v in bg))
    o.paste(Image.fromarray(tek.clip(0, 255).astype("uint8")), ((w - (x1 - x0)) // 2, (h - (y1 - y0)) // 2))
    o.save(OUT / f"{ad}.webp", quality=92, method=6)
    print(ad, o.size)
