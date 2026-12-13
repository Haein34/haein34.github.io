"""논문 지도 좌표를 다시 계산해 data/paper-map.js 를 만듭니다.

    pip install numpy scikit-learn
    python tools/build_map.py

논문을 추가하고 이 스크립트를 돌리지 않아도 사이트는 동작합니다.
(새 논문은 자기 분야 영역의 빈 자리에 자동으로 놓입니다.)
"""
import json
import pathlib
import re

import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.manifold import MDS
from sklearn.metrics.pairwise import cosine_distances

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "publications.js"
OUT = ROOT / "data" / "paper-map.js"

W, H = 1000.0, 520.0
CENTERS = {"crypto": (175, 290), "society": (500, 270), "esg": (825, 290)}
RADII = {"crypto": (130, 165), "society": (140, 180), "esg": (130, 165)}
MIN_GAP = 34


def load():
    s = SRC.read_text(encoding="utf-8")
    s = re.sub(r"/\*[\s\S]*?\*/", "", s)
    s = s[s.index("["): s.rindex("]") + 1]
    s = re.sub(r'([{,]\s*)(type|topic|year|authors|title|map_text|venue|details|doi|note)\s*:', r'\1"\2":', s)
    s = re.sub(r",(\s*[}\]])", r"\1", s)
    return json.loads(s)


def key(t):
    return re.sub(r"[\W_]", "", t.lower())


def main():
    pubs = load()
    texts = [p.get("map_text") or p["title"] for p in pubs]
    vec = TfidfVectorizer(stop_words="english", sublinear_tf=True).fit(texts)
    out = {}
    for t, (cx, cy) in CENTERS.items():
        idx = [i for i, p in enumerate(pubs) if p.get("topic") == t]
        if not idx:
            continue
        rx, ry = RADII[t]
        if len(idx) < 3:
            pts = np.array([[cx + 40 * k, cy] for k in range(len(idx))], dtype=float)
        else:
            D = cosine_distances(vec.transform([texts[i] for i in idx]))
            Y = MDS(n_components=2, metric="precomputed", init="classical_mds", random_state=5, n_init=1).fit_transform(D)
            Y = Y - Y.mean(0)
            Y = Y / max(np.sqrt((Y ** 2).sum(1)).max(), 1e-9)
            pts = np.c_[cx + Y[:, 0] * rx, cy + Y[:, 1] * ry]
        for _ in range(400):  # spread dots apart, keep them inside the area
            moved = False
            for a in range(len(pts)):
                for b in range(a + 1, len(pts)):
                    v = pts[b] - pts[a]
                    d = float(np.hypot(*v))
                    if d < MIN_GAP:
                        u = v / d if d > 1e-6 else np.array([1.0, 0.0])
                        pts[a] -= u * (MIN_GAP - d) / 2
                        pts[b] += u * (MIN_GAP - d) / 2
                        moved = True
            e = ((pts[:, 0] - cx) / rx) ** 2 + ((pts[:, 1] - cy) / ry) ** 2
            o = e > 1
            pts[o, 0] = cx + (pts[o, 0] - cx) / np.sqrt(e[o])
            pts[o, 1] = cy + (pts[o, 1] - cy) / np.sqrt(e[o])
            if not moved:
                break
        for i, (x, y) in zip(idx, pts):
            out[key(pubs[i]["title"])] = [round(100 * x / W, 1), round(100 * y / H, 1)]
    OUT.write_text("/* 논문 지도 좌표 (tools/build_map.py가 만듭니다. 직접 고치지 않아도 됩니다) */\nwindow.PAPER_MAP = "
                   + json.dumps(out, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
    print(f"{len(pubs)} papers -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
