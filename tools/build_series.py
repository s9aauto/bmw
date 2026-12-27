#!/usr/bin/env python3
"""S9 BMW 정비제원 — 4series 번들을 원본 틀로 삼아 나머지 시리즈 번들(js/css)을 생성한다 (2026-12-28).

왜: 1·2층(근접 참고값·AI 요약 카드)·데이터 현황·직접 제안 폼·탭 정리·열람권 UI 등 모든 개선이 4series.js 에 먼저 들어간다.
    시리즈별로 다른 것은 상수 몇 줄(루트 id, 시리즈 키, 라벨, M모델 정규식, 유압 PS 세대, 기본 세대, 변속기 기본 규칙,
    세대 이미지, 문구 몇 개, AI 예시 질문)뿐이므로, 그 값만 각 시리즈의 기존 파일에서 읽어 4series 틀에 끼운다.

사용:  python3 tools/build_series.py            # 19개 시리즈 js/css 를 pages/ 에 다시 씀 (4series 는 손대지 않음)
       python3 tools/build_series.py 3series x5   # 일부만
순서:  4series.js/css 수정 → 이 스크립트 → jsdom 테스트(tools/test_series.js) → 커밋·푸시 → s9_page_versions(key bmw) 갱신
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "pages"
TEMPLATE_KEY = "4series"
SERIES = ["1series", "2series", "3series", "5series", "6series", "7series", "8series",
          "x1", "x2", "x3", "x4", "x5", "x6", "x7", "xm", "z4", "i3", "i8", "ix"]
VERSION_TAG = "20261228a"


def one(pattern, text, flags=0, what=""):
    m = re.findall(pattern, text, flags)
    if len(m) != 1:
        raise SystemExit(f"[{what or pattern}] 기대 1개, 실제 {len(m)}개")
    return m[0]


def extract(old: str, key: str) -> dict:
    c = {"key": key}
    c["n"] = one(r'var ID="s9-bmw-([^"]+)-series-page"', old, 0, key + " ID")
    c["series"] = re.findall(r'series: "(bmw_[a-z0-9]+)",', old)[0]
    c["m_re"] = one(r'^\s*var S9_M_RE = .*$', old, re.M, key + " S9_M_RE")
    c["hyd"] = one(r'^\s*var S9_HYD_PS = .*$', old, re.M, key + " S9_HYD_PS")
    c["label"] = one(r'^\s*var S9_LABEL = .*$', old, re.M, key + " S9_LABEL")
    c["gk"] = one(r"var gk=\(L\.generation_key\|\|'([^']+)'\)", old, 0, key + " gk")
    zf = re.search(r"if\(!f\)\{\n(.*?)\n(\s*)\}\n\s*f=f\|\|'ZF8HP';", old, re.S)
    if not zf:
        raise SystemExit(f"[{key}] zfFamily 블록을 찾지 못함")
    c["zf_inner"] = zf.group(1)
    c["gen_img"] = one(r"const GEN_IMG = \{\n(.*?)\n\s*\};", old, re.S, key + " GEN_IMG")
    c["hero"] = one(r"GEN_IMG\[k\] \|\| GEN_IMG\['([^']+)'\]", old, 0, key + " hero")
    c["eyebrow"] = one(r"textContent = '(BMW · [^']+ · KR)'", old, 0, key + " eyebrow")
    c["summary"] = one(r"summaryItem\('시리즈','([^']+)'\)", old, 0, key + " summary")
    sk = re.findall(r"series:'(BMW [^']+)'", old)
    if len(sk) != 2 or sk[0] != sk[1]:
        raise SystemExit(f"[{key}] series:'BMW …' 2곳 기대, {sk}")
    c["series_kr"] = sk[0]
    src = re.findall(r"'s9a\.co\.kr ([^']+)'", old)
    if len(src) != 2 or src[0] != src[1]:
        raise SystemExit(f"[{key}] 's9a.co.kr …' 2곳 기대, {src}")
    c["source_kr"] = src[0]
    c["req_series"] = one(r"S9_REQ_SERIES = '([^']+)'", old, 0, key + " S9_REQ_SERIES")
    c["ai_head1"] = one(r"'<b>(BMW [^<']+)</b> \\u00b7 '\+esc\(c\.generation\)", old, 0, key + " ai_head1")
    c["ai_head2"] = one(r"'<b>(BMW [^<']+)</b> \\u00b7 \\ucc28\\ub7c9 \\ubbf8\\uc120\\ud0dd'", old, 0, key + " ai_head2")
    c["ai_examples"] = one(r"^(\s*: \['.*'\];)$", old, re.M, key + " ai_examples")
    # 정적 HTML(루트 innerHTML 한 줄) 안의 시리즈 문구
    html = one(r"^\s*if\(!root\.getAttribute\('data-s9-ready'\)\)\{ root\.innerHTML=\".*$", old, re.M, key + " innerHTML")
    c["html_eyebrow"] = one(r'id=\\"s9Eyebrow\\">([^<]+)</div>', html, 0, key + " html eyebrow")
    c["html_title"] = one(r'id=\\"s9Title\\">([^<]+)</h1>', html, 0, key + " html title")
    c["html_hero"] = one(r'src=\\"(https://cdn\.imweb\.me/[^\\"]+)\\" alt=\\"(BMW [^\\"]+)\\"', html, 0, key + " html hero")
    c["html_code"] = one(r'id=\\"s9CarCode\\">([^<]+)</div>', html, 0, key + " html code")
    c["html_cap"] = one(r'letter-spacing:\.12em\\">([^<]+)</div>', html, 0, key + " html cap")
    return c


def render(tpl: str, c: dict) -> str:
    s = tpl

    def rep(old, new, count=1, what=""):
        nonlocal s
        n = s.count(old)
        if n != count:
            raise SystemExit(f"[{c['key']}] 틀에서 '{what or old[:60]}' {count}개 기대, 실제 {n}개")
        s = s.replace(old, new)

    # 머리말 (첫 4줄)
    head_old = s.split("\n", 4)
    assert head_old[0].startswith("/* S9 BMW 정비제원 페이지 — 4series"), head_old[0]
    new_head = [
        f"/* S9 BMW 정비제원 페이지 — {c['key']} (jsDelivr 로더용 · 4series 틀에서 생성 {VERSION_TAG} · tools/build_series.py)",
        f"   아임웹 코드 위젯: <section id=\"s9-bmw-{c['n']}-series-page\" data-token=\"(회원 토큰)\"></section> + 같은 이름의 .css 링크 + 이 파일",
        "   회원 토큰은 이 파일에 없음 — 루트 요소의 data-token(또는 window.S9_MEMBER_TOKEN)에서 읽는다",
        "   수정은 pages/4series.js 에서 → tools/build_series.py 로 전 시리즈 재생성 → push → s9_page_versions(key bmw) 의 ref 갱신 */",
    ]
    s = "\n".join(new_head) + "\n" + head_old[4]

    rep('var ID="s9-bmw-4-series-page"', f'var ID="s9-bmw-{c["n"]}-series-page"', 1, "ID")
    rep("document.getElementById('s9-bmw-4-series-page')", f"document.getElementById('s9-bmw-{c['n']}-series-page')", 1, "root2")
    # 정적 HTML 한 줄 안의 문구
    lines = s.split("\n")
    hi = [i for i, l in enumerate(lines) if l.lstrip().startswith("if(!root.getAttribute('data-s9-ready')){ root.innerHTML=")]
    if len(hi) != 1:
        raise SystemExit(f"[{c['key']}] 틀의 innerHTML 줄을 못 찾음 ({len(hi)})")
    h = lines[hi[0]]
    def hrep(pat, new, what):
        nonlocal h
        n = len(re.findall(pat, h))
        if n != 1:
            raise SystemExit(f"[{c['key']}] 정적 HTML '{what}' 1개 기대, 실제 {n}개")
        h = re.sub(pat, new, h, count=1)
    hrep(r'id=\\"s9Eyebrow\\">[^<]+</div>', 'id=\\\\"s9Eyebrow\\\\">' + c["html_eyebrow"] + '</div>', "eyebrow")
    hrep(r'id=\\"s9Title\\">[^<]+</h1>', 'id=\\\\"s9Title\\\\">' + c["html_title"] + '</h1>', "title")
    hrep(r'src=\\"https://cdn\.imweb\.me/[^\\"]+\\" alt=\\"BMW [^\\"]+\\"', 'src=\\\\"' + c["html_hero"][0] + '\\\\" alt=\\\\"' + c["html_hero"][1] + '\\\\"', "hero img")
    hrep(r'id=\\"s9CarCode\\">[^<]+</div>', 'id=\\\\"s9CarCode\\\\">' + c["html_code"] + '</div>', "car code")
    hrep(r'letter-spacing:\.12em\\">[^<]+</div>', 'letter-spacing:.12em\\\\">' + c["html_cap"] + '</div>', "caption")
    lines[hi[0]] = h
    s = "\n".join(lines)
    rep('series: "bmw_4",', f'series: "{c["series"]}",', 2, "series")
    s = re.sub(r'^\s*var S9_M_RE = .*$', lambda m: c["m_re"], s, count=1, flags=re.M)
    s = re.sub(r'^\s*var S9_HYD_PS = .*$', lambda m: c["hyd"], s, count=1, flags=re.M)
    s = re.sub(r'^\s*var S9_LABEL = .*$', lambda m: c["label"], s, count=1, flags=re.M)
    rep("var gk=(L.generation_key||'bmw_4_f32')", f"var gk=(L.generation_key||'{c['gk']}')", 1, "gk")
    zf_old = "          if(!f){\n            // (이 시리즈는 세대별 기본 규칙 없음 — 기본 ZF 8HP 계열)\n          }"
    inner = c["zf_inner"]
    rep(zf_old, "          if(!f){\n" + inner + "\n          }", 1, "zfFamily")
    gi_old = one(r"const GEN_IMG = \{\n(.*?)\n\s*\};", s, re.S, "GEN_IMG(틀)")
    rep(gi_old, c["gen_img"], 1, "GEN_IMG")
    rep("GEN_IMG[k] || GEN_IMG['bmw_4_g22']", f"GEN_IMG[k] || GEN_IMG['{c['hero']}']", 1, "hero")
    rep("textContent = 'BMW · 4 SERIES · KR'", f"textContent = '{c['eyebrow']}'", 1, "eyebrow")
    rep("summaryItem('시리즈','4 Series')", f"summaryItem('시리즈','{c['summary']}')", 1, "summary")
    rep("series:'BMW 4\\uc2dc\\ub9ac\\uc988'", f"series:'{c['series_kr']}'", 2, "series_kr")
    rep("'s9a.co.kr 4\\uc2dc\\ub9ac\\uc988 \\uc815\\ube44\\uc81c\\uc6d0'", f"'s9a.co.kr {c['source_kr']}'", 2, "source_kr")
    rep("S9_REQ_SERIES = 'bmw_4'", f"S9_REQ_SERIES = '{c['req_series']}'", 1, "S9_REQ_SERIES")
    rep("'<b>BMW 4</b> \\u00b7 '+esc(c.generation)", f"'<b>{c['ai_head1']}</b> \\u00b7 '+esc(c.generation)", 1, "ai_head1")
    rep("'<b>BMW 4\\uc2dc\\ub9ac\\uc988</b> \\u00b7 \\ucc28\\ub7c9 \\ubbf8\\uc120\\ud0dd'", f"'<b>{c['ai_head2']}</b> \\u00b7 \\ucc28\\ub7c9 \\ubbf8\\uc120\\ud0dd'", 1, "ai_head2")
    s = re.sub(r"^(\s*: \['.*'\];)$", lambda m: c["ai_examples"], s, count=1, flags=re.M)

    # 남은 4시리즈 흔적 점검
    leftovers = []
    body_start = s.index("\n", s.index("\n", s.index("\n", s.index("\n") + 1) + 1) + 1) + 1   # 머리말 4줄 뒤부터 검사
    for pat in [r"bmw_4\b", r"s9-bmw-4-", r"\b4series\b", r"'BMW 4", r"\\bM4\\b", r"4 SERIES", r"'4 Series'"]:
        for m in re.finditer(pat, s):
            if m.start() < body_start:
                continue
            line = s.count("\n", 0, m.start()) + 1
            leftovers.append((pat, line, s.splitlines()[line - 1].strip()[:100]))
    # 허용: 카테고리 정규화 주석 "1~4시리즈" 는 시리즈 이름이 아님 → '4\b' 패턴에 안 걸림. 그 외는 모두 오류
    if leftovers:
        for l in leftovers:
            print("  남은 4시리즈 흔적:", l)
        raise SystemExit(f"[{c['key']}] 4시리즈 흔적 {len(leftovers)}건")
    return s


def render_css(tpl_css: str, c: dict) -> str:
    s = tpl_css.replace("#s9-bmw-4-series-page", f"#s9-bmw-{c['n']}-series-page")
    first, rest = s.split("\n", 1)
    assert first.startswith("/* S9 BMW 정비제원 페이지 — 4series"), first
    s = f"/* S9 BMW 정비제원 페이지 — {c['key']} (4series.css 에서 생성 {VERSION_TAG} · tools/build_series.py) */\n" + rest
    if "s9-bmw-4-" in s:
        raise SystemExit(f"[{c['key']}] css 에 4시리즈 흔적")
    return s


def main():
    keys = sys.argv[1:] or SERIES
    tpl = (PAGES / f"{TEMPLATE_KEY}.js").read_text(encoding="utf-8")
    tpl_css = (PAGES / f"{TEMPLATE_KEY}.css").read_text(encoding="utf-8")
    for key in keys:
        old = (PAGES / f"{key}.js").read_text(encoding="utf-8")
        c = extract(old, key)
        out = render(tpl, c)
        (PAGES / f"{key}.js").write_text(out, encoding="utf-8")
        (PAGES / f"{key}.css").write_text(render_css(tpl_css, c), encoding="utf-8")
        print(f"  {key:8s} n={c['n']:3s} series={c['series']:7s} label={c['label'].strip()[:24]:26s} gens={len(re.findall('bmw_', c['gen_img']))} zf={'규칙' if c['zf_inner'].strip() and not c['zf_inner'].strip().startswith('//') else '기본'}  → {len(out.splitlines())}줄")
    print("done:", len(keys), "series")


if __name__ == "__main__":
    main()
