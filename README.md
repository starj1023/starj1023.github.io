# QUANTUM & AI Security Lab — 연구실 홈페이지

한성대학교 융합보안학과 장경배 교수 연구실 홈페이지입니다.
빌드 도구 없는 순수 정적 사이트(HTML + CSS + 바닐라 JS)라서, GitHub 에 푸시하면 GitHub Pages 가 그대로 배포합니다.

## 구조

```
.
├── index.html            홈
├── people.html           구성원
├── achievements.html     연구성과 (연도별 논문 · 수상)
├── lab-life.html         연구실 생활 (사진)
├── daily-life.html       일상 생활 (사진)
├── assets/
│   ├── css/style.css     전체 스타일
│   ├── js/main.js        연구성과 연도 펼치기
│   ├── img/              로고, 배경, 인물 사진
│   └── photos/           연구실 생활 · 일상 생활 사진
└── .nojekyll             GitHub Pages 의 Jekyll 처리 끄기
```

## 로컬에서 보기

```bash
python3 -m http.server 8000
```

브라우저에서 http://localhost:8000 접속.

## 배포 (GitHub Pages)

1. 이 폴더를 GitHub 저장소로 푸시합니다.
   - 주소를 `https://<아이디>.github.io/` 로 쓰려면 저장소 이름을 `<아이디>.github.io` 로,
   - 아니면 아무 이름이나 쓰고 `https://<아이디>.github.io/<저장소>/` 로 접속합니다. (모든 경로가 상대경로라 둘 다 동작)
2. 저장소 **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)`
3. 이후에는 `main` 에 푸시할 때마다 1분 안팎으로 자동 반영됩니다.

## 내용 추가하기

- 구성원: `people.html` 의 주석 안 카드 템플릿을 복사. 사진은 `assets/img/`.
- 연구성과: `achievements.html` 에서 해당 연도 · 분류의 `<ul>` 에 `<li>제목, 학회/저널, 연도</li>` 한 줄 추가.
- 사진: 파일을 `assets/photos/` 에 넣고 `lab-life.html` / `daily-life.html` 의 주석 안 블록을 복사.

## 연락처

이메일을 바꾸려면 (예: 학교 메일로):

```bash
sed -i '' 's/starj1023@gmail.com/새주소@hansung.ac.kr/g' *.html
```

## 참고

- 폰트: Pretendard (jsDelivr CDN). CDN 이 막히면 시스템 폰트로 대체됩니다.
- 공통 헤더는 각 HTML 에 직접 들어 있습니다. 메뉴를 바꾸면 5개 파일을 같이 수정하세요.
- CSS/JS 링크 끝의 `?v=19` 은 캐시 무효화용입니다. `style.css` 나 `main.js` 를 고친 뒤에는 숫자를 올려야
  방문자 브라우저가 옛 파일을 쓰지 않습니다: `sed -i '' 's/?v=19"/?v=20"/g' *.html`
- 폰트: 한글 Pretendard, 영문 제목 Space Grotesk, 라벨 JetBrains Mono (Google Fonts).
