# 이해인 교수 홈페이지

GitHub Pages에 그대로 올리면 되는 정적 사이트입니다. 설치나 빌드가 필요 없습니다.

## 파일 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 페이지 본문 (About, Career, Projects, Awards, Teaching 문구) |
| `data/publications.js` | 논문 목록 |
| `data/paper-map.js` | 논문 지도 좌표 (자동 생성) |
| `assets/style.css`, `assets/app.js` | 디자인과 동작 |
| `assets/profile.jpg` | 프로필 사진 (직접 넣기) |
| `tools/build_map.py` | 논문 지도 좌표 다시 계산 (선택) |

## 올리는 법

1. GitHub에 `Haein34` 계정으로 로그인합니다.
2. 새 저장소를 만듭니다. 이름은 `haein34.github.io`, Public으로 합니다.
3. 이 폴더 안의 파일과 폴더를 모두 저장소 첫 화면에 끌어다 놓고 **Commit changes**를 누릅니다. `index.html`이 저장소 맨 위에 있어야 합니다.
4. **Settings → Pages**에서 Source를 *Deploy from a branch*, Branch를 `main` / `(root)`로 두고 Save를 누릅니다.
5. 몇 분 뒤 https://haein34.github.io 에서 열립니다.

## 사진 넣기

정사각형 사진을 `profile.jpg`라는 이름으로 `assets` 폴더에 올리면 됩니다. 400×400 픽셀 이상이면 충분합니다.
사진이 없으면 동그라미 안에 "HL"이 표시됩니다.

## 논문 추가

`data/publications.js`의 목록 맨 위(최신 연도 아래)에 아래 블록을 붙여 넣고 내용을 고칩니다.

```js
  {
    type: "journal", topic: "esg", year: 2027,
    authors: "Lee, H., & Jung, H. S.",
    title: "논문 제목",
    venue: "학술지 이름",
    details: "12(3), 100-120",
    doi: "10.xxxx/xxxxx",
    note: "SSCI, JCR 2025 IF=4.0, Top 5% Q1 in ..."
  },
```

- 번호(J33 등), 연도 목록, 분야별 개수, 위쪽 논문 수는 자동으로 바뀝니다.
- `note`에 Q1~Q4나 "Top 5%"가 있으면 등급 배지가 자동으로 붙습니다.
- 새 논문은 지도에서 자기 분야 영역의 빈 자리에 자동으로 놓입니다.

## 논문 지도 다시 계산 (선택)

비슷한 제목끼리 다시 가깝게 배치하고 싶을 때만 실행합니다.

```
pip install numpy scikit-learn
python tools/build_map.py
```

새로 만들어진 `data/paper-map.js`를 저장소에 다시 올리면 됩니다.

## 그 밖의 내용 고치기

경력, 과제, 수상, 강의 문구는 `index.html`에서 해당 글자를 찾아 직접 고치면 됩니다.
