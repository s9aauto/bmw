#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
담당자가 채운 '업로드 요청사항' 엑셀 읽기 (S9 지식 요청 루프 · 2026-12-26)
  python3 apply_request_sheet.py extract <filled.xlsx> <outdir>
    → outdir/pending.json : 처리(등록/보류/불필요)가 채워졌고 처리결과가 비어 있는 행 → s9_ai_request_apply() 입력
    → outdir/carry.json   : 모든 실제 행의 담당자 입력(요청키별) → 다음 파일을 다시 만들 때 그대로 이어 붙임
"""
import json, sys, re
from openpyxl import load_workbook

HEAD_ROW = 4
MAP = {  # 헤더 → 키
    "요청키": "ids", "시리즈키": "series", "세대키": "generation_key", "엔진계열": "engine_family", "문의 작업(AI 정규화)": "work_name",
    "처리": "action", "등록 작업명": "reg_name", "구분(카테고리)": "category", "적용범위": "scope", "표준시간(h)": "hours", "S9시간(h)": "s9_hours",
    "출처": "grade", "메모(조건·근거)": "memo", "대체 작업명(동의어 연결)": "alias_to", "처리결과": "result",
}
def norm(h): return re.sub(r"\s*▼\s*$", "", str(h or "")).strip()
def s(v): return "" if v is None else str(v).strip()

def extract(path, outdir):
    wb = load_workbook(path, data_only=True); ws = wb["요청목록"]
    heads = {norm(c.value): c.column for c in ws[HEAD_ROW] if c.value}
    missing = [h for h in MAP if h not in heads]
    if missing: raise SystemExit("헤더를 찾지 못함: " + ", ".join(missing))
    pending, carry = [], {}
    for r in range(HEAD_ROW + 1, ws.max_row + 1):
        row = {k: s(ws.cell(row=r, column=heads[h]).value) for h, k in MAP.items()}
        if not re.fullmatch(r"\d+(\s*,\s*\d+)*", row["ids"]): continue   # 예시 행·빈 행 제외
        row["alias_from"] = row["work_name"]
        carry[row["ids"]] = {k: row[k] for k in ("action", "reg_name", "category", "scope", "hours", "s9_hours", "grade", "memo", "alias_to", "result")}
        if row["action"] and not row["result"]:
            pending.append({k: row[k] for k in ("ids", "series", "generation_key", "engine_family", "work_name", "action", "reg_name", "category", "scope", "hours", "s9_hours", "grade", "memo", "alias_from", "alias_to")})
    json.dump(pending, open(f"{outdir}/pending.json", "w", encoding="utf-8"), ensure_ascii=False)
    json.dump(carry, open(f"{outdir}/carry.json", "w", encoding="utf-8"), ensure_ascii=False)
    print(json.dumps({"pending": len(pending), "rows": len(carry)}, ensure_ascii=False))

if __name__ == "__main__":
    if sys.argv[1] == "extract": extract(sys.argv[2], sys.argv[3])
    else: raise SystemExit("usage: extract <xlsx> <outdir>")
