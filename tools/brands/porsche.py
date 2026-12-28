"""포르쉐(porsche) 브랜드 규칙 — tools/build_brand.py 가 BMW 4series 틀에 끼워 넣는 값과 코드 조각 (2026-12-29).

여기 있는 것은 '포르쉐라서 BMW 와 다른 부분'뿐이다. 회원제·열람권·로그인·잠금 같은 공통 기능은 pages/4series.js 에 있다.
포르쉐 규칙의 출처는 s9aauto/porsche 의 2026-12-17 분리본(원본 porsche_*_supabase_token_261124/261129.html) — 동작을 그대로 옮겼고, 달라진 점은 아래 '옮기며 바꾼 것'에 적는다.

옮기며 바꾼 것
 1. 사이드바·머리말의 세대 이름이 DB 의 세대 제목을 따름 (예전에는 차종 이름 하나로 고정 — 달라지는 곳은 'Macan Electric' 세대뿐)
 2. 소모품 탭에 넣는 변속기 오일 행의 분류명을 틀과 같은 '자동변속기 오일'로 (예전 '자동변속기오일')
 3. 오일·용량 탭의 '배터리 용량' 줄 이름: 12V 배터리는 틀의 표준인 '배터리 (12V)', 고전압 배터리(kWh)는 '고전압 배터리' (build_brand.py 공통 규칙). 고전압 배터리 줄에는 12V 배터리 가격표를 붙이지 않음
 4. 변속기 오일 가격표는 'S9 가격표 관리자'(브랜드 porsche)에 등록한 코드가 있으면 그것을 먼저 씀 (틀의 규칙 · 등록 전에는 예전처럼 '준비중')
 5. 목록의 출력 칸 둘째 줄 표기(괄호 보조 표기)는 예전 그대로 옮김 — 클래스 이름만 s9-pw2 로
"""

KEY = "porsche"               # 카탈로그 브랜드 키 = 시리즈 키 접두어 (porsche_911 …)
VERSION_KEY = "porsche"       # s9_page_versions 의 key · 저장소 이름(s9aauto/porsche)
SHORT = "Porsche"             # 제목·수정요청에 붙는 브랜드 표기
KR = "포르쉐"
EYEBROW = "PORSCHE"
PAGE_CLASS = "s9-porsche-page"
SELECT_LABEL = "포르쉐 차종 선택"
SELECT_URL_JS = '(window.__s9SelectUrl ? window.__s9SelectUrl() : "https://s9a.co.kr/porsche_select")'
ITEM_BASE = "https://s9a.co.kr/porsche_item/?idx="
ITEM_PATH = "porsche_item"
PRICE_BRAND = "porsche"
SUMMARY_LABEL = "차종"
FIX_PLACEHOLDER = "예: 8.5L 또는 Porsche A40"
CONTRIB_SRC = "공식 매뉴얼(PIWIS 등)"
CONTRIB_MEMO = "예: 엔진 내림 포함 · 서브프레임 내림 · PIWIS 작업 기준"
TRANSFER_SUB = "VAT 포함"
# 작업명에서 배지로 뽑을 규격 표기 (정규식 본문, i 플래그) — 예전 포르쉐 번들과 같은 식(포르쉐 데이터에는 거의 걸리지 않음)
JOB_CODE_RE = r"MB\s*\d{3}(?:\.\d+)+(?:\s*\/\s*\d{3}(?:\.\d+)+)?"
# 고장수리 작업시간을 차종에 붙일 때 모델명에서 떼는 말
MATCH_ENG_BASE = "var base=mt.replace(/\\([^)]*\\)/g,'').replace(/해치백|세단|쿠페|카브리올레|f\\/l/g,'').replace(/\\s+/g,' ').trim();"


def series_kr(m):
    return f"{KR} {m['kr']}"


