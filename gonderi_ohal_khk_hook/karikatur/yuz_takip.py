"""Kaynak videoda konuşmacının yüz konumunu 5 fps izler (yalnız kırpma için; kimlik tespiti yapılmaz)."""
import cv2, json, sys
SRC = sys.argv[1]; OUT = sys.argv[2]
cap = cv2.VideoCapture(SRC); fps = cap.get(cv2.CAP_PROP_FPS); det = None
res = []; i = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    if i % 6 == 0:
        if det is None: det = cv2.FaceDetectorYN_create('/tmp/claude-0/s/176994638755/scratchpad/yunet.onnx', '', (fr.shape[1], fr.shape[0]), 0.7)
        _, fs = det.detect(fr); fs = [] if fs is None else fs
        c = [(f[0] + f[2] / 2, f[1] + f[3] / 2, f[2]) for f in fs if f[0] + f[2] / 2 < 520 and 60 < f[1] + f[3] / 2 < 430 and 30 < f[2] < 220]
        best = max(c, key=lambda z: z[2]) if c else None
        res.append([round(i / fps, 3)] + ([round(float(v), 1) for v in best] if best else []))
    i += 1
json.dump(res, open(OUT, 'w'))
print(len(res), sum(1 for r in res if len(r) > 1))
