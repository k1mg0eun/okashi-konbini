# おかしコンビニ · 과자 편의점
일본 편의점 과자 코너를 컨셉으로 과자마다 다른 미니 게임을 즐기는 인터랙티브 웹사이트

**PC 전용** — 화면 폭 900px 미만(모바일·태블릿)에서는 게임 대신 PC로 접속해 달라는 안내만 표시됩니다.

**플레이:** https://k1mg0eun.github.io/okashi-konbini/

## 구성

| 장면 | 내용 |
| --- | --- |
| 입구 | 골목의 편의점 — 문을 누르면 입장 벨이 울린다 |
| 온보딩 | 인사말과 함께 과자 3종이 차례로 놓인다. 벨이 끝나면 BGM 과 함께 선반으로 |
| 선반 | 과자 3종과 음료 냉장고  |
| 감자 스틱 | 컵 속 감자 과자를 드래그해 접시 위에 쌓는 게임 |
| 버섯 초콜릿 | 언덕에 돋아난 버섯의 갓을 떼어 먹는 게임 |
| 동물 비스킷 | 비스킷 모양을 보고 어떤 동물인지 맞히는 게임 |

## 실행

```bash
npm install
npm run dev       # 개발 서버
npm run build     # dist 에 빌드
npm run preview   # 빌드 결과 미리보기
```

## 주소 파라미터

| 파라미터 | 효과 |
| --- | --- |
| `?scene=shelf` | 입구를 건너뛰고 해당 장면으로 바로 진입 (`welcome`, `potato`, `mushroom`, `animals`) |
| `?scene=potato&tower=5` | 감자 스틱 탑이 5층 쌓인 상태로 시작 |
| `?fridge=open` | 음료 냉장고가 열린 상태로 시작 |

## 구조

```
src/
  main.jsx              진입점 — 전역 CSS 와 App 을 불러온다
  App.jsx               장면 상태 머신 + PC 전용 게이트
  styles/global.css     키프레임·재사용 클래스·접근성 설정
  theme/                fonts.js(서체 — 일본어·한글 짝), colors.js(가게 공통 색·먹선), layout.js(화면 배율 0.9)
  hooks/                useMedia(미디어 쿼리), useSize(ResizeObserver)
  lib/math.js           rand · clamp · lerp · mix
  audio/sounds.js       효과음·배경 음악 재생 함수
  components/           두 장면 이상에서 쓰는 것 — TopBar, SidePanel, PriceTag, StoreLogo, Drink(음료 그림 8종)
  scenes/
    entrance/           입구 — Entrance(문·입장), Street(골목 풍경 SVG 한 장)
    welcome/            온보딩 — Welcome (벨소리 길이에 맞춘 애니메이션)
    shelf/              선반 — Shelf, Fascia, InfoPoster, RealPackage, DrinkFridge, BoxPile, products
    potato/             감자 스틱 — PotatoScene, TagPanel(가격표 모양 안내), Stick(3D 스틱), physics(탑 기하·안정도), theme
    mushroom/           버섯 초콜릿 — MushroomScene, BoxPanel(상자 뒷면 모양 안내), parts(갓·줄기), hill(언덕 슬롯·곡선), theme(색·하늘)
    animals/            동물 비스킷 — AnimalsScene, BookPanel(도감 모양 안내), Biscuit(가짜 3D), data(동물 목록·색)
  assets/               과자·접시·스틱 이미지
  assets/sounds/        효과음 파일
```

## 그림과 속도

- 가게 그림은 과자 포장처럼 **먹선 + 평평한 색**으로만 그린다. 그라데이션·흐린 그림자는 쓰지 않는다.
- 계속 도는 애니메이션은 SVG 안쪽 요소가 아니라 바깥 요소에 건다. 안쪽에 걸면 매 프레임 그림을 다시 그려 화면이 버벅인다.
- 글꼴은 `vite.config.js` 가 코드에서 실제로 쓰는 글자만 골라 요청한다. 문구를 고쳐도 따로 할 일은 없다.
- 스틱·접시·버섯·비스킷은 `src/assets` 의 `.svg` 를 고치면 바로 바뀐다. 그 밖의 이미지는 WebP 로 넣는다 (`cwebp -q 90 원본.png -o 결과.webp`).

장면끼리는 서로 import 하지 않는다. 두 곳 이상에서 쓰는 것만 `components`·`lib`·`theme` 으로 올린다.
React 를 모르는 순수 계산(`physics.js`, `hill.js`, `math.js`)은 `.js`, 화면을 그리는 파일은 `.jsx` 다.
