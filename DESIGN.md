# Design System & Illustration Style Guide — `그림1.png`

> **Source Asset:** `그림1.png` (`805 × 889 px`, portrait ~`1 : 1.10`)  
> **Domain:** 2026 환경연구회 — 해양 플라스틱·미세플라스틱 환경 캠페인 및 동화형 교육 콘텐츠

---

## 1. Art Direction & Visual Identity

`그림1.png`는 **따뜻한 수채화(Watercolor)와 색연필/잉크 펜화(Hand-drawn Ink)가 결합된 친환경 동화 일러스트레이션 스타일**을 기반으로 합니다.

- **핵심 키워드:** *Storybook Watercolor, Soft Pastel Marine, Warm Empathy, Gentle Hand-Crafted Linework, Sunlit Underwater*
- **정서적 톤:** 밝고 맑은 바닷속 햇살(희망·교감) 속에 비닐봉지(경고·오염의 단초)가 이질감 없이 서사적으로 배치되어, 어린이와 대중 모두가 거부감 없이 환경 문제에 공감할 수 있는 **친근하고 서정적인 교육 톤**을 유지합니다.
- **시각적 대비 전략:** 파스텔 톤의 맑은 청록 바다 배경(`#9ACBD9` ~ `#E5EFEC`) 위에 따뜻한 골드(`#DDC069`)와 라벤더-핑크(`#BFADBA`, `#ECCBC3`) 캐릭터를 배치해 자연스러운 시선 집중을 유도합니다.

---

## 2. Color Palette & Design Tokens

아래 색상은 `그림1.png`의 실제 픽셀 영역에서 추출한 대표 팔레트입니다.

### 2.1 Ocean Atmosphere & Lighting (배경·빛·심도)

| Token Name | Hex | RGB | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--ocean-sunbeam-light` | `#E5EFEC` | `229, 239, 236` | 수면 반사광, 대각선 햇살(God-ray) 하이라이트, 물거품 테두리 |
| `--ocean-foam-tint` | `#E2EBE8` | `226, 235, 232` | 수면 파문 밝은 영역, 공기방울 내부 하이라이트 |
| `--ocean-surface-aqua` | `#9ACBD9` | `154, 203, 217` | 상단 수면 물결 및 얕은 바다 수채 워시 |
| `--ocean-mid-blue` | `#A0CCE1` | `160, 204, 225` | 중경 바닷물 기본 그라데이션 |
| `--ocean-rock-slate` | `#869597` | `134, 149, 151` | 중·원경 바위 실루엣, 해저 지형 음영 |

### 2.2 Character Palettes (주요 캐릭터)

#### A. 아기 고래 (Whale)
| Token Name | Hex | RGB | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--whale-lavender-spot` | `#8F7CA1` | `143, 124, 161` | 등 부위 수채 점무늬 패턴 (어두운 라벤더) |
| `--whale-mauve-back` | `#BFADBA` | `191, 173, 186` | 등·꼬리지느러미 기본 톤 |
| `--whale-pink-forehead` | `#ECCBC3` | `236, 203, 195` | 이마·측면 그라데이션 (파스텔 로즈) |
| `--whale-cream-belly` | `#F3E2C9` | `243, 226, 201` | 배·하부 크림빛 아이보리 (세로 결 브러시 텍스처) |
| `--whale-blush-cheek` | `#E2AA90` | `226, 170, 144` | 볼터치 홍조 및 입가 따뜻한 음영 |
| `--whale-mouth-fill` | `#E3B39E` | `227, 179, 158` | 벌린 입 내부 및 혀 톤 |

#### B. 소년 다이버 (Boy Diver)
| Token Name | Hex | RGB | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--boy-jacket-gold` | `#DDC069` | `221, 192, 105` | 노란 바람막이 재킷 기본색 (시선 유도 핵심 포인트 컬러) |
| `--boy-jacket-highlight` | `#E5D0A6` | `229, 208, 166` | 재킷 빛 받는 주름 하이라이트 |
| `--boy-goggle-periwinkle` | `#7484BD` | `116, 132, 189` | 물안경 프레임 (선명한 블루-바이올렛 포인트) |
| `--boy-shorts-slate` | `#8ABBD5` | `138, 187, 213` | 데님 반바지 및 백팩 블루 |
| `--boy-skin-peach` | `#F6E4C7` | `246, 228, 199` | 피부 기본 톤 |
| `--boy-hair-espresso` | `#786C61` | `120, 108, 97` | 곱슬머리 다크 브라운 (결 선화 포함) |

