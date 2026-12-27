#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
업로드 요청사항 엑셀 생성기 (S9 지식 요청 루프 · 2026-12-26)
  입력: rows.json  = Supabase `select s9_ai_request_rows(180)` 결과(배열)
        raw.json   = 질문 원본(s9_ai_questions 최근 행 배열)
  출력: 업로드요청_BMW_YYYYMMDD.xlsx
    · 요청목록  : 차종(세대)+작업명 단위 1행. 회색 열 = 시스템 키(수정 금지), 노란 열 = 담당자 입력
    · 작성안내  : 채우는 법 · 허용 값 · 업로드 후 처리
    · 질문원본  : AI 질문 기록 그대로(참고)
    · 목록(숨김): 드롭다운 값
사용: python3 make_request_sheet.py rows.json raw.json out.xlsx
"""
import json, sys, datetime
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

FONT = "맑은 고딕"
GREEN = "0B5D3B"; GOLD = "C7A54B"; GRAY = "EDEFF1"; YELLOW = "FFF2CC"; LIGHT = "F6FAF7"
thin = Side(style="thin", color="D9DEE3"); BORDER = Border(left=thin, right=thin, top=thin, bottom=thin)

CATEGORIES = ["11 엔진", "12 엔진 전기", "13 연료공급/제어", "16 연료공급", "17 냉각", "18 배기", "21 클러치", "22 엔진/변속기 마운트",
              "23 수동변속기", "24 자동변속기", "25 변속 기구", "26 추진축", "27 트랜스퍼 케이스", "31 앞차축/전륜가이드", "32 조향장치/차륜정렬",
              "33 뒤차축/후륜구동", "34 브레이크", "35 페달", "36 휠/타이어", "37 서스펜션", "41 차체", "51 차체 장비", "52 시트", "54 선루프/소프트톱",
              "61 일반 전기", "62 계기", "63 조명", "64 히터/에어컨", "65 오디오/내비/정보", "66 운전자보조/카메라", "67 전기식 구동장치",
              "71 액세서리", "72 안전벨트/에어백", "84 통신/텔레매틱", "97 방청/차량보관", "99 기타"]
ACTIONS = ["등록", "보류", "불필요"]
GRADES = ["표준(공식)", "S9실측", "유사차량준용", "담당자추정"]
SCOPES = ["엔진", "공통"]

# (헤더, 너비, 종류)  종류: key=시스템 키(회색) · info=참고(흰색) · in=담당자 입력(노랑) · out=처리결과(연녹)
COLS = [
    ("요청키", 9, "key"), ("시리즈키", 9, "key"), ("세대키", 12, "key"), ("엔진계열", 8, "key"),
    ("차종", 22, "info"), ("세대(코드·연식)", 22, "info"), ("엔진코드", 10, "info"),
    ("문의 작업(AI 정규화)", 24, "info"), ("질문 원문(최근)", 30, "info"), ("질문 수", 7, "info"), ("최근 질문", 15, "info"),
    ("AI 참고 범위(h)", 12, "info"), ("참고 근거", 34, "info"), ("형제 차종 참고값", 44, "info"),
    ("처리 ▼", 9, "in"), ("등록 작업명", 26, "in"), ("구분(카테고리) ▼", 20, "in"), ("적용범위 ▼", 10, "in"),
    ("표준시간(h)", 11, "in"), ("S9시간(h)", 10, "in"), ("출처 ▼", 13, "in"), ("메모(조건·근거)", 28, "in"), ("대체 작업명(동의어 연결)", 22, "in"),
    ("처리결과", 30, "out"),
]
COL_IDX = {h.split(" ▼")[0]: i + 1 for i, (h, _, _) in enumerate(COLS)}

def fill(color): return PatternFill("solid", start_color=color, end_color=color)

def style_header(ws, row, ncols):
    for c in range(1, ncols + 1):
        cell = ws.cell(row=row, column=c)
        cell.font = Font(name=FONT, size=10, bold=True, color="FFFFFF"); cell.fill = fill(GREEN)
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True); cell.border = BORDER
    ws.row_dimensions[row].height = 30

def main(rows_path, raw_path, out_path, carry_path=None, processed_path=None):
    rows = json.load(open(rows_path, encoding="utf-8")) or []
    raw = json.load(open(raw_path, encoding="utf-8")) or []
    carry = json.load(open(carry_path, encoding="utf-8")) if carry_path else {}
    processed = json.load(open(processed_path, encoding="utf-8")) if processed_path else []
    # 이전 파일에서 담당자가 적어 둔 입력을 같은 요청키 행에 이어 붙임 (처리결과가 난 행은 제외)
    for d in rows:
        c = carry.get(d.get("ids", ""))
        if c and not c.get("result"):
            for k, key in (("action", "_action"), ("reg_name", "_reg_name"), ("category", "_category"), ("scope", "_scope"), ("hours", "_hours"), ("s9_hours", "_s9"), ("grade", "_grade"), ("memo", "_memo"), ("alias_to", "_alias")):
                if c.get(k): d[key] = c[k]
    today = datetime.date.today().strftime("%Y-%m-%d")
    wb = Workbook()

    # ── 요청목록 ──
    ws = wb.active; ws.title = "요청목록"
    ws["A1"] = f"S9 정비연구소 · 업로드 요청사항 (회원 AI 질문 기준) · 생성 {today}"
    ws["A1"].font = Font(name=FONT, size=13, bold=True, color=GREEN)
    ws["A2"] = "노란 열만 채우세요. 처리=등록 + 등록 작업명 + 표준시간(또는 S9시간)이 있으면 업로드 시 표에 들어갑니다. 회색 열은 시스템 키라 바꾸지 마세요. 자세한 방법은 '작성안내' 시트."
    ws["A2"].font = Font(name=FONT, size=9.5, color="4B5563")
    H = 4
    for i, (h, w, _) in enumerate(COLS, start=1):
        ws.cell(row=H, column=i, value=h); ws.column_dimensions[get_column_letter(i)].width = w
    style_header(ws, H, len(COLS))
    ws.freeze_panes = ws.cell(row=H + 1, column=COL_IDX["차종"])

    def put(r, key, val, kind):
        c = ws.cell(row=r, column=COL_IDX[key], value=val)
        c.font = Font(name=FONT, size=10, color="6B7280" if kind == "key" else "1F2937")
        c.alignment = Alignment(vertical="top", wrap_text=True, horizontal="center" if key in ("질문 수", "최근 질문", "AI 참고 범위(h)", "처리", "적용범위", "표준시간(h)", "S9시간(h)", "출처") else "left")
        c.border = BORDER
        c.fill = fill({"key": GRAY, "in": YELLOW, "out": LIGHT}.get(kind, "FFFFFF"))
        return c

    def write_row(r, d, example=False):
        kinds = {h.split(" ▼")[0]: k for (h, _, k) in COLS}
        est = ""
        if d.get("est_min") is not None or d.get("est_max") is not None:
            a, b = d.get("est_min"), d.get("est_max")
            est = f"{a}~{b}" if (a is not None and b is not None and a != b) else f"{a if a is not None else b}"
        vals = {
            "요청키": d.get("ids", ""), "시리즈키": d.get("series", ""), "세대키": d.get("generation_key", ""), "엔진계열": d.get("engine_family", "") or "",
            "차종": d.get("model_label", ""), "세대(코드·연식)": " ".join(x for x in [d.get("gen_codes", ""), f"({d['gen_years']})" if d.get("gen_years") else ""] if x),
            "엔진코드": d.get("engine_code", ""), "문의 작업(AI 정규화)": d.get("work_name", ""), "질문 원문(최근)": d.get("last_question", ""),
            "질문 수": d.get("n", ""), "최근 질문": d.get("last_at", ""), "AI 참고 범위(h)": est, "참고 근거": d.get("basis", "") or "",
            "형제 차종 참고값": d.get("refs", "") or "(없음)",
            "처리": d.get("_action", ""), "등록 작업명": d.get("_reg_name", d.get("work_name", "")),
            "구분(카테고리)": d.get("_category", d.get("ref_category", "") or ""), "적용범위": d.get("_scope", "엔진" if d.get("engine_family") else "공통"),
            "표준시간(h)": d.get("_hours", ""), "S9시간(h)": d.get("_s9", ""), "출처": d.get("_grade", ""), "메모(조건·근거)": d.get("_memo", ""),
            "대체 작업명(동의어 연결)": d.get("_alias", ""), "처리결과": d.get("_result", ""),
        }
        for key, kind in kinds.items():
            c = put(r, key, vals.get(key, ""), kind)
            if example: c.font = Font(name=FONT, size=10, italic=True, color="9CA3AF")
        # 행 높이: 줄바꿈이 많은 열(질문·근거·참고값·메모) 기준으로 넉넉히
        import math
        def lines(key, width):
            s = str(vals.get(key, "") or ""); n = 0
            for part in s.split("\n"): n += max(1, math.ceil(len(part) / max(width * 0.9, 1)))
            return n
        widths = {h.split(" ▼")[0]: w for (h, w, _) in COLS}
        nl = max(lines(k, widths[k]) for k in ("질문 원문(최근)", "참고 근거", "형제 차종 참고값", "메모(조건·근거)", "차종", "세대(코드·연식)", "등록 작업명"))
        ws.row_dimensions[r].height = max(30, min(160, 14 * nl + 6))

    # 예시 행(회색 기울임) — 업로드 시 요청키가 '예시'라 무시됨
    write_row(H + 1, {"ids": "예시", "series": "bmw_4", "generation_key": "bmw_4_g22", "engine_family": "B47", "model_label": "BMW 4 420d", "gen_codes": "G22 / G23 / G26 / G82", "gen_years": "2021 - 현재",
                      "engine_code": "B47D20B", "work_name": "엔진 마운트 양쪽 교환", "last_question": "마운트 교환 작업시간", "n": 3, "last_at": "2026-12-26 18:40",
                      "est_min": 2.5, "est_max": 3.6, "basis": "3시리즈 G20 등록값 준용", "refs": "G20 / G21 · B47 · 엔진 양쪽 마운트 교환 3.6h",
                      "_action": "등록", "_reg_name": "엔진 양쪽 마운트 교환", "_category": "22 엔진/변속기 마운트", "_scope": "엔진", "_hours": 3.6, "_s9": 3.0, "_grade": "S9실측",
                      "_memo": "리프트 작업 기준, 서브프레임 지지대 필요", "_alias": "", "_result": "(예시 행 — 업로드 시 무시됩니다)"}, example=True)
    r = H + 2
    for d in rows:
        write_row(r, d); r += 1
    last = max(r - 1, H + 2)
    # 드롭다운
    lst = wb.create_sheet("목록"); lst.sheet_state = "hidden"
    for i, v in enumerate(ACTIONS, 1): lst.cell(row=i, column=1, value=v)
    for i, v in enumerate(CATEGORIES, 1): lst.cell(row=i, column=2, value=v)
    for i, v in enumerate(SCOPES, 1): lst.cell(row=i, column=3, value=v)
    for i, v in enumerate(GRADES, 1): lst.cell(row=i, column=4, value=v)
    def dv(col_key, rng, allow_blank=True):
        col = get_column_letter(COL_IDX[col_key]); v = DataValidation(type="list", formula1=rng, allow_blank=allow_blank, showErrorMessage=False)
        ws.add_data_validation(v); v.add(f"{col}{H+1}:{col}{max(last, H+200)}")
    dv("처리", f"=목록!$A$1:$A${len(ACTIONS)}"); dv("구분(카테고리)", f"=목록!$B$1:$B${len(CATEGORIES)}")
    dv("적용범위", f"=목록!$C$1:$C${len(SCOPES)}"); dv("출처", f"=목록!$D$1:$D${len(GRADES)}")
    ws.auto_filter.ref = f"A{H}:{get_column_letter(len(COLS))}{max(last, H+1)}"
    ws.page_setup.orientation = "landscape"; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0; ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = f"{H}:{H}"
    # 빈 입력 행 서식(여유 20행)
    for rr in range(last + 1, last + 1):
        pass

    # ── 작성안내 ──
    g = wb.create_sheet("작성안내")
    g.column_dimensions["A"].width = 26; g.column_dimensions["B"].width = 110
    lines = [
        ("이 파일은", "회원이 AI 어시스턴트에게 물었지만 현재 차량에 등록값이 없어 형제 차종 값이나 AI 추정으로 답한 질문을 차종·작업별로 모은 것입니다. 담당자가 매뉴얼(ISTA/KSD 등)·실측으로 값을 확정해 적어 주시면 업로드 때 해당 차종의 고장수리 작업시간 표에 들어갑니다."),
        ("채우는 열(노란색)", "처리 · 등록 작업명 · 구분 · 적용범위 · 표준시간(h) · S9시간(h) · 출처 · 메모 · 대체 작업명"),
        ("처리", "등록 = 표에 넣음(등록 작업명 + 표준시간 또는 S9시간 필수) · 보류 = 다음 파일에 다시 나옴 · 불필요 = 등록하지 않고 종료(예: 정비와 무관, 이미 등록됨)"),
        ("등록 작업명", "표에 표시될 작업명. 기존 표기 관례: '엔진 양쪽 마운트 교환', '뒤 브레이크 패드 탈착/교환'. 비우면 '문의 작업(AI 정규화)'을 그대로 씁니다."),
        ("구분(카테고리)", "BMW 메인그룹 번호 + 이름(드롭다운). 모르면 '99 기타'. 참고로 형제 차종 참고값의 카테고리가 기본으로 들어가 있습니다."),
        ("적용범위", "엔진 = 이 엔진 계열(예: B47)에만 적용 · 공통 = 세대 전체(엔진 무관: 섀시·브레이크·차체 작업)"),
        ("표준시간(h) / S9시간(h)", "표준시간 = 공식 표준(ISTA/KSD 등) 또는 준용값 · S9시간 = 우리 현장 실측값. 둘 중 하나는 꼭. 단위는 시간, 소수 한 자리(예: 2.6)."),
        ("출처", "표준(공식) · S9실측 · 유사차량준용(형제 차종 값을 그대로 씀) · 담당자추정(경험 추정) — 표의 비고에 남아 회원에게 근거로 보입니다."),
        ("메모", "작업 조건(리프트, 특수공구, 냉각수 배출 포함 여부 등)이나 근거. 비고에 함께 저장됩니다."),
        ("대체 작업명", "회원이 쓴 표현(문의 작업)이 다른 이름으로 이미 등록돼 있을 때 그 이름을 적으면 동의어로 연결되어 다음부터 검색에 바로 잡힙니다."),
        ("업로드 방법", "채운 뒤 같은 폴더(업로드 요청사항)에 그대로 저장하면 됩니다. 매일 아침 자동으로 읽어 반영하고, 처리결과 열에 결과를 적어 둡니다(등록 #행번호 · 오류 사유). 즉시 반영이 필요하면 클로드에게 '업로드 요청 반영해줘'라고 하면 됩니다."),
        ("주의", "회색 열(요청키·시리즈키·세대키·엔진계열)은 어느 질문·차종인지 잇는 키라 바꾸지 마세요. 행을 복사해 새 차종을 추가하려면 세대키·시리즈키를 정확히 적어야 합니다(예: bmw_4 / bmw_4_g22)."),
        ("반영되는 표", "고장수리 작업시간(catalog_repair_labor): 세대·적용범위·작업명이 같은 행이 있으면 갱신, 없으면 추가. 비고에 '회원 AI문의 등록 · 요청#번호 · 출처'가 남습니다. 대체 작업명은 동의어 표(labor_synonyms)에 추가."),
    ]
    g["A1"] = "업로드 요청사항 — 작성 안내"; g["A1"].font = Font(name=FONT, size=13, bold=True, color=GREEN)
    for i, (k, v) in enumerate(lines, start=3):
        a = g.cell(row=i, column=1, value=k); b = g.cell(row=i, column=2, value=v)
        a.font = Font(name=FONT, size=10, bold=True, color=GREEN); b.font = Font(name=FONT, size=10)
        a.alignment = Alignment(vertical="top"); b.alignment = Alignment(vertical="top", wrap_text=True); a.border = BORDER; b.border = BORDER
        a.fill = fill(LIGHT)
        g.row_dimensions[i].height = 18 + 15 * (len(v) // 70)

    # ── 질문원본 ──
    q = wb.create_sheet("질문원본")
    heads = [("번호", 7), ("일시", 16), ("회원등급", 8), ("시리즈", 8), ("세대키", 12), ("차종", 20), ("엔진", 10), ("질문", 40), ("답변 등급", 9), ("정규화 작업명", 22), ("추정(h)", 10), ("답변 발췌", 60), ("상태", 10)]
    for i, (h, w) in enumerate(heads, 1):
        q.cell(row=1, column=i, value=h); q.column_dimensions[get_column_letter(i)].width = w
    style_header(q, 1, len(heads)); q.freeze_panes = "A2"
    cov_ko = {"data": "등록값", "sibling": "형제차종", "est": "AI추정", "none": "없음", "unknown": "미분류"}
    for i, d in enumerate(raw, start=2):
        est = ""
        if d.get("estimate_min_h") is not None or d.get("estimate_max_h") is not None:
            est = f"{d.get('estimate_min_h')}~{d.get('estimate_max_h')}"
        vals = [d.get("id"), d.get("asked_at"), d.get("tier"), d.get("series"), d.get("generation_key"), d.get("model_label"), d.get("engine_code"),
                d.get("question"), cov_ko.get(d.get("coverage"), d.get("coverage")), d.get("work_name"), est, (d.get("answer_excerpt") or "")[:300], d.get("status")]
        for j, v in enumerate(vals, 1):
            c = q.cell(row=i, column=j, value=v); c.font = Font(name=FONT, size=9.5); c.alignment = Alignment(vertical="top", wrap_text=True); c.border = BORDER
    # ── 처리완료 (최근 처리된 요청 — DB 기준) ──
    pdone = wb.create_sheet("처리완료")
    heads2 = [("요청번호", 8), ("처리일", 12), ("차종", 22), ("세대키", 12), ("질문", 36), ("작업명", 24), ("결과", 60)]
    for i, (h, w) in enumerate(heads2, 1):
        pdone.cell(row=1, column=i, value=h); pdone.column_dimensions[get_column_letter(i)].width = w
    style_header(pdone, 1, len(heads2)); pdone.freeze_panes = "A2"
    for i, d in enumerate(processed, start=2):
        vals = [d.get("id"), d.get("registered_at"), d.get("model_label"), d.get("generation_key"), d.get("question"), d.get("work_name"), d.get("note")]
        for j, v in enumerate(vals, 1):
            c = pdone.cell(row=i, column=j, value=v); c.font = Font(name=FONT, size=9.5); c.alignment = Alignment(vertical="top", wrap_text=True); c.border = BORDER
    wb.move_sheet("처리완료", offset=-(len(wb.sheetnames) - 1 - wb.sheetnames.index("질문원본")))
    wb.save(out_path)
    print(json.dumps({"out": out_path, "rows": len(rows), "raw": len(raw), "carried": sum(1 for d in rows if carry.get(d.get("ids", ""))), "processed": len(processed)}, ensure_ascii=False))

if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], a[1], a[2], a[3] if len(a) > 3 and a[3] != "-" else None, a[4] if len(a) > 4 and a[4] != "-" else None)
