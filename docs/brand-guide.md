# Bridger 브랜드 가이드

## 1. 이름

제품명은 **Bridger**, 회사명은 **Bridger LLC**입니다. 한국어 이름은 **브릿저**로 등록돼 있고, 한국어 랜딩 본문에는 **Bridger**를 씁니다. 본문 표기 통일은 TBD(EDD-934)입니다. 워드마크는 모든 언어에서 **Bridger**입니다.[^name][^logo]

| 웹사이트 | 문서 | 포털 | API |
| --- | --- | --- | --- |
| bridger.kr | docs.bridger.kr | portal.bridger.kr | api.bridger.kr |

[회사명과 서비스 주소](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/src/pages/LegalPage.jsx#L419)

## 2. 로고

[브랜드 자산 목록](../DESIGN.md#152-assets)에서 배경에 맞는 파일을 고릅니다. 제품 UI에서는 `BrandLogo`를 사용합니다. 마크 한 변의 ¼ 이상을 사방에 비웁니다. 예를 들어 60px 마크의 최소 여백은 15px입니다.[^name][^logo]

| 자산 | 용도 | 최소 크기 |
| --- | --- | --- |
| [자동](../assets/brand/logo.svg) · [밝은 배경](../assets/brand/logo-light.svg) · [어두운 배경](../assets/brand/logo-dark.svg) | 워드마크. 배경에 따라 글자색만 바뀝니다. | 높이 20px |
| [마크](../assets/brand/mark.svg) | 파비콘처럼 워드마크가 들어가지 않는 자리. 두 테마 모두 주황 바탕에 흰 글리프입니다. | 한 변 16px |

| 권장 | 금지 |
| --- | --- |
| ![흰 바탕에 잉크색 워드마크](../assets/brand/usage/do-light.svg) | ![워드마크에 마침표 추가](../assets/brand/usage/dont-period.svg) |
| ![어두운 바탕에 흰 워드마크](../assets/brand/usage/do-dark.svg) | ![주황색 문구와 나란히 배치](../assets/brand/usage/dont-adjacent.svg) |
| ![파비콘용 마크 단독 사용](../assets/brand/usage/do-mark.svg) | ![워드마크를 파란색으로 변경](../assets/brand/usage/dont-recolor.svg) |
| ![마크와 워드마크 가로 조합](../assets/brand/usage/do-pair.svg) | ![그라데이션과 그림자 추가](../assets/brand/usage/dont-effects.svg) |

## 3. 컬러

[CSS 토큰](../packages/tokens/css/contract.css)과 [색상 역할](../DESIGN.md#42-color-roles)을 함께 확인합니다. 표에서 L은 중립색 `oklch(L 0 0)`, / 뒤 숫자는 불투명도입니다. 마크의 주황색은 두 배경에서 모두 `#ec5e1f`로 고정됩니다.[^logo]

| 토큰 | Light | Dark | 용도 | 금지 용도 |
| --- | --- | --- | --- | --- |
| `--dt-bg` | #ffffff | L 0.145 | 페이지 바탕 | 유색 배경 장식 |
| `--dt-surface` | L 0.9875 | L 0.17 | 컴포넌트 바탕 | 반투명 패널 |
| `--dt-text` | L 0.205 | L 0.97 | 본문 | 유색 잉크로 변경 |
| `--dt-text-strong` | L 0.145 | L 1 | 제목·주요 값 | 주황색 제목 |
| `--dt-text-subtle` | L 0.50 | L 0.708 | 보조 문구 | 대비 미달 문구 |
| `--dt-text-muted` | L 0.52 | L 0.72 | 보조 레이블 | 대비 미달 문구 |
| `--dt-border` | L 0.145 / 0.10 | L 1 / 0.08 | 1px 경계 | 그림자로 경계 대체 |
| `--dt-accent` | #ec5e1f | #f07a45 | 포커스·선택·화면의 주 행동 하나 | 본문·제목·장식 |
| `--dt-code-bg` | #14161d | #0a0b0f | 코드 배경 | 일반 페이지 배경 |
| `--dt-code-ink` | #e8e6df | #f4f3ee | 코드 글자 | 일반 본문 |
| `--dt-code-border` | #262a35 | #23252e | 코드 경계 | 일반 패널 경계 |
| `--dt-success` | #0d7233 | #4ade80 | 성공 | 장식 |
| `--dt-warning` | #785800 | #fbbf24 | 경고 | 장식 |
| `--dt-danger` | #b91c1c | #f87171 | 위험 | 장식 |
| `--dt-info` | #1d4ed8 | #7aa2ff | 정보 (`--dt-cobalt`) | 두 번째 브랜드색 |

## 4. 타이포그래피

본문과 제목에는 `--dt-font-sans`(Pretendard Variable), 경로·코드·ID에는 `--dt-font-mono`(JetBrains Mono)를 씁니다. 숫자 열에는 `tabular-nums`(`--dt-tabular`, `'tnum' 1`)를 적용합니다.

| 역할 | 크기 / 행간 (px) | 굵기 |
| --- | --- | --- |
| H1 | 36 / 44 | 600 |
| H2 | 28 / 36 | 600 |
| H3 | 20 / 28 | 600 |
| 본문 | 16 / 24 | 400 |
| 레이블 | 14 / 20 | — |
| 작은 글자 | 13 / 18 | — |
| 캡션 | 12 / 16 | — |
| 코드 | 13 / 18 | — |

[CSS](../packages/tokens/css/contract.css)와 [TypeScript](../packages/tokens/src/index.ts)의 실제 행간은 `--dt-body-leading` 24px, `--dt-mono-leading` 18px입니다. [디자인 문서 §4.3](../DESIGN.md#43-typography)의 본문 1.6, 코드 1.55와 차이가 있습니다.

## 5. 톤앤매너

사용자가 할 일을 짧게 씁니다. 기술 식별자는 `MCP`, `REST`, `service_key`처럼 원래 대소문자를 유지합니다.[^name]

| 화면 | 문체 | 사용 예 | 피할 표현과 이유 |
| --- | --- | --- | --- |
| [랜딩](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/src/pages/landing-data.js#L21-L36) | 짧은 해요체 | 필요한 공공데이터를 평소 말로 찾아보세요 | ‘지금 바로’는 행동을 설명하지 않습니다. |
| [가이드](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/src/pages/guides/api-guide-copy.ko.js#L24) | 절차를 설명하는 합니다체 | 콘솔 설정에서 새 API 키를 발급합니다. | ‘차근차근’은 절차에 정보를 더하지 않습니다. |
| 포털 | 제목은 명사구, 버튼은 동사 원형 | 연결 상태 / 재시도 | ‘바로 시작’은 실행할 작업이 모호합니다. |
| [오류](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/src/pages/landing-data.js#L36) | 상황과 다음 행동 | 검색하지 못했어요. 다시 시도하거나 전체 목록에서 찾아보세요. | ‘오류 발생’에는 복구 방법이 없습니다. |

## 6. 용어집

[랜딩 한국어 문구](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/src/i18n/ko.js)와 [홈 본문](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/src/pages/landing-data.js)을 기준으로 합니다.

| 표기 | 쓰는 곳 |
| --- | --- |
| 키 없이 호출 | 개인 키가 없어도 호출할 수 있는 API |
| 내 인증키 | 사용자가 제공기관에서 발급받은 키 |
| MCP 연결 | AI 앱에 MCP 주소를 추가하는 작업 |
| Claude·ChatGPT·Gemini | 지원 앱을 함께 열거할 때의 순서 |
| 공공데이터 API | 호출 대상 |
| 제공기관 | 데이터를 제공하는 기관 |

## 7. 금지 패턴

### 시각

[§11 전체 규칙](../DESIGN.md#11-anti-slop-prohibitions)을 검토할 때 다음 항목을 확인합니다.[^visual]

- 두 번째 장식색, 색조가 섞인 중립색, 다른 제품의 시각 자산
- 그라데이션, 반투명 표면, 배경 흐림
- 발광 효과, 네온 테두리, 일반 카드의 기본·호버 그림자
- 가짜 브라우저·터미널 창
- 가짜 활동 표시, 근거 없는 지표·응답 시간
- 제목이나 워드마크 끝의 장식용 문장부호
- 자동 반복 효과와 장식용 등장 애니메이션
- 의미 없는 카드 중첩과 제품 예시를 대신하는 장식 이미지
- 이모지, 장식용 AI 아이콘, 제목 위의 장식용 대문자
- 제목·문단·히어로의 가운데 정렬
- 색만으로 전달하는 상태와 다크 전용 컴포넌트
- 공유 토큰을 대신하는 임의 값과 사용자 화면에 노출한 내부 인프라 명칭

### 카피

[웹 검사기](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/scripts/slop-scan.mjs#L49-L70)가 랜딩·대시보드·위젯 소스에서 찾는 패턴입니다. 첫 묶음은 랜딩에만 적용합니다. [이모지 검사](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/scripts/slop-scan.mjs#L99)도 세 곳에 적용합니다.

```text
LANDING_COPY_PATTERNS
/무료 체험 키|바로 사용|무료로 바로 시험/

COPY_PATTERNS
/각각\s*설명|설명 시작|설명을 시작/
/단계별로 안내|하나씩 설명|차근차근/
/알려\s?드립니다|안내해\s?드립니다|도와\s?드립니다/
/살펴보겠습니다|알아볼까요|볼까요|시작해\s?봅시다|함께\s?해\s?보세요/
/지금 바로|바로 시작|시작해\s?보세요/
/여러분/
/완료!|시작!/
/간단합니다|간편하게|손쉽게|빠르게/
/Live examples|Start instantly|right away|Try it now|Is it really free|Coming soon|출시 예정|ready-to-use|commercial-grade/i

AI_TELL_PATTERNS
/lorem\s+ipsum/i
/as an AI|as a language model|I'?m sorry,? but I/i
/placeholder\s+(text|copy|content|data)|dummy\s+(text|copy|data)/i
```

추가 마케팅 금지 문구와 원라이너는 TBD([EDD-934](https://linear.app/eddykr/issue/EDD-934))입니다.

## 8. 소셜·OG 이미지

[기본 OG](../assets/brand/og-default.svg)는 1200×630 단색 배경에 마크, 워드마크, 제목만 배치합니다.[^logo] [페이지별 생성기](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/scripts/gen-og.mjs#L34-L53)는 한국어·영어 제목과 부제를 확인합니다. 제목은 마침표 없이 [두 줄 이내](https://github.com/bridger-kr/bridger-web/blob/42b2e9fd16c44d2c3fd1727e69d259aeeb7c4bac/landing/scripts/og-lib.mjs#L3-L5)로 맞춥니다.

[페이지별 OG 규격 EDD-1020](https://linear.app/eddykr/issue/EDD-1020) · [런칭 이미지와 데모 GIF 규격 EDD-1013](https://linear.app/eddykr/issue/EDD-1013)

### English summary

Use the original Bridger wordmark at least 20px tall or the mark at least 16px square. Leave a quarter of the mark’s width clear on every side. Keep the symbol fixed and switch the wordmark for dark backgrounds. Use Pretendard Variable for prose and JetBrains Mono for code. Reserve persimmon for the brand and interaction cues. Name the action and give a recovery step on errors. Avoid decorative effects, invented metrics and urgency. Use the 1200×630 OG template.

[^name]: [DESIGN.md §3, 29–47행](https://github.com/bridger-kr/bridger-design-system/blob/6b467f0ad72cad81b04a5db3906ee6ff7c530a3f/DESIGN.md#L29-L47)
[^visual]: [DESIGN.md §11, 432–455행](https://github.com/bridger-kr/bridger-design-system/blob/6b467f0ad72cad81b04a5db3906ee6ff7c530a3f/DESIGN.md#L432-L455)
[^logo]: [DESIGN.md §15, 575–603행](https://github.com/bridger-kr/bridger-design-system/blob/6b467f0ad72cad81b04a5db3906ee6ff7c530a3f/DESIGN.md#L575-L603)