#### C. 할머니 바다거북 (Sea Turtle)
| Token Name | Hex | RGB | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--turtle-skin-sage` | `#DFD9BB` | `223, 217, 187` | 얼굴·지느러미 연한 세이지 베이지 |
| `--turtle-shell-olive` | `#B0B2A2` | `176, 178, 162` | 등껍질 다각형 판(Scute) 톤 |
| `--turtle-scarf-peach` | `#C99872` | `201, 152, 114` | 목에 두른 스카프 (따뜻한 테라코타 피치) |

### 2.3 Environment, Props & Linework (소품·환경·선화)

| Token Name | Hex | RGB | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--ink-dark-umber` | `#2E271D` | `46, 39, 29` | **모든 외곽선 및 눈동자 기본 잉크색** (순수 검정 `#000000` 사용 금지) |
| `--prop-plastic-white` | `#F0ECE9` | `240, 236, 233` | 반투명 비닐봉지 (유백색 하이라이트 + 얇은 주름선) |
| `--env-seaweed-olive` | `#687C6D` | `104, 124, 109` | 좌·우 전경 해초 및 수초 실루엣 |
| `--env-coral-peach` | `#E6AA92` | `230, 170, 146` | 좌하단 산호초 포인트 |
| `--env-fish-cobalt` | `#7291CA` | `114, 145, 202` | 물고기 떼 포인트 블루 |

### 2.4 CSS Design Tokens (웹·프레젠테이션·모션그래픽 적용용)

```css
:root {
  /* Ink & Surfaces */
  --ink-primary: #2E271D;
  --surface-paper: #F6F4EC;
  --surface-cream: #F3E2C9;
  --surface-aqua-glass: rgba(229, 239, 236, 0.85);

  /* Ocean Gradient */
  --bg-ocean-top: #E5EFEC;
  --bg-ocean-mid: #9ACBD9;
  --bg-ocean-deep: #A0CCE1;

  /* Brand & Character Accents */
  --accent-gold: #DDC069;
  --accent-lavender: #8F7CA1;
  --accent-blush: #E2AA90;
  --accent-periwinkle: #7484BD;
  --accent-seaweed: #687C6D;
  --accent-cobalt: #7291CA;
}
```

---

## 3. Linework, Texture & Rendering Rules

1. **유기적 손그림 외곽선 (Organic Ink Linework)**
   - 순수 블랙(`#000000`) 대신 **따뜻한 다크 엄버(`#2E271D`)** 를 사용합니다.
   - 선 두께는 일정한 벡터 라인이 아니라, 필압이 느껴지는 **1.5px ~ 3px 수준의 미세한 강약 변화**와 옅은 수채 번짐(bleeding)을 동반합니다.
   - 소년 머리카락, 고래 배의 세로 주름, 거북이 피부 비늘 등은 얇은 보조 해칭(hatching) 선으로 질감을 표현합니다.

2. **콜드프레스 수채화 종이 질감 (Cold-Press Paper & Wash)**
   - 전체 화면에 미세한 종이 요철(grain) 텍스처가 깔려 있어 디지털 느낌이 과하지 않습니다.
   - 채색은 **Wet-on-Wet(번짐) + Layered Wash(겹칠)** 기법으로, 고래 등의 보라색 얼룩이나 물속 바위·수면 파문처럼 붓 자국과 수채 경계선(backrun)이 자연스럽게 드러납니다.

3. **반투명 레이어 & 하이라이트**
   - **햇살(God-rays):** 상단 중앙(`x ≈ 55%`)에서 방사형으로 내려오는 5~7줄기의 반투명 `#E5EFEC` 광선.
   - **기포(Bubbles):** 얇은 백색/연하늘 테두리와 상단 점 하이라이트로 이루어진 투명 원형 기포들이 캐릭터 주변과 상승 기류를 따라 군집 분포합니다.
   - **비닐봉지:** 배경의 파란 바다와 물고기가 은은하게 비쳐 보이도록 얇은 백색 주름과 낮은 채도의 회백색 음영(`#F0ECE9`)으로 가벼운 질감을 표현합니다.

---

## 4. Character & Proportion System

