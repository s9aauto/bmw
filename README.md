# s9aauto/bmw — BMW 정비제원 페이지 (아임웹 jsDelivr 로더용)

아임웹 코드 위젯에는 **로더 3줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
파일을 고쳐 push 한 뒤 퍼지 주소를 한 번 열면 20개 시리즈 페이지가 한 번에 반영됩니다 (아임웹은 손대지 않음).

| 폴더 | 내용 |
|---|---|
| `pages/<key>.css` · `pages/<key>.js` | 시리즈별 번들 (1series … 8series, x1 … x7, xm, z4, i3, i8, ix) — 빌드 261207_v6 |
| `pages/loader.js` | 한 페이지 로더 — `?series=` 로 시리즈 번들 선택, 없으면 차종 선택 화면 |
| `pages/select.css` · `pages/select.js` | BMW 차종 선택 화면 (기존 bmw_select 위젯 디자인·검색·탭·이미지 그대로, 링크만 `?series=`) |
| `tools/split_loader.py` | 빌더가 만든 단일 HTML → `pages/` 분리 스크립트 |
| `bmw_*_data.js` | (구) 2026-06 작업시간 외부 데이터 — 지금 페이지는 Supabase 에서 읽으므로 사용하지 않음 |

## 권장: 한 페이지 로더 (아임웹 페이지 1개 · 주소의 ?series= 로 시리즈 선택)
```html
<section id="s9-bmw-page" data-token="(회원 토큰)"></section>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/loader.js"></script>
```
- `s9a.co.kr/bmw_data?series=7series` → 7시리즈, `?series=x5` → X5 (`?s=7` · `?series=bmw_7` · `#x5` 도 인식)
- `?series=` 가 없으면 같은 자리에 **BMW 차종 선택** 화면(기존 bmw_select 위젯 그대로 · `select.css/js`)을 띄움 → 카드를 누르면 `?series=` 가 붙어 열림
- 그래서 **`s9a.co.kr/bmw_select` 페이지의 코드 위젯을 이 2줄로 바꾸면 끝** — 선택 화면과 20개 시리즈 제원이 한 페이지(`/bmw_select?series=7series` …)에서 동작. 제원 화면의 "BMW 차종 선택" 버튼은 `/bmw_select`(선택 화면)로 돌아옴
- 차종 카드의 이미지·연식 문구는 `select.js` 의 `bmwModels` 에서 고침
- `loader.js` 가 `pages/<key>.css|js` 를 불러오므로 시리즈 번들을 바꿔도 아임웹은 그대로. 시리즈를 추가할 때만 `loader.js` 의 SERIES 목록에 한 줄 추가

## (대안) 시리즈별 페이지 로더 (아임웹 페이지 20개 · 시리즈마다 `<key>` 와 루트 id 만 다름)
```html
<section id="s9-bmw-7-series-page" data-token="(회원 토큰)"></section>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/7series.css">
<script src="https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/7series.js"></script>
```
| key | 루트 id | 아임웹 페이지 |
|---|---|---|
| 1series ~ 8series | `s9-bmw-1-series-page` … `s9-bmw-8-series-page` | `/1_series_data` … `/8_series_data` |
| x1 ~ x7, xm, z4 | `s9-bmw-x1-series-page` … `s9-bmw-z4-series-page` | `/x1_series_data` … |
| i3, i8, ix | `s9-bmw-i3-series-page` … | `/i3_series_data` … |

- **회원 토큰은 저장소에 없습니다.** 루트 `<section>` 의 `data-token` 으로 넣습니다 (없으면 콘솔 경고 + 데이터 조회 실패).
- 루트 `<section>` 을 빼먹으면 스크립트가 제자리에 만들지만, 토큰을 넣으려면 직접 두는 쪽이 맞습니다.

## 수정 → 반영 순서
1. 원본(빌더 `build_series_*.py` + 패치, 비공개 보관)에서 고치고 20개 HTML 재빌드
2. `python3 tools/split_loader.py --out pages dist/*_v6.html`
3. 번들만 먼저 커밋·푸시: `git add pages/<key>.js pages/<key>.css && git commit && git push` → 그 커밋 SHA(40자, `git rev-parse HEAD`)를 적어 둠
4. `pages/versions.json` 에 `"ref": "<그 SHA>"` 를 넣고 버전(`v`, 바꾼 시리즈의 `series.<key>`)을 올림. `loader.js` 의 `V`/`VS` 내장값도 같은 값으로 → 커밋·푸시
   - 로더는 매번 이 표를 읽어 **번들(css/js)과 선택 화면을 `@main` 이 아니라 `@<ref 커밋>` 주소에서 받음** (2026-12-26부터). 커밋 주소는 jsDelivr 가 처음 요청 때 GitHub 에서 그대로 가져와 영구 캐시(immutable)하므로 번들 파일은 퍼지가 필요 없고, css 와 js 가 다른 판으로 섞여 나오지 않음
   - `?v=` 는 방문자 브라우저 캐시용으로만 그대로 붙음
5. 퍼지(jsDelivr 캐시 비우기) — 브라우저에서 한 번 열기: `https://purge.jsdelivr.net/gh/s9aauto/bmw@main/pages/versions.json` (로더를 고쳤을 때만 `…/loader.js` 도). 안 열면 최대 12시간 뒤 반영
   - 참고: `@main` 주소는 퍼지를 해도 jsDelivr 원본 캐시가 몇 분~몇 시간 예전 판을 주는 일이 있음(2026-12-26 확인: `4series.js` 가 두 커밋 전 판으로 옴). 그래서 번들은 `ref` 커밋 주소로 받는 구조로 바꿈. `versions.json` 이 예전 판으로 와도 "한 판 전의 짝이 맞는 번들"이 열릴 뿐 깨지지 않음
6. 되돌리기: `versions.json` 의 `ref` 를 이전 커밋 SHA 로 되돌려 푸시 → versions.json 퍼지 (번들 파일은 그대로 두어도 됨)

## 데이터·서버
- Supabase 프로젝트 Edge Function: `catalog`(제원·소모품·오일·작업시간) · `labor-search` · `method-docs`(작업 매뉴얼·작업영상) · `known-issues`(트러블노트) · `catalog-prices`(가격표) · `ai-search`
- 데이터 수정은 Supabase 표에서 직접 → 페이지 즉시 반영 (페이지 파일 수정 불필요)