def labels_js(m):
    return f"""    // 고성능 모델 판별 — 포르쉐는 가격·작업시간 분기에 쓰지 않음 (변속기 계열은 오일·용량 탭의 변속기 규격에서 읽음)
    var S9_M_RE = /\\b(GT[234]|Turbo)\\b/i;
    var S9_HYD_PS = {m['hyd']};   // 유압식 파워스티어링 세대 → 소모품에 파워스티어링 오일 표시
    function s9IsM(v){{ return !!v && S9_M_RE.test(v.model_type||''); }}
    var S9_LABEL = '{m['label']}';
    // 구동방식 판별: 'all' 전 모델 사륜(카이엔) / 'none' 전 모델 후륜(박스터·카이맨) / 'auto' 오일·용량 데이터로 판별(911·파나메라·마칸) / 'map' 전기차(타이칸): 목록·엔진형식 칸으로
    var S9_AWD_MODE = '{m['awd']}';
    var S9_DRIVE_AWD = '{m['drive_awd']}', S9_DRIVE_DEFAULT = '{m['drive']}';   // 사륜 / 사륜이 아닌 모델의 구동방식
    var S9_MIXED_DRIVE = {m['mixed']};   // 엑셀 한 줄에 후륜·사륜이 함께 적힌 모델(예: S · 4S) → '후륜구동 · 사륜구동' 으로 표기
    var S9_AWD_MODELS = {m['awd_models']};   // 사륜 모델 키 목록 — 트랜스퍼·디퍼런셜 행이 없는 전기차는 여기에 있어야 사륜으로 표기된다
    function s9IsAwd(v){{ var m=S9_AWD_MODE||'auto'; if(S9_AWD_MODELS[(v&&v.variant_key)||'']) return true;
      if(m==='map' && /앞·뒤 모터|앞뒤 모터|듀얼 모터|사륜/.test((v&&v.engine_type)||'')) return true;   // 전기차는 엔진형식 칸('앞·뒤 모터')으로도 판별
      if(m==='all') return true; if(m==='none') return false;   // 'map' 은 목록·엔진형식에 없으면 아래 오일·용량 행(앞 디퍼런셜)으로 한 번 더 본다
      var fl=(v&&v.fluids)||[]; for(var i=0;i<fl.length;i++){{ if(/트랜스퍼|디퍼런셜 오일 \\(앞\\)/.test(fl[i].system||'')) return true; }} return false; }}
    function s9DriveLabel(v){{ if(S9_MIXED_DRIVE[(v&&v.variant_key)||'']) return S9_DRIVE_DEFAULT+' · '+S9_DRIVE_AWD;
      return s9IsAwd(v)?S9_DRIVE_AWD:S9_DRIVE_DEFAULT; }}
    function s9Model(mt){{ return String(mt||'').trim(); }}              // 포르쉐 모델명은 그대로 씀 ('Carrera 4S' · 'Cayenne Turbo')
    function s9GenLabel(g){{ var t=String((g&&g.title)||'').replace(/\\s*\\(.*\\)\\s*$/,'').trim(); return t||S9_LABEL; }}       // '911 (992)' → '911'
    function s9GenTitle(g){{ return ('{SHORT} '+String((g&&g.title)||'')).trim(); }}"""


