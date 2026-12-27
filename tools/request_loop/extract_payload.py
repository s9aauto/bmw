#!/usr/bin/env python3
# MCP execute_sql 저장 결과 파일(.txt, {"result": "...<untrusted-data-...>[{"payload":"..."}]</untrusted-data-...>..."}) → rows.json / raw.json / processed.json
import json, re, sys
src, outdir = sys.argv[1], sys.argv[2]
raw = open(src, encoding='utf-8').read()
try: txt = json.loads(raw)['result']
except Exception: txt = raw
m = re.search(r'<untrusted-data-[^>]+>\s*(\[.*\])\s*</untrusted-data-', txt, re.S)
arr = json.loads(m.group(1) if m else txt)
payload = json.loads(arr[0]['payload']) if isinstance(arr[0].get('payload'), str) else arr[0]['payload']
for k in ('rows', 'raw', 'processed'):
    json.dump(payload.get(k, []), open(f'{outdir}/{k}.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(json.dumps({k: len(payload.get(k, [])) for k in ('rows', 'raw', 'processed')}))
