# 업로드 요청사항 루프 스크립트 (S9 지식 요청 루프)

매일 06:13 KST 예약 작업 「BMW AI 질문 → 업로드 요청사항 반영」이 이 폴더의 스크립트를 저장소에서 바로 읽어 씁니다.
(OneDrive `_시스템(수정금지)` 폴더의 같은 파일은 보관용 사본 — 커넥터가 .py 를 내려주지 못해 2026-12-27 부터 저장소가 원본.)

| 파일 | 역할 |
|---|---|
| `apply_request_sheet.py` | 담당자가 채운 `업로드요청_BMW.xlsx` → `pending.json`(반영할 행) · `carry.json`(입력 보존) |
| `extract_payload.py` | Supabase execute_sql 저장 결과 → `rows.json` · `raw.json` · `processed.json` |
| `make_request_sheet.py` | 위 JSON → 새 `업로드요청_BMW.xlsx`(요청목록 · 작성안내 · 처리완료 · 질문원본) |

운영 절차 원문: OneDrive `_시스템(수정금지)/README_ops.md`, 프로젝트 문서 `지식요청루프_설계_AI-사람-데이터_261226.md`.