TRANS_JS = r"""    // 오일·용량 탭의 '변속기' 행(spec)에서 포르쉐 변속기 계열을 뽑는다 → 작업명 보정 · 가격표 매칭 · 제원표 공용
    function s9TransSpec(v){ var fl=(v&&v.fluids)||[];
      for(var i=0;i<fl.length;i++){ if(/변속기/.test(fl[i].system||'')) return (fl[i].spec||''); } return ''; }
    function s9TransFamily(v){ var t=s9TransSpec(v); if(!t) return '';
      var n=(t.match(/(\d)\s*단/)||[])[1]||'';            // 'A48.20 (6단 자동)' → 6
      if(/PDK|DKG|듀얼\s?클러치|Dual-?\s?clutch/i.test(t)) return 'PDK'+(n?('-'+n):'');
      if(/수동|Manual/i.test(t)) return 'MANUAL'+(n?('-'+n):'');
      if(/자동|Tiptronic|팁트로닉/i.test(t)) return 'TIPTRONIC'+(n?('-'+n):'');
      return ''; }
    var S9_TRANS_LABEL={'PDK':'PDK','PDK-7':'PDK 7단','PDK-8':'PDK 8단','TIPTRONIC':'팁트로닉 S','TIPTRONIC-5':'팁트로닉 S 5단','TIPTRONIC-6':'팁트로닉 S 6단','TIPTRONIC-8':'팁트로닉 S 8단','MANUAL':'수동변속기','MANUAL-6':'6단 수동','MANUAL-7':'7단 수동'};   // 화면 표기용
    function s9FixAutoTrans(){
      try{
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; var fam=s9TransFamily(v); if(!fam) continue;
          for(var i=0;i<L.length;i++){ var l=L[i];
            if(l.job_category!=='자동변속기' && l.job_category!=='AT') continue;
            var nm=(l.job_name||'');
            if(/PDK|Tiptronic|팁트로닉|수동/i.test(nm)) continue;   // 작업명에 이미 변속기 형식이 있으면 그대로 둔다
            l.job_name_full=nm; var mb_=(nm.match(/MB\s*\d{3}\.\d+/)||[''])[0]; l.job_name='자동변속기 오일 교환'; l.job_tag=(S9_TRANS_LABEL[fam]||fam)+(mb_?' · '+mb_:'');   // 짧은 작업명 + 배지(계열·규격), 표준시간은 DB 값 그대로
          }
        }
      }catch(e){ console.warn('[S9] 자동변속기 보정 실패', e); }
    }
"""

CONSUMABLES_JS = r"""    function s9AddFluidConsumables(){
      try{
        function pno(s){ var m=(s||'').match(/부품번호\s*([0-9A-Z][0-9A-Z ]{6,}[0-9A-Z])/); return m?m[1].trim():''; }
        function grade(f){ return (f.spec||'').trim(); }   // 포르쉐: 엑셀에 적힌 규격을 그대로 표기
        var HYD_PS=S9_HYD_PS; // 유압식 PS 세대만 파워스티어링 오일 포함
        for(var k in DATA.variants){ var v=DATA.variants[k]; var fl=v.fluids||[]; var add=[];
          function find(re){ for(var i=0;i<fl.length;i++){ if(re.test(fl[i].system||'')) return fl[i]; } return null; }
          var eo=find(/엔진오일/);
          if(eo && eo.spec){ add.push({part_category:'엔진오일', part_name:'권장규격 ('+eo.spec+(eo.viscosity?(' '+eo.viscosity):'')+')', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          fl.forEach(function(f){ if(!/디퍼런셜/.test(f.system||'')) return; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return;
            var rear=/뒤|리어|rear/i.test(f.system||''); var g=grade(f);
            add.push({part_category:'디퍼런셜', part_name:(rear?'리어':'프론트')+' 디퍼런셜 오일'+(g?(' ('+g+')'):''), position:null, oem_part_no:pno(f.service_note), aftermarket_part_no:'', buy_url:''}); });
          var at=find(/자동변속기/);
          if(at && at.fluid_name && at.fluid_name!=='-'){ add.push({part_category:'자동변속기 오일', part_name:at.fluid_name+(at.spec?(' · '+at.spec):''), position:null, oem_part_no:pno(at.service_note), aftermarket_part_no:'', buy_url:''}); }
          var tc=find(/트랜스퍼/);
          if(tc && tc.fluid_name && tc.fluid_name!=='-' && !/미적용|미확보/.test(tc.service_note||'')){
            add.push({part_category:'트랜스퍼케이스 오일', part_name:tc.fluid_name, position:null, oem_part_no:pno(tc.service_note), aftermarket_part_no:'', buy_url:''}); }
          add.push({part_category:'브레이크액', part_name:'브레이크액 DOT 4', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''});
          if(HYD_PS[v.generation_key]){ add.push({part_category:'파워스티어링 오일', part_name:'파워스티어링 오일', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          var cl=find(/냉각수/);
          if(cl){ var cnm=(cl.spec||'')||((cl.fluid_name&&cl.fluid_name!=='-')?cl.fluid_name:'');
            add.push({part_category:'냉각수', part_name:'냉각수'+(cnm?(' ('+cnm+')'):''), position:null, oem_part_no:pno(cl.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(add.length){ var merged=(v.consumables||[]).concat(add);
            var ORD={'엔진오일':0,'에어컨,히터 필터':1,'에어컨, 히터 필터':1,'연료필터':2,'프론트 브레이크':3,'리어 브레이크':4,'디퍼런셜':5,'자동변속기 오일':6,'트랜스퍼케이스 오일':7,'브레이크액':8,'파워스티어링 오일':9,'냉각수':10};
            v.consumables = merged.map(function(c,idx){var o=ORD[c.part_category]; return {c:c,i:idx,o:(o==null?11:o)};}).sort(function(a,b){return (a.o-b.o)||(a.i-b.i);}).map(function(x){return x.c;}); }
        }
      }catch(e){ console.warn('[S9] 소모품 추가 실패', e); }
    }
"""