| Element | Proportion & Anatomy Guidelines | Expression & Details |
| :--- | :--- | :--- |
| **아기 고래** | 2등신에 가까운 둥근 물방울형 실루엣, 작은 가슴지느러미 2개, 상향 곡선 꼬리 | 큰 둥근 눈 + 흰 하이라이트 2점, 붉은 사선 볼터치(`///`), 천진난만한 미소 |
| **소년 다이버** | 약 3.5~4등신 SD 동화 비율, 큰 머리와 짧은 사지 | 커다란 파란 테 물안경, 헝클어진 밤색 곱슬머리, 노란 오픈 재킷, 조개껍질 참이 달린 백팩 |
| **할머니 바다거북** | 둥근 얼굴 + 둥근 등껍질, 2등신 체형 | 상투 머리(올림머리), 동그란 금테/검정테 안경, 분홍 스카프 리본, 온화한 미소 |
| **배경 물고기 떼** | 단순화된 유선형 실루엣 (외곽선 최소화) | 원근감에 따라 크기와 채도 조절 (`#7291CA` 전경 → `#A5D0E0` 원경) |

---

## 5. Composition & Depth Architecture

화면은 **4단계 수중 심도 레이어(4-Plane Depth)** 로 구성됩니다.

1. **Far Background (수면 & 빛줄기):** 상단 22% 영역의 수면 물결 반사 + 중앙에서 퍼지는 사선형 햇살.
2. **Mid-Far Layer (해저 지형 & 물고기 떼):** 저채도 청회색 바위산(`#869597`)과 대각선으로 헤엄치는 물고기 군집.
3. **Hero Subject Layer (서사 중심 삼각형 구도):**
   - **좌상단:** 아기 고래 (`~45%` 시각적 무게)
   - **우중단:** 소년 다이버 (손에 든 **비닐봉지**가 고래 입 바로 앞에서 두 캐릭터를 연결하는 **시선 교차점(Focal Point)** 역할)
   - **좌하단:** 할머니 바다거북 (안정적인 삼각형 균형 완성)
4. **Foreground Framing (전경 수초·산호):** 좌우 하단 모서리의 짙은 올리브 해초(`#687C6D`)와 핑크 산호(`#E6AA92`)가 화면을 액자처럼 감싸 깊이감을 형성합니다.

---

## 6. UI, Editorial & Motion Graphics Pairing

이 일러스트 디자인을 웹페이지, 발표 자료(PPT/카드뉴스), 또는 모션그래픽 UI에 확장 적용할 때의 권장 스펙입니다.

- **Typography (추천 서체):**
  - **제목 / 디스플레이:** `Noto Sans KR Bold` 또는 둥근 고딕 계열(`NanumSquareRound`, `Pretendard SemiBold`) — 손그림의 부드러운 곡선과 조화.
  - **본문 / 자막:** `Noto Sans KR Regular / Medium` (텍스트 색상은 `#2E271D` 또는 어두운 배경 위 `#F6F4EC`).
- **UI Components & Surface Rules:**
  - **카드 / 배지 모서리:** `border-radius: 16px ~ 24px` (둥글고 부드러운 실루엣 유지).
  - **테두리:** `1.5px solid rgba(46, 39, 29, 0.25)` 또는 `#7484BD` 포인트 라인.
  - **반투명 자막/말풍선 패널:** `background: rgba(246, 244, 236, 0.88)` + `backdrop-filter: blur(8px)`, 텍스트 `#2E271D`. (단, `그림2.png`처럼 위기·경고 국면에서는 어두운 심해 톤 `rgba(8, 15, 24, 0.78)`로 전환하여 긴장감 대비를 극대화합니다.)

---

## 7. Do's & Don'ts

- **Do:**
  - 외곽선과 텍스트에 따뜻한 다크 브라운(`#2E271D`)을 사용하여 수채화 톤과 자연스럽게 어우러지게 합니다.
  - 빛(상단 수면 `#E5EFEC`)에서 어둠(하단 바위 `#869597`)으로 흐르는 수직 명도 그라데이션을 유지합니다.
  - 환경 오염 요소(비닐봉지, 미세플라스틱)와 캐릭터 사이의 **서사적 상호작용**이 화면 중심 근처에 놓이도록 배치합니다.
- **Don't:**
  - 네온 원색이나 순수 검정(`#000000`)·순수 형광 배경을 기본 동화 장면에 직접 섞지 않습니다. (긴장감 연출용 X-ray/경고 오버레이 제외)
  - 날카로운 직각(0px radius) UI 박스나 과도하게 차가운 메탈릭 그라데이션을 사용하지 않습니다.
