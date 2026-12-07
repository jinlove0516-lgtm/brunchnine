# 브런치나인 홈페이지

**배포 주소: https://brunch9.kr/** (커스텀 도메인, GitHub Pages · Public 저장소 `jinlove0516-lgtm/brunchnine`)
게임: **https://brunch9.kr/game/** · GitHub Pages 기본 주소: https://jinlove0516-lgtm.github.io/brunchnine/

서울 강서구 마곡역 도보 5분, 브런치카페 **브런치나인(브런치9)** 의 고객용 공식 홈페이지입니다.
정적 사이트(HTML/CSS/JS)로, GitHub Pages에서 무료로 호스팅됩니다.

- 주소: 서울특별시 강서구 공항대로 212, 문영퀸즈파크 11차 1층 126호
- 전화: 02-6373-4123
- 영업: 수·목·금·토·일·월 10:00–21:00 (LO 20:00) / 화 10:00–16:00 (LO 15:00) · 연중무휴, 브레이크타임 없음
- 수상: 블루리본 서베이 서울 2027 선정

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 본문 · SEO 메타태그 · Schema.org `Restaurant`/`WebSite`/`FAQPage` JSON-LD |
| `styles.css` | 크림·테라코타·네이비 톤 반응형 스타일 + 2026 크리스마스 시즌 레이어(HOLIDAY 2026) + `SCROLL POUR`(스크롤 드립 커피 장면) |
| `script.js` | 모바일 메뉴, 그룹별 스크롤 등장 효과, **스크롤 드립 커피 스테이지 · 패럴랙스**(`requestAnimationFrame`), **서울 시간 기준 영업중 표시**, 캐릭터 버전 전환, 눈 내림 |
| `robots.txt` | 전체 허용 + 사이트맵 위치 |
| `sitemap.xml` | 색인용 사이트맵 |
| `404.html` | 없는 주소 접근 시 홈으로 안내 |
| `deploy.sh` | (최초 1회용) 저장소 연결·푸시 스크립트 |
| `assets/` | 매장·음식 실사진(webp/jpg), 마스코트 나인이, 공식 로고, OG 이미지, 파비콘 |
| `assets/logo-*.png` | 공식 로고 (2026-12-07 반영) — `logo-symbol-teal/white` 심볼, `logo-full-teal/white` 심볼+BRUNCH9+브런치나인, `-sm`은 UI용 경량본 |
| `assets/characters/` | 브런치나인 프렌즈 4종(기본 + 크리스마스 에디션) 웹용 webp/jpg |
| `game/` | 럭키 매치 게임(짝맞추기 + 즉시 할인 복권), `/game/` 으로 서비스 |

## 수정하고 반영하는 방법

파일을 고친 뒤 아래처럼 올리면 1~2분 안에 사이트에 반영됩니다.

```bash
git add -A
git commit -m "메뉴 가격 수정"
git push
```

## 이미지 교체

`assets/` 안의 파일 이름만 같게 바꿔 넣으면 페이지 수정 없이 교체됩니다.

- `hero.webp` / `hero.jpg` — 첫 화면 세로 사진(4:5)
- `toast.webp` / `toast.jpg` — 스토리 섹션(4:5)
- `platter.webp` / `platter.jpg` — 대표 메뉴(1:1 크롭)
- `exterior`, `interior`, `window`, `sofa`, `hall`, `window2` — 공간 갤러리
- `nainee.webp` / `nainee-p.png` — 마스코트(투명 PNG). 다른 캐릭터로 바꿀 때 파일명 유지
- `og-image.jpg` — 카카오톡·SNS 공유 썸네일(1200×630)

## 스크롤 인터랙션 (`#pour`)

`#menu` 바로 위의 어두운 구간(`section.pour` → `.pour-stage`)은 스크롤 진행률 `0~1`에 맞춰
에스프레소 머신 포터필터에서 크레마가 추출되고 유리잔 수위·크레마·라떼아트·김이 완성되는 구간입니다.

- 진행률 계산·단계 문구 전환: `script.js` 의 `scrollMotion()` (`paint()` 안의 0.05 / 0.08 / 0.72 / 0.80 값으로 타이밍 조절)
- 장면 길이: `styles.css` 의 `.pour{ height:250vh }` (모바일 225vh)
- 점등/정지: `@media (prefers-reduced-motion: reduce)` 에서는 자동으로 완성된 한 잔(정지 상태)만 보입니다.
- 패럴랙스 대상은 `scrollMotion()` 의 `PARALLAX` 배열(`[선택자, 깊이, 최대 px]`)에서 조절합니다.

## 메뉴 가격 수정

`index.html` 안에서 `price-list` 목록의 `<span class="price">` 값과
`menu-price` 값, 그리고 JSON-LD `hasMenu` 의 `price` 를 함께 고쳐 주세요.
(구글·네이버·AI 검색이 읽는 값은 JSON-LD 쪽입니다.)

## 도메인

`brunchnine.co.kr` 같은 도메인을 붙이려면 저장소 Settings → Pages → Custom domain 에서 설정하고
`CNAME` 파일을 추가합니다.