# 내장 가격표의 변속기·디퍼런셜·트랜스퍼 줄 (엔진오일·냉각수·에어컨·배터리는 BMW 틀과 같은 표 — 예전 포르쉐 번들의 표와 같음)
PRICE_TDT = """      // 포르쉐 변속기 오일 가격 — 정해지면 'S9 가격표 관리자'(브랜드 porsche)에 등록하거나 아래 형식으로 추가. 추가하면 '가격표 ▸' 버튼이 켜짐
      //   key : 'PDK-7' | 'PDK-8' | 'TIPTRONIC-5' | 'TIPTRONIC-6' | 'TIPTRONIC-8' | 'MANUAL-6' …  (s9TransFamily 의 반환값)
      //   예) {key:'PDK-7',label:'PDK 7단',price:0,note:'PDK 오일 · 필터 · 교환/레벨링',time:0,method:''}
      trans:[],
      diff:null,       // 디퍼런셜 — 가격 미정(준비중)
      transfer:null,   // 트랜스퍼 케이스 — 가격 미정(준비중)
"""

PRICE_MATCH_JS = r"""    function s9PriceMatch(v,f){
      var sys=(f.system||'');
      if(/엔진오일/.test(sys)){ var cap=parseFloat(f.capacity); if(!cap) return null;
        return {type:'engine', cap:cap, liter:Math.max(3,Math.min(12,Math.ceil(cap)))}; }
      if(/냉각수/.test(sys)) return {type:'coolant'};
      if(/자동변속기/.test(sys)){ var key=s9TransFamily(v); if(!key) return null;
        var dg=s9DsgFor(key, (f.spec||'')+' '+(f.fluid_name||'')); if(dg) return {type:'dsg', code:dg.code, item:dg.item, fam:key};   // 관리자 페이지 등록 코드(견적 라인) 우선
        var it=null; var T=S9_PRICE.trans||[];
        for(var i=0;i<T.length;i++){ if(T[i].key===key){it=T[i];break;} }
        return it?{type:'trans', item:it}:null; }
      if(/트랜스퍼/.test(sys)){ if(!S9_PRICE.transfer) return null; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return null; return {type:'transfer'}; }
      if(/디퍼런셜/.test(sys)){ if(!S9_PRICE.diff||!S9_PRICE.diff.oils) return null;
        if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보|미기재/.test(f.service_note||'')) return null;
        var gk=(f.spec||'').trim(); if(!gk||S9_PRICE.diff.oils[gk]==null) return null;   // 규격이 가격표에 있을 때만
        return {type:'diff', grade:gk, rear:/뒤|리어/.test(sys)}; }
      if(/에어컨|냉매/.test(sys)){ if(!f.fluid_name && !f.capacity) return null; var gas=/134a/i.test(f.fluid_name||'')?'R134a':'1234yf'; return {type:'ac', gas:gas, cap:parseFloat(f.capacity)||0}; }
      if(/배터리/.test(sys)){ if(/고전압|HV|고압/i.test(sys)||/kwh/i.test(f.unit||'')||/고전압/.test(f.fluid_name||'')) return null; return {type:'battery', cap:parseFloat(f.capacity)||0}; }   // 고전압 배터리(kWh)는 12V 가격표 대상 아님
      return null;
    }
"""

