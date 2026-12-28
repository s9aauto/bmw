#!/usr/bin/env python3
"""S9 정비제원 — BMW 4series 번들(공통 틀)에서 다른 브랜드의 차종 번들(js/css)을 생성한다 (2026-12-28).

왜: 열람권·구독 잠금·구독자 로그인·트러블노트 공개 범위 같은 회원제 기능은 모두 pages/4series.js 에 들어 있다
    (BMW 19개 시리즈는 tools/build_series.py 가 같은 틀에서 생성). 다른 브랜드도 같은 틀을 쓰되,
      · 브랜드마다 다른 부분(이름·주소·변속기 계열·오일 규격·가격표·제원표 줄)은 tools/brands/<brand>.py 의 규칙으로 바꿔 끼우고
      · 차종마다 다른 값(루트 id·시리즈 키·이름·세대 이미지 등)은 tools/brands/<brand>_models.json 에서 읽는다.
    그래서 4series.js 를 고치면 이 스크립트를 다시 돌리는 것만으로 다른 브랜드 화면도 같이 따라온다.

사용:  python3 tools/build_brand.py mb ../benz/pages                 # 벤츠 25개 차종 js/css 를 ../benz/pages 에 씀
       python3 tools/build_brand.py mb ../benz/pages e_class gle      # 일부만
       python3 tools/build_brand.py mb ../benz/pages --tag 20261228a  # 파일 머리말에 적을 판 이름
순서:  pages/4series.js(공통) 또는 tools/brands/<brand>.py 수정 → 이 스크립트 → node tools/test_brand.js <brand> <out>
       → 브랜드 저장소 커밋·푸시 → Supabase 표 s9_page_versions(key=브랜드 저장소 이름)의 v·ref·series 갱신 (즉시 반영, 퍼지 불필요)

틀에서 바꿀 자리를 찾지 못하면(4series.js 가 바뀌어 기준 문장이 없어졌으면) 바로 멈춘다 — 조용히 틀린 파일을 만들지 않기 위해.
"""
import importlib.util
import json
import pathlib
import re
import sys

sys.dont_write_bytecode = True   # tools/brands/ 에 __pycache__ 를 만들지 않음
ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "pages"
BRANDS = ROOT / "tools" / "brands"
TEMPLATE_KEY = "4series"


class Patcher:
    """틀 문자열에 '정해진 개수만큼 있어야 하는' 치환을 적용한다. 개수가 다르면 멈춘다."""

    def __init__(self, text, tag):
        self.s = text
        self.tag = tag

    def die(self, msg):
        raise SystemExit(f"[{self.tag}] {msg}")

    def rep(self, old, new, count=1, what=""):
        n = self.s.count(old)
        if n != count:
            self.die(f"틀에서 '{what or old[:70]}' {count}개 기대, 실제 {n}개")
        self.s = self.s.replace(old, new)

    def sub(self, pattern, new, count=1, flags=0, what=""):
        n = len(re.findall(pattern, self.s, flags))
        if n != count:
            self.die(f"틀에서 /{what or pattern[:70]}/ {count}개 기대, 실제 {n}개")
        self.s = re.sub(pattern, lambda m: new, self.s, flags=flags)

    def between(self, start, end, new, what=""):
        """start 로 시작하는 곳부터 end 바로 앞까지를 new 로 바꾼다 (start·end 는 각각 한 번만 나와야 함)."""
        if self.s.count(start) != 1 or self.s.count(end) != 1:
            self.die(f"틀에서 구간 '{what or start.strip()[:50]}' 의 시작/끝을 찾지 못함 ({self.s.count(start)}/{self.s.count(end)})")
        i, j = self.s.index(start), self.s.index(end)
        if j <= i:
            self.die(f"구간 '{what}' 순서 이상")
        self.s = self.s[:i] + new + self.s[j:]

    def line_range(self, first_startswith, last_contains, new, what=""):
        """줄 단위: first 로 시작하는 줄부터 last 를 포함한 줄까지(포함)를 new 로 바꾼다."""
        lines = self.s.split("\n")
        a = [i for i, l in enumerate(lines) if l.lstrip().startswith(first_startswith)]
        b = [i for i, l in enumerate(lines) if last_contains in l]
        if len(a) != 1 or len(b) != 1 or b[0] < a[0]:
            self.die(f"틀에서 줄 구간 '{what or first_startswith[:50]}' 을 찾지 못함 ({len(a)}/{len(b)})")
        self.s = "\n".join(lines[:a[0]] + new.split("\n") + lines[b[0] + 1:])


