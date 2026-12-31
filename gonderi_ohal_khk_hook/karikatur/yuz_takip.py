"""Kaynak videoda konuşmacının yüz konumunu 5 fps izler (yalnız kırpma için; kimlik tespiti yapılmaz).
Konuşmacı ekranın solunda ya da sağında olabilir; süreklilik için bir önceki konuma en yakın yüz seçilir."""
import cv2, json, sys
SRC = sys.argv[1]; OUT = sys.argv[2]
cap = cv2.VideoCapture(SRC); fps = cap.get(cv2.CAP_PROP_FPS); det = None
res = []; i = 0; prev = None; miss = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    if i % 6 == 0:
        if det is None: det = cv2.FaceDetectorYN_create('/tmp/claude-0/s/176994638755/scratchpad/yunet.onnx', '', (fr.shape[1], fr.shape[0]), 0.6)
        _, fs = det.detect(fr); fs = [] if fs is None else fs
        c = [(float(f[0] + f[2] / 2), float(f[1] + f[3] / 2), float(f[2]), float(f[14])) for f in fs if 60 < f[1] + f[3] / 2 < 430 and 50 < f[2] < 200]
        best = None
        if c:
            if prev and miss < 10:
                best = min(c, key=lambda z: abs(z[0] - prev[0]) + abs(z[1] - prev[1]) + 2 * abs(z[2] - prev[2]))
                if abs(best[0] - prev[0]) > 260: best = max(c, key=lambda z: z[2])
            else: best = max(c, key=lambda z: z[2])
        if best: prev = best; miss = 0
        else: miss += 1
        res.append([round(i / fps, 3)] + ([round(v, 1) for v in best[:3]] if best else []))
    i += 1
json.dump(res, open(OUT, 'w'))
print(len(res), sum(1 for r in res if len(r) > 1))
