"""논문 지도(연결망)를 다시 계산해 data/paper-map.js 를 만듭니다.

    pip install numpy scikit-learn networkx scipy
    python tools/build_map.py

방법: 논문 제목(한글 제목은 map_text의 영문 번역)을 TF-IDF로 바꿔 코사인 유사도를 구하고,
모든 논문이 하나로 이어지도록 가장 비슷한 논문끼리 선으로 연결합니다
(최소 신장 트리 + 각 논문과 가장 가까운 두 논문 + 유사도가 높은 쌍).
선으로 이어진 논문이 가깝게 오도록 Kamada-Kawai 방식으로 배치합니다.

논문을 추가하고 이 스크립트를 돌리지 않아도 사이트는 동작합니다.
(새 논문은 빈 자리에 연결선 없이 놓입니다.)
"""
import datetime
import json
import pathlib
import re

import networkx as nx
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "publications.js"
OUT = ROOT / "data" / "paper-map.js"

STRONG = 0.18      # 이 값 이상으로 비슷한 쌍은 모두 연결
SECOND = 0.12      # 두 번째로 가까운 논문은 이 값 이상일 때 연결
W, H = 1000.0, 520.0
PAD_X, PAD_Y = 40.0, 36.0
MIN_GAP = 32.0     # 점 사이 최소 간격(px, 1000x520 기준)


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
    keys = [key(p["title"]) for p in pubs]
    texts = [p.get("map_text") or p["title"] for p in pubs]
    X = TfidfVectorizer(stop_words="english", sublinear_tf=True).fit_transform(texts)
    S = cosine_similarity(X)
    np.fill_diagonal(S, 0)
    n = len(pubs)

    # links: minimum spanning tree (keeps everything connected) + nearest neighbour + strong pairs
    full = nx.Graph()
    for i in range(n):
        for j in range(i + 1, n):
            full.add_edge(i, j, d=1.0 - S[i, j])
    edges = set(tuple(sorted(e)) for e in nx.minimum_spanning_edges(full, weight="d", data=False))
    for i in range(n):  # each paper's two closest papers
        for j in np.argsort(S[i])[::-1][:2]:
            if j == S[i].argmax() or S[i, j] >= SECOND:
                edges.add(tuple(sorted((i, int(j)))))
    for i in range(n):
        for j in range(i + 1, n):
            if S[i, j] >= STRONG:
                edges.add((i, j))

    G = nx.Graph()
    G.add_nodes_from(range(n))
    for i, j in edges:
        G.add_edge(i, j, length=1.0 - 0.6 * S[i, j])
    pos = nx.kamada_kawai_layout(G, weight="length")
    P = np.array([pos[i] for i in range(n)])
    P = (P - P.min(0)) / (P.max(0) - P.min(0))
    P = np.c_[PAD_X + P[:, 0] * (W - 2 * PAD_X), PAD_Y + P[:, 1] * (H - 2 * PAD_Y)]

    for _ in range(300):  # keep dots apart
        moved = False
        for a in range(n):
            for b in range(a + 1, n):
                v = P[b] - P[a]
                d = float(np.hypot(*v))
                if d < MIN_GAP:
                    u = v / d if d > 1e-6 else np.array([1.0, 0.0])
                    P[a] -= u * (MIN_GAP - d) / 2
                    P[b] += u * (MIN_GAP - d) / 2
                    moved = True
        P[:, 0] = P[:, 0].clip(PAD_X / 2, W - PAD_X / 2)
        P[:, 1] = P[:, 1].clip(PAD_Y / 2, H - PAD_Y / 2)
        if not moved:
            break

    data = {
        "method": "Title TF-IDF cosine similarity; papers linked to their most similar titles, laid out with Kamada-Kawai",
        "generated": datetime.date.today().isoformat(),
        "points": {keys[i]: [round(P[i, 0] / W, 4), round(P[i, 1] / H, 4)] for i in range(n)},
        "links": [[keys[i], keys[j], round(float(S[i, j]), 3)] for i, j in sorted(edges)],
    }
    OUT.write_text("/* 논문 지도 좌표와 연결선 (tools/build_map.py가 만듭니다. 직접 고치지 않아도 됩니다) */\nwindow.PAPER_MAP = "
                   + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    cross = sum(1 for i, j in edges if pubs[i]["topic"] != pubs[j]["topic"])
    print(f"{n} papers, {len(edges)} links ({cross} across areas) -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