def load_brand(key):
    path = BRANDS / f"{key}.py"
    if not path.exists():
        raise SystemExit(f"브랜드 규칙 파일이 없음: {path}")
    spec = importlib.util.spec_from_file_location(f"s9_brand_{key}", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    data = json.loads((BRANDS / f"{key}_models.json").read_text(encoding="utf-8"))
    return mod, data


def js_str(v):
    """작은따옴표 JS 문자열 안에 넣을 값 — 따옴표·역슬래시·줄바꿈이 있으면 멈춤(데이터 파일을 고쳐야 함)."""
    v = str(v)
    if re.search(r"['\\\n\r]", v):
        raise SystemExit(f"값에 따옴표/역슬래시/줄바꿈이 있음: {v!r}")
    return v


def hero_default(m, placeholder):
    for g in m["gens"]:
        if g.get("img"):
            return g["img"]
    return m.get("page_img") or placeholder


def render(tpl, B, m, data, tag):
    p = Patcher(tpl, f"{B.KEY}:{m['key']}")
    S, KR = js_str(B.SHORT), js_str(B.KR)
    root, series, label, kr = js_str(m["root"]), js_str(m["series"]), js_str(m["label"]), js_str(m["kr"])
    placeholder = m.get("placeholder_img") or data["placeholder_img"]   # 차종마다 실루엣이 다르면(폭스바겐: 해치백·세단·쿠페·SUV) 차종 값이 먼저
    if re.search(r'["\\\n]', placeholder):
        p.die("placeholder_img 에 큰따옴표/역슬래시가 있음")

    # ── 머리말 (첫 4줄) ──
    head = p.s.split("\n", 4)
    if not head[0].startswith("/* S9 BMW 정비제원 페이지 — 4series"):
        p.die("틀의 머리말이 예상과 다름: " + head[0][:60])
    p.s = "\n".join([
        f"/* S9 {KR} 정비제원 페이지 — {m['key']} (jsDelivr 로더용 · BMW 4series 틀에서 생성 {tag} · s9aauto/bmw tools/build_brand.py)",
        f"   아임웹 코드 위젯: <section id=\"{root}\" data-token=\"(회원 토큰)\"></section> + 같은 이름의 .css 링크 + 이 파일",
        "   회원 토큰은 이 파일에 없음 — 루트 요소의 data-token(또는 window.S9_MEMBER_TOKEN)에서 읽는다",
        f"   이 파일은 생성물 — 고칠 때는 s9aauto/bmw 의 pages/4series.js(공통) · tools/brands/{B.KEY}.py(브랜드 규칙) · tools/brands/{B.KEY}_models.json(차종 값)을 고친 뒤 다시 생성 */",
    ]) + "\n" + head[4]

    # ── 루트 ──
    p.rep('var ID="s9-bmw-4-series-page"', f'var ID="{root}"', 1, "ID")
    p.rep("root.classList.add('s9-bmw-page');", f"root.classList.add('{B.PAGE_CLASS}');", 1, "page class")
    p.rep("document.getElementById('s9-bmw-4-series-page')", f"document.getElementById('{root}')", 1, "root2")

    # ── 정적 HTML(루트 innerHTML 한 줄) 안의 문구 ──
    lines = p.s.split("\n")
    hi = [i for i, l in enumerate(lines) if l.lstrip().startswith("if(!root.getAttribute('data-s9-ready')){ root.innerHTML=")]
    if len(hi) != 1:
        p.die(f"틀의 innerHTML 줄을 못 찾음 ({len(hi)})")
    h = lines[hi[0]]

    def hrep(pat, new, what):
        nonlocal h
        if len(re.findall(pat, h)) != 1:
            p.die(f"정적 HTML '{what}' 1개 기대, 실제 {len(re.findall(pat, h))}개")
        h = re.sub(pat, lambda _m: new, h, count=1)

    for k in ("html_eyebrow", "html_title", "html_alt", "html_code", "html_cap"):
        if re.search(r'["\\<>\n]', m[k]):
            p.die(f"{k} 값에 쓸 수 없는 글자: {m[k]!r}")
    hrep(r'id=\\"s9Eyebrow\\">[^<]+</div>', 'id=\\"s9Eyebrow\\">' + m["html_eyebrow"] + '</div>', "eyebrow")
    hrep(r'id=\\"s9Title\\">[^<]+</h1>', 'id=\\"s9Title\\">' + m["html_title"] + '</h1>', "title")
    hrep(r'src=\\"https://cdn\.imweb\.me/[^\\"]+\\" alt=\\"BMW [^\\"]+\\"', 'src=\\"' + hero_default(m, placeholder) + '\\" alt=\\"' + m["html_alt"] + '\\"', "hero img")
    hrep(r'id=\\"s9CarCode\\">[^<]+</div>', 'id=\\"s9CarCode\\">' + m["html_code"] + '</div>', "car code")
    hrep(r'letter-spacing:\.12em\\">[^<]+</div>', 'letter-spacing:.12em\\">' + m["html_cap"] + '</div>', "caption")
    lines[hi[0]] = h
    p.s = "\n".join(lines)

    # ── 시리즈 키 · 이름 규칙 ──
    p.rep('series: "bmw_4",', f'series: "{series}",', 2, "series")
    p.line_range("// M모델 판별", "function s9GenTitle(g){", B.labels_js(m), "이름·라벨 규칙")
    p.rep("var gk=(L.generation_key||'bmw_4_f32');", "var gk=(L.generation_key||'');", 1, "기본 세대")
    p.rep("var base=mt.replace('xdrive','').replace('competition','').replace(/\\s+/g,' ').trim();", B.MATCH_ENG_BASE, 1, "모델명 정리")

    # ── 변속기 · 소모품 보강 ──
    p.between("    function s9FixAutoTrans(){\n", "    function s9AddFluidConsumables(){\n", B.TRANS_JS, "s9FixAutoTrans")
    p.between("    function s9AddFluidConsumables(){\n", "    // [v2] Supabase에서 받은 고장수리 작업시간 페이로드를 병합 후 후처리\n", B.CONSUMABLES_JS, "s9AddFluidConsumables")

    # ── 세대 이미지 · 차종 선택 주소 ──
    for g in m["gens"]:
        if not re.fullmatch(r"[a-z0-9_]+", g["key"]) or re.search(r"['\\\s]", g.get("img") or ""):
            p.die(f"세대 이미지 값 이상: {g}")
    gi = ",\n".join(f"      '{g['key']}':'{g.get('img') or ''}'" + "" for g in m["gens"])
    p.sub(r"    const GEN_IMG = \{\n.*?\n    \};\n",
          "    // 세대별 대표 이미지 — 비어 있으면 기본 실루엣(S9_PLACEHOLDER_IMG). 바꿀 때는 tools/brands/" + B.KEY + "_models.json 의 gens[].img\n"
          "    const GEN_IMG = {\n" + gi + "\n    };\n"
          '    const S9_PLACEHOLDER_IMG = "' + placeholder + '";\n', 1, re.S, "GEN_IMG")
    p.rep('const S9_VEHICLE_SELECT_URL = "https://s9a.co.kr/bmw_select";', f"const S9_VEHICLE_SELECT_URL = {B.SELECT_URL_JS};", 1, "선택 주소")
    p.rep("const heroImgFor = k => GEN_IMG[k] || GEN_IMG['bmw_4_g22'] || '';", "const heroImgFor = k => GEN_IMG[k] || S9_PLACEHOLDER_IMG;", 1, "hero")

    # ── 가격표 ──
    p.sub(r"      trans:\[\n.*?\],\n      diff:\{[^\n]*\},\n      transfer:\{[^\n]*\},\n", B.PRICE_TDT, 1, re.S, "내장 가격표 변속기·디퍼런셜·트랜스퍼")
    p.rep("catalog-prices(브랜드 bmw)", f"catalog-prices(브랜드 {B.PRICE_BRAND})", 1, "가격표 주석")
    p.rep("var S9_PRICE_META = { brand:'bmw',", f"var S9_PRICE_META = {{ brand:'{B.PRICE_BRAND}',", 1, "가격표 브랜드")
    p.rep("      if(!d.diff.oils) d.diff.oils={}; if(d.diff.vat==null) d.diff.vat=1.1;",
          "      if(d.diff){ if(!d.diff.oils) d.diff.oils={}; if(d.diff.vat==null) d.diff.vat=1.1; }", 1, "가격표 디퍼런셜 없음 허용")
    p.rep("      d.transfer.total=Math.round(", "      if(d.transfer) d.transfer.total=Math.round(", 1, "가격표 트랜스퍼 없음 허용")
    p.between("    function s9PriceMatch(v,f){\n", "    function s9AgmFor(cap){", B.PRICE_MATCH_JS, "s9PriceMatch")
    p.rep("sub='라베놀 DTF-1 · VAT 포함';", f"sub='{js_str(B.TRANSFER_SUB)}';", 1, "트랜스퍼 가격 설명")

    # ── 제목 · 버튼 · 요약 ──
    p.rep("`BMW · ${esc(s9GenLabel(g))} ${esc(g.codes)} · KR`", "`" + B.EYEBROW + " · ${esc(s9GenLabel(g).toUpperCase())} ${esc(g.codes)} · KR`", 1, "eyebrow(상세)")
    p.rep("`BMW ${s9Model(v.model_type)}`", "`" + S + " ${s9Model(v.model_type)}`", 1, "title(상세)")
    p.rep('">BMW 차종 선택</a>\'', '">' + js_str(B.SELECT_LABEL) + "</a>'", 2, "차종 선택 버튼")
    p.rep("textContent = 'BMW · 4 SERIES · KR'", f"textContent = '{js_str(m['html_eyebrow'])}'", 1, "eyebrow(목록)")
    p.rep("('BMW '+S9_LABEL+' 통합검색')", f"('{S} '+S9_LABEL+' 통합검색')", 1, "통합검색 제목")
    p.rep("summaryItem('시리즈','4 Series')", f"summaryItem('{js_str(B.SUMMARY_LABEL)}','{label}')", 1, "summary")
    p.rep("`<b>BMW ${esc(s9Model(v.model_type))}</b>`", "`<b>" + S + " ${esc(s9Model(v.model_type))}</b>`", 1, "상세 바")
    p.rep("'BMW '+s9Model(", f"'{S} '+s9Model(", 8, "'BMW '+s9Model(")
    p.rep('"BMW "+s9Model(', f'"{S} "+s9Model(', 2, '"BMW "+s9Model(')
    p.rep("   // 예: BMW 4 420d (F32 · N47D20)", "", 1, "예시 주석")

    # ── 세대 키에서 시리즈 접두어 떼기 (BMW 는 bmw_<시리즈>_ 정규식, 다른 브랜드는 시리즈 키에 밑줄이 들어갈 수 있음) ──
    p.rep("String(v.generation_key).replace(/^bmw_[a-z0-9]+_/,'')", "String(v.generation_key).replace(S9_CATALOG.series+'_','')", 2, "세대 키 접두어")
    p.rep("String(g.generation_key||'').replace(/^bmw_[a-z0-9]+_/,'')", "String(g.generation_key||'').replace(String(g.series||'')+'_','')", 1, "세대 키 접두어(내 요청)")
    p.sub(r"^    function s9StLabel\(series\)\{.*$", B.st_label_js(data["models"]), 1, re.M, "s9StLabel")

    # ── 제안 폼 · 작업명 배지 · 상품 주소 · 제원표 ──
    p.rep("공식 매뉴얼(ISTA·KSD 등)", js_str(B.CONTRIB_SRC), 1, "제안 근거")
    p.rep("예: xDrive 포함 · 서브프레임 내림 · ISTA 11 12 040 기준", js_str(B.CONTRIB_MEMO), 1, "제안 메모 예시")
    p.rep(r"var code_=(nm.match(/G[AS]\d[A-Z0-9]*(?:\s*\([^)]*\))?|DTF-?\d|MSP\/?A|OSP|\bG[1-5]\b|ATF\s?\d\+?|Hypoid Axle Oil(?:\s*G\d)?/i)||[''])[0].trim();",
          "var code_=(nm.match(/" + B.JOB_CODE_RE + "/i)||[''])[0].trim();", 1, "작업명 규격 배지")
    p.rep("var S9_ITEM_BASE = 'https://s9a.co.kr/bmw_item/?idx=';   // BMW 상품(판매) 페이지.", f"var S9_ITEM_BASE = '{js_str(B.ITEM_BASE)}';   // {KR} 상품(판매) 페이지.", 1, "상품 주소")
    p.rep("if(/^\\/?bmw_item/i.test(u))", f"if(/^\\/?{B.ITEM_PATH}/i.test(u))", 1, "상품 경로")
    p.rep("          ['엔진형식',v.engine_type],['기통',v.cylinders],['연식',v.model_year]].filter(r=>r[1]);", B.SPEC_ROWS_TAIL, 1, "제원표")

    # ── AI 검색 · 수정요청 ──
    p.rep("series:'BMW 4\\uc2dc\\ub9ac\\uc988'", f"series:'{js_str(B.series_kr(m))}'", 2, "AI 시리즈명")
    p.rep("'s9a.co.kr 4\\uc2dc\\ub9ac\\uc988 \\uc815\\ube44\\uc81c\\uc6d0'", f"'s9a.co.kr {js_str(B.series_kr(m))} 정비제원'", 2, "출처")
    p.rep("S9_REQ_SERIES = 'bmw_4'", f"S9_REQ_SERIES = '{series}'", 1, "S9_REQ_SERIES")
    p.rep("'<b>BMW 4</b> \\u00b7 '+esc(c.generation)", f"'<b>{js_str(m['ai_head1'])}</b> \\u00b7 '+esc(c.generation)", 1, "ai_head1")
    p.rep("'<b>BMW 4\\uc2dc\\ub9ac\\uc988</b> \\u00b7 \\ucc28\\ub7c9 \\ubbf8\\uc120\\ud0dd'", f"'<b>{js_str(m['ai_head2'])}</b> \\u00b7 \\ucc28\\ub7c9 \\ubbf8\\uc120\\ud0dd'", 1, "ai_head2")
    for k in ("ai_chips_model", "ai_chips_none"):
        el = r"(?:'[^'\\\n]*'|\(\(c&&c\.fuel==='Electric'\)\?'[^'\\\n]*':'[^'\\\n]*'\))"   # 문자열, 또는 전기차일 때만 다른 문구를 고르는 식(포르쉐)
        if not re.fullmatch(r"\[" + el + r"(?:," + el + r")*\]", m[k]):
            p.die(f"{k} 형식 이상: {m[k]!r}")
    p.sub(r"^(\s*)\? \['.*'\]$", "        ? " + m["ai_chips_model"], 1, re.M, "AI 예시(차종 선택)")
    p.sub(r"^(\s*): \['.*'\];$", "        : " + m["ai_chips_none"] + ";", 1, re.M, "AI 예시(미선택)")
    p.rep("placeholder=\"\\uc608: 6.5L \\ub610\\ub294 LL-04 5W-30\"", f"placeholder=\"{js_str(B.FIX_PLACEHOLDER)}\"", 1, "수정요청 예시")

    # ── 오일·용량 탭 줄 이름: 다른 브랜드 데이터는 고전압 배터리(kWh)도 '배터리 용량' 줄에 들어 있다 → 틀의 '배터리 (12V)' 표준 이름을 붙이면 틀린 표기가 되므로 '고전압 배터리'로 (BMW 데이터는 처음부터 '고전압 배터리' 줄이 따로 있음) ──
    p.rep("(v.fluids||[]).forEach(function(f){ var s=(f.system||'').trim(); if(FMAP[s]){ f._system_raw=s; f.system=FMAP[s]; } });",
          "(v.fluids||[]).forEach(function(f){ var s=(f.system||'').trim(); if(s==='배터리 용량' && (/kwh/i.test(f.unit||'')||/고전압/.test(f.fluid_name||''))){ f._system_raw=s; f.system='고전압 배터리'; return; } if(FMAP[s]){ f._system_raw=s; f.system=FMAP[s]; } });",
          1, "오일·용량 줄 이름(고전압 배터리)")

    # ── 브랜드 전용 보정 (있을 때만): tools/brands/<brand>.py 의 extra(p, m) — 틀에 없는 그 브랜드만의 동작을 옮길 때 ──
    if hasattr(B, "extra"):
        B.extra(p, m)

    # ── 남은 BMW 흔적 점검: 코드에 BMW/bmw 가 남아 있으면 멈춤 (주석은 // 뒤에 있는 것만 허용) ──
    left = []
    body = p.s.split("\n")
    for i, line in enumerate(body[4:], start=5):
        code = line
        if i != hi[0] + 1:                       # 정적 HTML 줄은 통째로 검사
            code = re.sub(r"\s//(?!\w*\.).*$", "", line) if "//" in line else line   # 줄 끝 주석 제거 (https:// 는 남김)
            if line.lstrip().startswith("//") or line.lstrip().startswith("*"):
                code = ""
        if re.search(r"BMW|bmw_|s9-bmw|bmw_select|bmw_item|4 SERIES|'4 Series'|\\bM4\\b", code):
            left.append((i, code.strip()[:130]))
    if left:
        for l in left:
            print("  남은 BMW 흔적:", l)
        p.die(f"BMW 흔적 {len(left)}건")
    return p.s


def render_css(tpl_css, B, m, tag):
    first, rest = tpl_css.split("\n", 1)
    if not first.startswith("/* S9 BMW 정비제원 페이지 — 4series"):
        raise SystemExit("css 틀 머리말이 예상과 다름")
    s = f"/* S9 {B.KR} 정비제원 페이지 — {m['key']} (BMW 4series.css 에서 생성 {tag} · s9aauto/bmw tools/build_brand.py) */\n" + rest
    if "#s9-bmw-4-series-page" not in s:
        raise SystemExit("css 틀에 루트 선택자가 없음")
    s = s.replace("#s9-bmw-4-series-page", "#" + m["root"])
    if "s9-bmw" in s:
        raise SystemExit(f"[{m['key']}] css 에 BMW 흔적")
    if hasattr(B, "extra_css"):      # 브랜드 전용 css (있을 때만)
        s += B.extra_css(m)
    return s


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    tag = "dev"
    if "--tag" in sys.argv:
        tag = sys.argv[sys.argv.index("--tag") + 1]
        args = [a for a in args if a != tag]
    if len(args) < 2:
        raise SystemExit(__doc__)
    brand_key, out_dir, keys = args[0], pathlib.Path(args[1]), args[2:]
    B, data = load_brand(brand_key)
    tpl = (PAGES / f"{TEMPLATE_KEY}.js").read_text(encoding="utf-8")
    tpl_css = (PAGES / f"{TEMPLATE_KEY}.css").read_text(encoding="utf-8")
    models = [m for m in data["models"] if not keys or m["key"] in keys]
    if keys and len(models) != len(keys):
        raise SystemExit(f"모르는 차종 키: {set(keys) - {m['key'] for m in models}}")
    out_dir.mkdir(parents=True, exist_ok=True)
    for m in models:
        js = render(tpl, B, m, data, tag)
        css = render_css(tpl_css, B, m, tag)
        (out_dir / f"{m['key']}.js").write_text(js, encoding="utf-8")
        (out_dir / f"{m['key']}.css").write_text(css, encoding="utf-8")
        print(f"  {m['key']:17s} root={m['root']:36s} series={m['series']:27s} gens={len(m['gens'])} img={sum(1 for g in m['gens'] if g.get('img'))} js={len(js.encode()):,}b")
    print(f"done: {brand_key} {len(models)}개 → {out_dir}")


if __name__ == "__main__":
    main()