# 제원표: BMW 틀의 마지막 줄(['엔진형식',…],['기통',…],['연식',…]) 자리에 들어감
SPEC_ROWS_TAIL = """          [(v.fuel==='Electric'?'배터리·모터':'엔진형식'),v.engine_type],['기통',v.cylinders],['최고출력',v.power],
          ['변속기',s9TransSpec(v)],['구동방식',s9DriveLabel(v)],
          ['연식',v.model_year]].filter(r=>r[1]);"""

# 목록 표의 출력 칸: 괄호 보조 표기가 있으면 둘째 줄 작은 글씨로 (예전 포르쉐 번들 그대로)
POWER_CELL_JS = r"""    function s9PowerCell(p){ p=String(p||'').trim(); if(!p) return '-';
      var m=p.match(/^([^(]+?)\s*(\(.+\))$/); if(m&&m[1]) return esc(m[1])+'<span class="s9-pw2">'+esc(m[2])+'</span>';
      return esc(p); }
"""

AT_RENAME_LINE = "            if(l.job_category==='자동변속기'){ var m=(l.job_name||'').match(/^자동변속기\\s*오일\\s*교환\\s*(?:\\((.+?)\\))?\\s*$/); if(m) l.job_name=(m[1]?m[1]:'자동변속기 오일')+' 교환/점검'; }"


def extra(p, m):
    """틀에 없는 포르쉐 전용 보정 (build_brand.py 가 공통 치환 뒤에 부른다)."""
    p.rep("<td>${esc(v.power)||'-'}</td>", "<td>${s9PowerCell(v.power)}</td>", 1, "목록 출력 칸")
    p.rep("    function s9PriceMatch(v,f){\n", POWER_CELL_JS + "    function s9PriceMatch(v,f){\n", 1, "s9PowerCell 넣을 자리")
    # 틀의 '레거시 분류 정규화'는 BMW 옛 작업명('자동변속기 오일 교환 (GA8HP)')을 '<형식> 교환/점검'으로 바꾼다. 포르쉐는 DB 작업명을 예전 규칙(s9FixAutoTrans)대로만 다루도록 그 한 줄을 뺀다
    p.rep(AT_RENAME_LINE + "\n", "", 1, "BMW 옛 변속기 작업명 변환")


def extra_css(m):
    return ("\n/* 포르쉐: 목록 출력 칸의 괄호 보조 표기 둘째 줄 */\n"
            f"#{m['root']} #s9Browse .s9-pw2{{display:block;white-space:normal;font-size:11.5px;color:#6b7680;line-height:1.35;margin-top:2px;max-width:230px;word-break:keep-all}}\n")


def st_label_js(models):
    names = ",".join(f"'{m['series']}':'{m['kr']}'" for m in models)
    return ("    var S9_ST_NAMES={" + names + "};\n"
            "    function s9StLabel(series){ var s=String(series||''); return S9_ST_NAMES[s]||s.replace(/^[a-z]+_/,'').replace(/_/g,' ').toUpperCase(); }")
