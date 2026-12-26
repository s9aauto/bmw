/* S9 BMW 정비제원 페이지 — i3 (jsDelivr 로더용 · 원본 i3_261207_v6.html · 분리 2026-12-15)
   아임웹 코드 위젯: <section id="s9-bmw-i3-series-page" data-token="(회원 토큰)"></section> + 같은 이름의 .css 링크 + 이 파일
   회원 토큰은 이 파일에 없음 — 루트 요소의 data-token(또는 window.S9_MEMBER_TOKEN)에서 읽는다 (토큰 리터럴 3곳 치환)
   수정은 원본 빌더(src)에서 → 재빌드 → tools/split_loader.py → push → https://purge.jsdelivr.net/gh/s9aauto/bmw@main/pages/i3.js */
(function(){
  var ID="s9-bmw-i3-series-page"; var root=document.getElementById(ID);
  if(!root){ root=document.createElement('section'); root.id=ID; var cs=document.currentScript; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  root.classList.add('s9-bmw-page');
  if(!root.getAttribute('data-s9-ready')){ root.innerHTML="<div class=\"s9-layout\">\n    <aside class=\"s9-sidebar\">\n      <div class=\"s9-side-title\">모델 선택</div>\n      <div class=\"s9-gen-list\" id=\"s9GenList\"></div>\n    </aside>\n\n    <main class=\"s9-main\">\n      <section class=\"s9-hero\">\n        <div>\n          <div class=\"s9-eyebrow\" id=\"s9Eyebrow\">BMW · i3 · KR</div>\n          <h1 class=\"s9-title\" id=\"s9Title\">BMW i3</h1>\n          <div class=\"s9-year\" id=\"s9Year\"></div>\n          <div class=\"s9-action-row\" id=\"s9Actions\"></div>\n        </div>\n        <div>\n          <div class=\"s9-car-art\"><img id=\"s9HeroImage\" src=\"https://cdn.imweb.me/upload/S2021110253d18bba1286f/4a9f57f916bf6.png\" alt=\"BMW i3\"></div>\n          <div class=\"s9-car-cap\" id=\"s9CarCode\">I01</div>\n          <div class=\"s9-car-cap\" style=\"letter-spacing:.12em\">i3</div>\n        </div>\n        <div class=\"s9-hero-search\">\n          <h4>통합 검색</h4>\n          <input id=\"s9Keyword\" class=\"s9-hero-input\" type=\"text\" placeholder=\"부품번호 · 부품명 · 작업 · 오일\">\n          <div class=\"s9-hero-flabel\">연료</div>\n          <div class=\"s9-fuel-grid\" id=\"s9FuelGrid\">\n            <button class=\"s9-fuel-btn active\" type=\"button\" data-fuel=\"all\">전체</button>\n          </div>\n          <div class=\"s9-hero-hint\">모델을 선택하면 기본제원·소모품·오일·작업시간·클리닝 정보를 볼 수 있습니다. 품번을 누르면 복사됩니다.</div>\n        </div>\n      </section>\n\n      <section class=\"s9-summary\" id=\"s9Summary\"></section>\n      <div class=\"s9-bar\" id=\"s9Bar\"></div>\n\n      <div class=\"s9-ki-strip s9-hide\" id=\"s9IssueStrip\"></div>\n      <div id=\"s9Browse\" class=\"s9-table-wrap\">\n        <table>\n          <thead><tr>\n            <th>모델</th><th>엔진코드</th><th>배기량</th><th>출력</th><th>연식</th><th>연료</th>\n          </tr></thead>\n          <tbody id=\"s9TableBody\"></tbody>\n        </table>\n      </div>\n\n      <div id=\"s9Detail\" class=\"s9-hide\">\n        <div class=\"s9-tabs\" id=\"s9Tabs\"></div>\n        <div id=\"s9Panels\"></div>\n      </div>\n\n      <div id=\"s9Search\" class=\"s9-hits s9-hide\"></div>\n    </main>\n  </div>\n\n  <!-- [v2] 데이터는 Supabase Edge Function(catalog)에서 로드합니다. 외부 JS/jsDelivr 의존 제거 -->"; root.setAttribute('data-s9-ready','1'); }
  window.__s9Token=function(){ return (root.getAttribute('data-token')||window.S9_MEMBER_TOKEN||'').trim(); };
  if(!window.__s9Token()) console.warn('[S9] 회원 토큰이 없습니다 — <section id="'+ID+'" data-token="…"> 에 넣어 주세요');
})();
  (function(){
    // [v2] 데이터는 Supabase에서 로드 (내장 DATA/EMBED 제거)
    let DATA = { generations: [], variants: {} };
    const S9_CATALOG = {
      functionUrl: "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/catalog",
      series: "bmw_i3",
      // 회원 전용 페이지(아임웹 구독자 제한)에만 노출되는 접근 토큰.
      // 배포 전 아래 값을 S9_AI_TEST_TOKEN 시크릿과 동일한 값으로 교체하세요.
      token: (window.__s9Token ? window.__s9Token() : "")
    };
    // [폴백] Supabase에 이 시리즈 카탈로그가 아직 없을 때 표시할 내장 데이터 (null이면 미사용). 마이그레이션 완료 후 삭제 가능
    const S9_FALLBACK_DATA = {"generations":[{"generation_key":"bmw_i3_i01","title":"i3","year_label":"2014 – 2022","codes":"I01","body_type":"Hatchback / BEV","board_url":""}],"variants":{"bmw_i3_120ah_bev":{"variant_key":"bmw_i3_120ah_bev","generation_key":"bmw_i3_i01","model_type":"120Ah","engine_code":"","fuel":"Electric","capacity_cc":null,"power":"170 HP (125 kW)","model_year":"2019 - 2022","engine_type":"싱글 전기모터 · 42.2kWh · 후륜구동","cylinders":"","consumables":[{"part_category":"에어컨,히터 필터","part_name":"마이크로필터 세트","position":null,"oem_part_no":"64 11 9 321 876","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 디스크 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 라이닝, 비석면 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 마모센서 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"리어 브레이크","part_name":"브레이크 디스크 (뒤)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"리어 브레이크","part_name":"브레이크 라이닝, 비석면 (뒤)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"와이퍼","part_name":"와이퍼 블레이드 세트","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""}],"fluids":[{"system":"감속기 오일","fluid_name":"Hypoid Axle Oil G1","spec":"","viscosity":"","capacity":null,"unit":"L","service_note":"전기 감속기(e-Transmission) · BMW 평생무교환 분류 · 부품 83 22 2 295 532 · 마그네틱 드레인"},{"system":"냉각수","fluid_name":"부동액/냉각수","spec":"","viscosity":"","capacity":null,"unit":"L","service_note":"전장·구동모터·고전압배터리 회로 냉각 · 상세 미확보"},{"system":"에어컨 냉매","fluid_name":"R134a","spec":"","viscosity":"","capacity":750,"unit":"g","service_note":"R134a · 고전압 배터리 냉각 겸용 · 히트펌프 옵션 · 충전량 후드 스티커 확인"},{"system":"브레이크액","fluid_name":"Brake Fluid","spec":"DOT 4","viscosity":"","capacity":null,"unit":"","service_note":"DOT 4 · 2년 주기 점검/교환 권장"},{"system":"배터리 (12V)","fluid_name":"AGM","spec":"12V","viscosity":"","capacity":null,"unit":"Ah","service_note":"12V 보조 배터리(소형) · 고전압 구동배터리(120Ah · 42.2kWh)와 별개 · 국내 인증 1회충전 주행 248km"}],"labor":[{"job_category":"에어컨,히터 필터","code":"","op_code":"","job_name":"마이크로필터 세트 교환/점검","wt":null,"minutes":null,"hours":0.7,"labor_time_h":0.7,"related_part_category":"에어컨,히터 필터","related_part_no":"64 11 9 321 876","method_url":""},{"job_category":"감속기","code":"","op_code":"","job_name":"감속기 오일 교환/점검","wt":null,"minutes":null,"hours":0.5,"labor_time_h":0.5,"related_part_category":"감속기","related_part_no":"83 22 2 295 532","method_url":""},{"job_category":"프론트 브레이크","code":"","op_code":"","job_name":"브레이크 디스크 (앞) 교환/점검","wt":null,"minutes":null,"hours":0.9,"labor_time_h":0.9,"related_part_category":"프론트 브레이크","related_part_no":"","method_url":""},{"job_category":"리어 브레이크","code":"","op_code":"","job_name":"브레이크 디스크 (뒤) 교환/점검","wt":null,"minutes":null,"hours":0.9,"labor_time_h":0.9,"related_part_category":"리어 브레이크","related_part_no":"","method_url":""}],"cleaning":[]},"bmw_i3_94ah_bev":{"variant_key":"bmw_i3_94ah_bev","generation_key":"bmw_i3_i01","model_type":"94Ah","engine_code":"","fuel":"Electric","capacity_cc":null,"power":"170 HP (125 kW)","model_year":"2017 - 2018","engine_type":"싱글 전기모터 · 33kWh · 후륜구동","cylinders":"","consumables":[{"part_category":"에어컨,히터 필터","part_name":"마이크로필터 세트","position":null,"oem_part_no":"64 11 9 321 876","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 디스크 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 라이닝, 비석면 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 마모센서 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"리어 브레이크","part_name":"브레이크 디스크 (뒤)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"리어 브레이크","part_name":"브레이크 라이닝, 비석면 (뒤)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"와이퍼","part_name":"와이퍼 블레이드 세트","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""}],"fluids":[{"system":"감속기 오일","fluid_name":"Hypoid Axle Oil G1","spec":"","viscosity":"","capacity":null,"unit":"L","service_note":"전기 감속기(e-Transmission) · BMW 평생무교환 분류 · 부품 83 22 2 295 532 · 마그네틱 드레인"},{"system":"냉각수","fluid_name":"부동액/냉각수","spec":"","viscosity":"","capacity":null,"unit":"L","service_note":"전장·구동모터·고전압배터리 회로 냉각 · 상세 미확보"},{"system":"에어컨 냉매","fluid_name":"R134a","spec":"","viscosity":"","capacity":750,"unit":"g","service_note":"R134a · 고전압 배터리 냉각 겸용 · 히트펌프 옵션 · 충전량 후드 스티커 확인"},{"system":"브레이크액","fluid_name":"Brake Fluid","spec":"DOT 4","viscosity":"","capacity":null,"unit":"","service_note":"DOT 4 · 2년 주기 점검/교환 권장"},{"system":"배터리 (12V)","fluid_name":"AGM","spec":"12V","viscosity":"","capacity":null,"unit":"Ah","service_note":"12V 보조 배터리(소형) · 고전압 구동배터리(94Ah · 33kWh)와 별개 · 국내 인증 1회충전 주행 208km"}],"labor":[{"job_category":"에어컨,히터 필터","code":"","op_code":"","job_name":"마이크로필터 세트 교환/점검","wt":null,"minutes":null,"hours":0.7,"labor_time_h":0.7,"related_part_category":"에어컨,히터 필터","related_part_no":"64 11 9 321 876","method_url":""},{"job_category":"감속기","code":"","op_code":"","job_name":"감속기 오일 교환/점검","wt":null,"minutes":null,"hours":0.5,"labor_time_h":0.5,"related_part_category":"감속기","related_part_no":"83 22 2 295 532","method_url":""},{"job_category":"프론트 브레이크","code":"","op_code":"","job_name":"브레이크 디스크 (앞) 교환/점검","wt":null,"minutes":null,"hours":0.9,"labor_time_h":0.9,"related_part_category":"프론트 브레이크","related_part_no":"","method_url":""},{"job_category":"리어 브레이크","code":"","op_code":"","job_name":"브레이크 디스크 (뒤) 교환/점검","wt":null,"minutes":null,"hours":0.9,"labor_time_h":0.9,"related_part_category":"리어 브레이크","related_part_no":"","method_url":""}],"cleaning":[]},"bmw_i3_60ah_bev":{"variant_key":"bmw_i3_60ah_bev","generation_key":"bmw_i3_i01","model_type":"60Ah","engine_code":"","fuel":"Electric","capacity_cc":null,"power":"170 HP (125 kW)","model_year":"2014 - 2016","engine_type":"싱글 전기모터 · 22.6kWh · 후륜구동","cylinders":"","consumables":[{"part_category":"에어컨,히터 필터","part_name":"마이크로필터 세트","position":null,"oem_part_no":"64 11 9 321 876","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 디스크 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 라이닝, 비석면 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"프론트 브레이크","part_name":"브레이크 마모센서 (앞)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"리어 브레이크","part_name":"브레이크 디스크 (뒤)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"리어 브레이크","part_name":"브레이크 라이닝, 비석면 (뒤)","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""},{"part_category":"와이퍼","part_name":"와이퍼 블레이드 세트","position":null,"oem_part_no":"","aftermarket_part_no":"","buy_url":""}],"fluids":[{"system":"감속기 오일","fluid_name":"Hypoid Axle Oil G1","spec":"","viscosity":"","capacity":null,"unit":"L","service_note":"전기 감속기(e-Transmission) · BMW 평생무교환 분류 · 부품 83 22 2 295 532 · 마그네틱 드레인"},{"system":"냉각수","fluid_name":"부동액/냉각수","spec":"","viscosity":"","capacity":null,"unit":"L","service_note":"전장·구동모터·고전압배터리 회로 냉각 · 상세 미확보"},{"system":"에어컨 냉매","fluid_name":"R134a","spec":"","viscosity":"","capacity":750,"unit":"g","service_note":"R134a · 고전압 배터리 냉각 겸용 · 히트펌프 옵션 · 충전량 후드 스티커 확인"},{"system":"브레이크액","fluid_name":"Brake Fluid","spec":"DOT 4","viscosity":"","capacity":null,"unit":"","service_note":"DOT 4 · 2년 주기 점검/교환 권장"},{"system":"배터리 (12V)","fluid_name":"AGM","spec":"12V","viscosity":"","capacity":null,"unit":"Ah","service_note":"12V 보조 배터리(소형) · 고전압 구동배터리(60Ah · 22.6kWh)와 별개 · 초기형 · 실주행 약 130~160km"}],"labor":[{"job_category":"에어컨,히터 필터","code":"","op_code":"","job_name":"마이크로필터 세트 교환/점검","wt":null,"minutes":null,"hours":0.7,"labor_time_h":0.7,"related_part_category":"에어컨,히터 필터","related_part_no":"64 11 9 321 876","method_url":""},{"job_category":"감속기","code":"","op_code":"","job_name":"감속기 오일 교환/점검","wt":null,"minutes":null,"hours":0.5,"labor_time_h":0.5,"related_part_category":"감속기","related_part_no":"83 22 2 295 532","method_url":""},{"job_category":"프론트 브레이크","code":"","op_code":"","job_name":"브레이크 디스크 (앞) 교환/점검","wt":null,"minutes":null,"hours":0.9,"labor_time_h":0.9,"related_part_category":"프론트 브레이크","related_part_no":"","method_url":""},{"job_category":"리어 브레이크","code":"","op_code":"","job_name":"브레이크 디스크 (뒤) 교환/점검","wt":null,"minutes":null,"hours":0.9,"labor_time_h":0.9,"related_part_category":"리어 브레이크","related_part_no":"","method_url":""}],"cleaning":[]}}};
    const S9_FALLBACK_REPAIR = [{"generation_key":"bmw_i3_i01","common":[{"category":"17 냉각/열관리","code":"","name":"1 디메미터를교체 한다","wt":"14","minutes":"44","hours":"0.73"},{"category":"17 냉각/열관리","code":"","name":"구울장제니각회로를 보조 냉각수펌프를탈장착/교체 한다","wt":"10","minutes":"40","hours":"0.67"},{"category":"17 냉각/열관리","code":"","name":"좌측 모듈 캐리어 탈장착/교환","wt":"28","minutes":"58","hours":"0.97"},{"category":"17 냉각/열관리","code":"","name":"측 모듈 캐리어탈장착/교환","wt":"28","minutes":"58","hours":"0.97"},{"category":"17 냉각/열관리","code":"","name":"프/- 라인를교체 한다 든낼각수 파이 : 애종 하고 우즈","wt":"12","minutes":"42","hours":"0.7"},{"category":"17 냉각/열관리","code":"17 11 000","name":"라디에이터를 탈장착한다","wt":"14","minutes":"44","hours":"0.73"},{"category":"17 냉각/열관리","code":"17 11 052","name":"좌측 28 캐리어 탈장착/교환","wt":"24","minutes":"54","hours":"0.9"},{"category":"17 냉각/열관리","code":"17 11 054","name":"우측 모듈 캐리어 탈장착/교환","wt":"24","minutes":"54","hours":"0.9"},{"category":"17 냉각/열관리","code":"17 11 056","name":"양쪽 모듈 캐리어 탈장착/교환","wt":"26","minutes":"56","hours":"0.93"},{"category":"17 냉각/열관리","code":"17 11 656","name":"얄쪽 모듈 캐리어 탈장착/교환","wt":"25","minutes":"55","hours":"0.92"},{"category":"17 냉각/열관리","code":"17 12 527","name":"모든 냉각수 파이프/-란인를 교체한다","wt":"12","minutes":"42","hours":"0.7"},{"category":"22 엔진·변속기 마운트","code":"","name":"전자 시스템 및변속기용발침대를 양쪽 탈장착/교체 한다","wt":"80","minutes":"110","hours":"1.83"},{"category":"22 엔진·변속기 마운트","code":"22 11 165","name":"좌측 또는 우측 서포트 베머링를 탈장착/교체한다","wt":"12","minutes":"42","hours":"0.7"},{"category":"22 엔진·변속기 마운트","code":"22 11 166","name":"양측 서포트 베머링를 탈장착/교체한다","wt":"21","minutes":"51","hours":"0.85"},{"category":"22 엔진·변속기 마운트","code":"22 11 655","name":"전기 기계 서포팅 브래킷을 탈장착/교체한다","wt":"76","minutes":"106","hours":"1.77"},{"category":"22 엔진·변속기 마운트","code":"22 11 657","name":"전자시스템 및 변속기용 양쪽 받침대를 탈장착/교체한다","wt":"78","minutes":"108","hours":"1.8"},{"category":"27 전기기계 변속기","code":"","name":"전기기계 변속기 교체","wt":"37","minutes":"67","hours":"1.12"},{"category":"27 전기기계 변속기","code":"27 00 515","name":"전기기계 변속기 탈장착","wt":"31","minutes":"61","hours":"1.02"},{"category":"27 전기기계 변속기","code":"27 21 915","name":"파킹 로크 액추에이터를 탈장착한다","wt":"10","minutes":"40","hours":"0.67"},{"category":"31 앞차축/전륜가이드","code":"","name":"기 33100 알 좌측 또는 우측 스프링 탈장착/교환 프릴 스트렸의 코일","wt":"14","minutes":"44","hours":"0.73"},{"category":"31 앞차축/전륜가이드","code":"","name":"베머링교 양쪽 스위블","wt":"21","minutes":"51","hours":"0.85"},{"category":"31 앞차축/전륜가이드","code":"","name":"알 양쪽 스프링 스트의코 코일 스프릴탈장착/교환","wt":"26","minutes":"56","hours":"0.93"},{"category":"31 앞차축/전륜가이드","code":"","name":"앞 양쪽 휠 베어링 교체","wt":"19","minutes":"49","hours":"0.82"},{"category":"31 앞차축/전륜가이드","code":"31 11 001","name":"앞차축 서포트 교환","wt":"30","minutes":"60","hours":"1"},{"category":"31 앞차축/전륜가이드","code":"31 12 550","name":"좌측 또는 우측 컨트롤암 탈장착","wt":"1","minutes":"31","hours":"0.52"},{"category":"31 앞차축/전륜가이드","code":"31 12 562","name":"양쪽 컨트롤암 교환","wt":"12","minutes":"42","hours":"0.7"},{"category":"31 앞차축/전륜가이드","code":"31 12 563","name":"양쪽 ego! 교환","wt":"14","minutes":"44","hours":"0.73"},{"category":"31 앞차축/전륜가이드","code":"31 12 581","name":"좌측 또는 우측 스위블 베어링 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"31 앞차축/전륜가이드","code":"31 21 508","name":"양쪽 스위블 베어링 교환","wt":"28","minutes":"58","hours":"0.97"},{"category":"31 앞차축/전륜가이드","code":"31 31 515","name":"앞 양쪽 Ame AGH 전체 탈장착","wt":"15","minutes":"45","hours":"0.75"},{"category":"31 앞차축/전륜가이드","code":"31 31 541","name":"앞쪽 좌측 또는 우측 스프링 스트 교환","wt":"16","minutes":"46","hours":"0.77"},{"category":"31 앞차축/전륜가이드","code":"31 31 990","name":"추가작업 차고 조정","wt":"12","minutes":"42","hours":"0.7"},{"category":"31 앞차축/전륜가이드","code":"31 91 000","name":"앞쪽 좌측 또는 우측 스프링 ASS 머셉블리 탈장착","wt":"10","minutes":"40","hours":"0.67"},{"category":"31 앞차축/전륜가이드","code":"31 91 051","name":"앞 양쪽 스프링 스트 교환","wt":"26","minutes":"56","hours":"0.93"},{"category":"32 조향/차륜정렬","code":"32 01 100","name":"전자기계식 파워 스티어릴 Eps) 교환하기","wt":"24","minutes":"54","hours":"0.9"},{"category":"32 조향/차륜정렬","code":"32 31 090","name":"스티머림 칼럼 탈장착","wt":"14","minutes":"44","hours":"0.73"},{"category":"33 뒤차축/후륜구동","code":"","name":"397! . 옥드라임사프트를 오일 사프트 교제 전기 기계 변속기 메서 무 : 성어고을 2757203 의","wt":"19","minutes":"49","hours":"0.82"},{"category":"33 뒤차축/후륜구동","code":"","name":"Ha ees 딜작착/교환","wt":"12","minutes":"42","hours":"0.7"},{"category":"33 뒤차축/후륜구동","code":"","name":"[5320 70232 기구한 3028 으 기라 위 양쪽 환","wt":"1","minutes":"31","hours":"0.52"},{"category":"33 뒤차축/후륜구동","code":"","name":"[9003 측출력축달작착/교환 ( 저른걸를기 꼬르 곡 2 콩으글","wt":"19","minutes":"49","hours":"0.82"},{"category":"33 뒤차축/후륜구동","code":"","name":"기 메서 드라이브 사프 트롬 양쪽 오일 사프트쌀 교체 전기 기계 0630 0/포한국 029 을 기준","wt":"19","minutes":"49","hours":"0.82"},{"category":"33 뒤차축/후륜구동","code":"","name":"뒤좌우측측 또는 코일 스프림탈장착/교환","wt":"10","minutes":"40","hours":"0.67"},{"category":"33 뒤차축/후륜구동","code":"","name":"뒤쪽 양 코일 ABA 탈장착/교체한다","wt":"20","minutes":"50","hours":"0.83"},{"category":"33 뒤차축/후륜구동","code":"","name":"뒤쪽 좌측 $2 우측 코일 스프림들 탈장착/교체한다","wt":"12","minutes":"42","hours":"0.7"},{"category":"33 뒤차축/후륜구동","code":"","name":"뒤차축 양쪽 휠 베어링 교환","wt":"14","minutes":"44","hours":"0.73"},{"category":"33 뒤차축/후륜구동","code":"","name":"알족스티어링암달장확/알포 스티어림알될장착/교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"33 뒤차축/후륜구동","code":"","name":"알쪽스티어링알탈잘착/교환 0@22 0/꾸란구 9 공 은은","wt":"1","minutes":"31","hours":"0.52"},{"category":"33 뒤차축/후륜구동","code":"","name":"알쪽월서스핀션 전체 호호 006","wt":"43","minutes":"73","hours":"1.22"},{"category":"33 뒤차축/후륜구동","code":"","name":"얄쪽 세미 트레윌릴알 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"33 뒤차축/후륜구동","code":"","name":"얄쪽트랙션스트컷 0630 0/포한 59 고을 기준","wt":"1","minutes":"31","hours":"0.52"},{"category":"33 뒤차축/후륜구동","code":"","name":"양쪽 들력족탈장착/교","wt":"19","minutes":"49","hours":"0.82"},{"category":"33 뒤차축/후륜구동","code":"","name":"우측 스프링 스트럭 업소 뒤좌 교환 측 또는","wt":"1","minutes":"31","hours":"0.52"},{"category":"33 뒤차축/후륜구동","code":"","name":"좌초 둘로축탈장착/교환 70#3@ 0/꾸한구 9 고 8 을 기주","wt":"14","minutes":"44","hours":"0.73"},{"category":"33 뒤차축/후륜구동","code":"","name":"추가작업 차고 조절","wt":"10","minutes":"40","hours":"0.67"},{"category":"33 뒤차축/후륜구동","code":"","name":"코일 스 . 뒤쪽 좌 : 릴를탈장착/교체 한다 촉 혹은 우측","wt":"1","minutes":"31","hours":"0.52"},{"category":"33 뒤차축/후륜구동","code":"","name":"호오 스티어릴너클/일 캐리어 탈장착 0630 0/포하구 029 을주","wt":"12","minutes":"42","hours":"0.7"},{"category":"33 뒤차축/후륜구동","code":"33 41 670","name":"뒤차축 양쪽 휠 베머림 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"33 뒤차축/후륜구동","code":"33 52 131","name":"뒤 좌측 또는 우측 스프림 ASa-seo nu 교환","wt":"10","minutes":"40","hours":"0.67"},{"category":"33 뒤차축/후륜구동","code":"33 52 193","name":"뒤 좌측 또는 우측 스프림 AS -eo tH 교환","wt":"12","minutes":"42","hours":"0.7"},{"category":"33 뒤차축/후륜구동","code":"33 52 575","name":"뒤 양쪽 스프링 Aea-a0)-4tH 교환","wt":"15","minutes":"45","hours":"0.75"},{"category":"33 뒤차축/후륜구동","code":"33 53 575","name":"뒤 양쪽 코일 Ame) 탈장착/교환","wt":"15","minutes":"45","hours":"0.75"},{"category":"33 뒤차축/후륜구동","code":"33 53 576","name":"뒤쪽 양 코일 스프림들 탈장착/교체한다","wt":"18","minutes":"48","hours":"0.8"},{"category":"34 브레이크","code":"","name":"(80 4990 유의 개헌. 200 뒤얄쪽 디스: 브레미크의 브레이크 패드 달장착/교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"(80 @99590 820 권인 262 뒤우측 보호 감판달장작하기/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":",#0 2990 82 가인 202 뒤우측 보호 강판 달장착하기/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"- 아어 796 후발 브레이크 캘리떠의 양쪽 더스트 슬리브 교쳐","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"-34.99520 깨 ) 부식 브레이크 디스크 수리발법 (브레이크 디스","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"056 유알 유닛 탈거 및장착/교환 99 202:04 50 009) 7 프로 28702 요 0, 8 조이","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"720 2990 유 은) 얄쪽말 보호 강판 탈장착하기/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"개어 얄쪽뒤 보호 강판 달장착하기/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"브레 미크 서보 모터 연료압력 센서 교환 하기 해 6505 . 탈작착/","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"알 양쪽 될 브레이크 청소 개 10069 뒤 양쪽 월브레 미크 청소와 조정","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"알/위 디스크 브레미크의 브레이크 패드 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"앞/쉬 디스크 브레미크의 브레이크 패드 교환 알 1515","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"얄쪽뒤 보호 강판 달장착하기/교환하기얄쪽뒤 보호 감판달잘착하기/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"전동식 진공 펌프 교환 하기","wt":"16","minutes":"46","hours":"0.77"},{"category":"34 브레이크","code":"","name":"해니어알/위 디스크 브레미크의 브레이크 패드 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"해어 뒤일쪽브레 미크 디","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"","name":"히이알쪽 브레이크 백 플레이트 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"34 브레이크","code":"34 51 527","name":"DSC 유압 유닛 탈거 및 장착/교한","wt":"16","minutes":"46","hours":"0.77"},{"category":"34 브레이크","code":"34 52 516","name":"09 커트롤 유닛 탈잘착/교체","wt":"16","minutes":"46","hours":"0.77"},{"category":"36 휠/타이어","code":"","name":"-3611571 개림 교제","wt":"25","minutes":"55","hours":"0.92"},{"category":"36 휠/타이어","code":"","name":"21 림 교체","wt":"1","minutes":"31","hours":"0.52"},{"category":"36 휠/타이어","code":"","name":"뒤쪽 타미머를립 메서 틀려 조립 안쪽 오는","wt":"1","minutes":"31","hours":"0.52"},{"category":"36 휠/타이어","code":"","name":"타이머 4 개를릴 메서 들, 려 조립, 동적 밸런실나 스스 고","wt":"11","minutes":"41","hours":"0.68"},{"category":"36 휠/타이어","code":"36 10 548","name":"23 ens 월 정적 밸런싱","wt":"1","minutes":"31","hours":"0.52"},{"category":"36 휠/타이어","code":"36 11 500","name":"타미머펄크 디스플레이 초기화","wt":"1","minutes":"31","hours":"0.52"},{"category":"36 휠/타이어","code":"36 11 519","name":"1806 될 윌렉트로닉 (ape) esa","wt":"1","minutes":"31","hours":"0.52"},{"category":"36 휠/타이어","code":"36 12 565","name":"QE 또는 AF 타미머를 림메서 Sa 조립","wt":"28","minutes":"58","hours":"0.97"},{"category":"41 차체","code":"","name":"( 뚜즈두측리머 사이드 패 넣을 탈장착한다","wt":"14","minutes":"44","hours":"0.73"},{"category":"41 차체","code":"","name":"(대조 를 탈장: 양측 리머 사이드 패널: 착한다","wt":"18","minutes":"48","hours":"0.8"},{"category":"41 차체","code":"","name":"ㅁ - 러우측 마래 바깥측과안쪽를교체 한다 (30 으으 우 02 승","wt":"29","minutes":"59","hours":"0.98"},{"category":"41 차체","code":"","name":"교저 한다 일족 루프 바 무를 우프 0/우 6","wt":"10","minutes":"40","hours":"0.67"},{"category":"41 차체","code":"","name":"교쳐 한다 변혈 요수 좌측 알하","wt":"9","minutes":"39","hours":"0.65"},{"category":"41 차체","code":"","name":"교환 알 좌측 사이드 패널","wt":"11","minutes":"41","hours":"0.68"},{"category":"41 차체","code":"","name":"널를탈 : 시 5106 널를탈장착 한다 좌측 리머 사이드 패","wt":"1","minutes":"31","hours":"0.52"},{"category":"41 차체","code":"","name":"두탈장착/교환트럴크리드의 힌지","wt":"34","minutes":"64","hours":"1.07"},{"category":"41 차체","code":"","name":"두탈장착/교환트럴크리드의 힌지 두","wt":"26","minutes":"56","hours":"0.93"},{"category":"41 차체","code":"","name":"뒤 좌측 또는 우측도어 교환","wt":"32","minutes":"62","hours":"1.03"},{"category":"41 차체","code":"","name":"뒤 좌측 사이드 패널 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"41 차체","code":"","name":"뒤우측 사이드 패널 교환","wt":"14","minutes":"44","hours":"0.73"},{"category":"41 차체","code":"","name":"드 교환","wt":"18","minutes":"48","hours":"0.8"},{"category":"41 차체","code":"","name":"또는 무 : 또는 우측 로트 도어를교체 한다 좌측","wt":"25","minutes":"55","hours":"0.92"},{"category":"41 차체","code":"","name":"루프 마두터 스킨 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"","name":"를 탈장: 양측 리머 사이드 패널: 착한다을 탈장","wt":"7","minutes":"37","hours":"0.62"},{"category":"41 차체","code":"","name":"매 무기 0 전체를교 처한다","wt":"9","minutes":"39","hours":"0.65"},{"category":"41 차체","code":"","name":"소헌. 00 루프 마쿠터 스킨 교환","wt":"196","minutes":"226","hours":"3.77"},{"category":"41 차체","code":"","name":"시 1 100 더블어 교환 터스킨를 선두","wt":"186","minutes":"216","hours":"3.6"},{"category":"41 차체","code":"","name":"시 21 06 서고르로 기로 포카 좌측 보강재와 함께 & 고봉 0160 5 1922 올","wt":"12","minutes":"42","hours":"0.7"},{"category":"41 차체","code":"","name":"시 5565 알 좌측 사이드 패널 모듈 캐리어 탈장착/교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"","name":"시 5740 뒤우측 사이드 패널 교환","wt":"16","minutes":"46","hours":"0.77"},{"category":"41 차체","code":"","name":"안쪽 커버를탈잠착/교체한다 좌측 또는 우측리머도어","wt":"7","minutes":"37","hours":"0.62"},{"category":"41 차체","code":"","name":"알 Fe 사이드 패널 달장착","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"","name":"알삭란나내자니느 배들; 후부","wt":"14","minutes":"44","hours":"0.73"},{"category":"41 차체","code":"","name":"알얄쪽월하 무스 환 ( 저룡 2@ 외는 꾸 8.42/727)/프 808 구 증가 속는 20097 죽 842/-","wt":"159","minutes":"189","hours":"3.15"},{"category":"41 차체","code":"","name":"알우측사미드 패널 교환","wt":"11","minutes":"41","hours":"0.68"},{"category":"41 차체","code":"","name":"앞도어마무터스킨를탈장착/교체 한다 좌측 혹은 우측","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"","name":"우측 도: 뒤좌 : 프론트 도어 교체 또는 및","wt":"78","minutes":"108","hours":"1.8"},{"category":"41 차체","code":"","name":"우측뒤보갈재를교체 한다 필 ,","wt":"38","minutes":"68","hours":"1.13"},{"category":"41 차체","code":"","name":"을 탈장: 좌측 리머 사이드 패널: 착한다","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"","name":"이속 노면 손상들수리 한다","wt":"28","minutes":"58","hours":"0.97"},{"category":"41 차체","code":"","name":"장착/교체 | 드및 좌측 트렁 탈거 힌지 및","wt":"25","minutes":"55","hours":"0.92"},{"category":"41 차체","code":"","name":"저 1145 로커 패널 교환 하기","wt":"56","minutes":"86","hours":"1.43"},{"category":"41 차체","code":"","name":"저어 어 5 번릴요수우측알하하부를교 처한다 하부를교","wt":"49","minutes":"79","hours":"1.32"},{"category":"41 차체","code":"","name":"좌측 또는 우측 프론트 도어를교체 한다","wt":"20","minutes":"50","hours":"0.83"},{"category":"41 차체","code":"","name":"좌측 마래 바깔측과안족를교체 한다 (80 트 @ 가은 은기 @ 1","wt":"29","minutes":"59","hours":"0.98"},{"category":"41 차체","code":"","name":"좌측 마래 바깥측 [ 필러를교체 한다","wt":"29","minutes":"59","hours":"0.98"},{"category":"41 차체","code":"","name":"좌측 서포트 캐리어 전제 0@2@ 0/포 0 쿠 022 흘 기후","wt":"39","minutes":"69","hours":"1.15"},{"category":"41 차체","code":"","name":"좌측 휠 하우스 알 사이드 멜버를교체 한다 ( 자크정르 제육\" 을 4) ( 고 08- 주 327. 2812 427","wt":"197","minutes":"227","hours":"3.78"},{"category":"41 차체","code":"","name":"줄알 컨버터블 바무 교제 : 프 0/우 6 스키 를거 을)","wt":"10","minutes":"40","hours":"0.67"},{"category":"41 차체","code":"","name":"차설 격벽 알 사이드 멜버를우측휠히무스와 함께 교체 한다 ( 자유절로제유을 42) ( 고 09- 주 3 기의공응윤 227.","wt":"149","minutes":"179","hours":"2.98"},{"category":"41 차체","code":"","name":"차설 격벽 앞 사이드 멤버를 좌측 휠하무스와 함께 교체 한다 0@22 08 @ 을 420 ( 그 02- 수 3 기 4 22 을 420","wt":"168","minutes":"198","hours":"3.3"},{"category":"41 차체","code":"","name":"차실격벽 교환","wt":"24","minutes":"54","hours":"0.9"},{"category":"41 차체","code":"","name":"차실격벽달 장착","wt":"20","minutes":"50","hours":"0.83"},{"category":"41 차체","code":"","name":"촉 또는 무 : 좌 : 트도어를교체한다 (을 도 온기","wt":"24","minutes":"54","hours":"0.9"},{"category":"41 차체","code":"","name":"측 전방 손상부수리 하기","wt":"45","minutes":"75","hours":"1.25"},{"category":"41 차체","code":"","name":"트럴 크리드 환","wt":"47","minutes":"77","hours":"1.28"},{"category":"41 차체","code":"","name":"트렁크 리드 우측탈장착/교체 힌지","wt":"20","minutes":"50","hours":"0.83"},{"category":"41 차체","code":"","name":"트렬 크리드 우측탈장착/교체 힌지","wt":"20","minutes":"50","hours":"0.83"},{"category":"41 차체","code":"","name":"트령 크리드 우측탈장착/교체 힌지","wt":"25","minutes":"55","hours":"0.92"},{"category":"41 차체","code":"41 00 009","name":"알 차체구조 점검","wt":"3","minutes":"33","hours":"0.55"},{"category":"41 차체","code":"41 00 009","name":"좌측 전방부 손상 수리하기","wt":"45","minutes":"75","hours":"1.25"},{"category":"41 차체","code":"41 11 555","name":"우측 로커패널 교환하기","wt":"58","minutes":"88","hours":"1.47"},{"category":"41 차체","code":"41 11 556","name":"HS 보강재와 함께 Bel 교환","wt":"7","minutes":"37","hours":"0.62"},{"category":"41 차체","code":"41 11 556","name":"딜러 우측 보갖재를 교체한다","wt":"79","minutes":"109","hours":"1.82"},{"category":"41 차체","code":"41 11 556","name":"우측 뒤 크로스멤버를 교체한다","wt":"38","minutes":"68","hours":"1.13"},{"category":"41 차체","code":"41 11 556","name":"좌측 £2 우측 알 도어 w 크래쉬 폼 소재를 교체한다","wt":"1","minutes":"31","hours":"0.52"},{"category":"41 차체","code":"41 11 556","name":"차선 격벽 알 oF& 사이드 멤버를 필하무스와 함께 교체한다","wt":"239","minutes":"269","hours":"4.48"},{"category":"41 차체","code":"41 35 580","name":"알 양쪽 사이드 패널 탈장착","wt":"18","minutes":"48","hours":"0.8"},{"category":"41 차체","code":"41 35 582","name":"2 좌측 사이드 패널 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"41 35 582","name":"알 우측 사이드 패널 Det","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"41 35 605","name":"S125 사이드 패널 교환","wt":"16","minutes":"46","hours":"0.77"},{"category":"41 차체","code":"41 35 605","name":"뒤 좌측 사이드 때널 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"41 차체","code":"41 51 540","name":"좌측 혹은 우측 앞 도어 마무터스킨을 탈장착/교체한다 .","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"41 61 500","name":"멘진후드 교환","wt":"12","minutes":"42","hours":"0.7"},{"category":"41 차체","code":"41 62 000","name":"트렁크리드 탈장착","wt":"19","minutes":"49","hours":"0.82"},{"category":"41 차체","code":"41 62 001","name":"트렁크리드 교환","wt":"29","minutes":"59","hours":"0.98"},{"category":"41 차체","code":"41 62 043","name":"좌측 트렁크리드 힌지 탈거 및 장착/교체","wt":"32","minutes":"62","hours":"1.03"},{"category":"41 차체","code":"41 62 515","name":"트럴크리드 우측 힌지 탈잠착/교체","wt":"32","minutes":"62","hours":"1.03"},{"category":"41 차체","code":"41 62 517","name":"(드릉크리드 BH) R","wt":"20","minutes":"50","hours":"0.83"},{"category":"41 차체","code":"41 62 539","name":"트럴크리드의 두 힌지 탈잠착/교환","wt":"32","minutes":"62","hours":"1.03"},{"category":"41 차체","code":"41 62 540","name":"oe Easel 히지 탈거 및 잠착/교체","wt":"22","minutes":"52","hours":"0.87"},{"category":"41 차체","code":"41 62 540","name":"양쪽 트럴크리드 힌지 탈거 및 장착/교체","wt":"22","minutes":"52","hours":"0.87"},{"category":"41 차체","code":"41 62 540","name":"양쪽 트렁크리드 힌지 탈거 및 장착/교체","wt":"22","minutes":"52","hours":"0.87"},{"category":"41 차체","code":"41 62 545","name":"트렁크리드 우측 힌지 탈장착/교체","wt":"31","minutes":"61","hours":"1.02"},{"category":"41 차체","code":"41 63 100","name":"고전압 출전 연결부 커버 헤드 교체","wt":"16","minutes":"46","hours":"0.77"},{"category":"41 차체","code":"41 63 590","name":"충전 연결부 플랩 탈거 및 장착","wt":"1","minutes":"31","hours":"0.52"},{"category":"51 차체 장비","code":"","name":"-5192.656 앞 양쪽 도어 윈도우듀리탈장착/교환","wt":"29","minutes":"59","hours":"0.98"},{"category":"51 차체 장비","code":"","name":"51 스커트름양트림패널를탈장착/교체 한다","wt":"18","minutes":"48","hours":"0.8"},{"category":"51 차체 장비","code":"","name":"더 22202 루측잃 : 고 절식 도어 뮤리를탈장착한다노","wt":"28","minutes":"58","hours":"0.97"},{"category":"51 차체 장비","code":"","name":"더 27156 할알쪽 도어 원달장착/교환우류무 유리 토","wt":"38","minutes":"68","hours":"1.13"},{"category":"51 차체 장비","code":"","name":"더인 29 뒷뮤리일릴","wt":"1","minutes":"31","hours":"0.52"},{"category":"51 차체 장비","code":"","name":"러이 009 알뮤리탈장착","wt":"36","minutes":"66","hours":"1.1"},{"category":"51 차체 장비","code":"","name":"알 좌측 또는 할얄쪽 도어 원","wt":"1","minutes":"31","hours":"0.52"},{"category":"51 차체 장비","code":"","name":"알뮤리 교환","wt":"35","minutes":"65","hours":"1.08"},{"category":"51 차체 장비","code":"","name":"양쪽 리어 도어 스릅달장착/교체","wt":"38","minutes":"68","hours":"1.13"},{"category":"51 차체 장비","code":"","name":"우측 앞쪽 고정식 도어 듀리를달장작 한다","wt":"29","minutes":"59","hours":"0.98"},{"category":"51 차체 장비","code":"","name":"위끄보블너 교환","wt":"14","minutes":"44","hours":"0.73"},{"category":"51 차체 장비","code":"","name":"좌측 또는 우측 루프 프레임 커버를교져 한다","wt":"13","minutes":"43","hours":"0.72"},{"category":"51 차체 장비","code":"","name":"좌측 및 우측 전방 도어룡 모서리 보호 커버를교체 한다","wt":"10","minutes":"40","hours":"0.67"},{"category":"51 차체 장비","code":"","name":"좌측 앞쪽 고정식 도어듀리를달장작 한다","wt":"22","minutes":"52","hours":"0.87"},{"category":"51 차체 장비","code":"","name":"좌측 트럴크롬 - 월하 무스트럿림 탈장착/교환 ㅜ 족브를러눔 ' 하주스트될블쌈삭/새완","wt":"13","minutes":"43","hours":"0.72"},{"category":"51 차체 장비","code":"","name":"크룸 좌측 또는 우측패널을탈장착한다/교환한다","wt":"16","minutes":"46","hours":"0.77"},{"category":"51 차체 장비","code":"","name":"터 2406 양측 도어 로크 아래쪽를탈장착/교제한다","wt":"38","minutes":"68","hours":"1.13"},{"category":"51 차체 장비","code":"","name":"허 1512. 얄 촉의 뒤쪽 바깥측 루프 트림 퍼널를교제 한다 프레임","wt":"15","minutes":"45","hours":"0.75"},{"category":"51 차체 장비","code":"51 22 005","name":"좌측 또는 24 아래 도어 로크 탈장착/교쳐","wt":"19","minutes":"49","hours":"0.82"},{"category":"51 차체 장비","code":"51 22 907","name":"모든 도어 238 탈장착/교환한다","wt":"39","minutes":"69","hours":"1.15"},{"category":"51 차체 장비","code":"51 31 511","name":"알 Ral 교환","wt":"34","minutes":"64","hours":"1.07"},{"category":"51 차체 장비","code":"51 32 670","name":"좌측 앞쪽 고정식 도어 유리를 탈장착한다","wt":"20","minutes":"50","hours":"0.83"},{"category":"51 차체 장비","code":"51 43 751","name":"위 좌측 또는 우측 루프 필러의 트림 틸장착/교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"51 차체 장비","code":"51 47 656","name":"트럴크룸 좌측 또는 우측 WSS 탈장착한다/교환한다","wt":"14","minutes":"44","hours":"0.73"},{"category":"51 차체 장비","code":"51 47 658","name":"트럴크룸의 더스트 몰딩 탈장착하기/교환하기","wt":"24","minutes":"54","hours":"0.9"},{"category":"51 차체 장비","code":"51 47 670","name":"양쪽 트럴크품-월하우스트럿림 탈장착/교환","wt":"7","minutes":"37","hours":"0.62"},{"category":"51 차체 장비","code":"51 47 940","name":"뒤쪽 카펫 탈장착/교체","wt":"24","minutes":"54","hours":"0.9"},{"category":"51 차체 장비","code":"51 71 949","name":"스커트름 양 트림패널를 탈장착/교체한다","wt":"12","minutes":"42","hours":"0.7"},{"category":"51 차체 장비","code":"51 72 005","name":"양쪽 프론트 도어의 모서리 보호 커버 교체","wt":"17","minutes":"47","hours":"0.78"},{"category":"52 시트","code":"","name":"알 양쪽 시트의 로크 제기구탈장착/교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"52 시트","code":"","name":"우측 시트 등받이 커버 교환 앞 좌측 또는","wt":"1","minutes":"31","hours":"0.52"},{"category":"52 시트","code":"","name":"우측 시트 등받이 프레임 앞 좌측 또는 탈장착/교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"52 시트","code":"","name":"우측 시트 앞 좌측 또는 패딩 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"52 시트","code":"","name":"우측시트의 시트 커버 교환 앞 좌측 또는","wt":"19","minutes":"49","hours":"0.82"},{"category":"52 시트","code":"","name":"우측시트의 시트 프레임 앞 좌측 또는 탈장착/교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"52 시트","code":"52 13 020","name":"앞 좌측 또는 우측 NSO 시트 프레임 탈장착/교환","wt":"15","minutes":"45","hours":"0.75"},{"category":"52 시트","code":"52 13 090","name":"알 좌측 또는 우측 시트 등받이 프레임 탈장착/교환","wt":"15","minutes":"45","hours":"0.75"},{"category":"52 시트","code":"52 13 410","name":"앞 좌측 또는 우측 시트의 시트 AWS 등받이 커버 교환","wt":"24","minutes":"54","hours":"0.9"},{"category":"52 시트","code":"52 13 415","name":"Fas 또는 SS 시트 패딩 교환","wt":"15","minutes":"45","hours":"0.75"},{"category":"52 시트","code":"52 13 905","name":"앞 좌측 또는 우측 시트 Sttol AW 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"52 시트","code":"52 13 910","name":"앞 좌측 또는 PS 시트의 시트 AWS Sol AW 교환","wt":"18","minutes":"48","hours":"0.8"},{"category":"52 시트","code":"52 13 911","name":"앞 좌측 또는 PS 시트의 시트 AWS 등받이 커버 교환","wt":"22","minutes":"52","hours":"0.87"},{"category":"54 선루프","code":"","name":"교체 한다 류닛들선 루프 컨트롤","wt":"19","minutes":"49","hours":"0.82"},{"category":"54 선루프","code":"","name":"및선 루프 컨트롤 뮤닛을장착 한다 탈거","wt":"19","minutes":"49","hours":"0.82"},{"category":"54 선루프","code":"54 12 997","name":"글래스 선루프의 AS 디플렉터를 탈장착/교체한다","wt":"1","minutes":"31","hours":"0.52"},{"category":"54 선루프","code":"54 13 161","name":"선루프 컨트롤 뮤닛를 교체한다","wt":"15","minutes":"45","hours":"0.75"},{"category":"54 선루프","code":"54 13 660","name":"선루프 컨트롤 Fle 탈거 및 장착한다","wt":"12","minutes":"42","hours":"0.7"},{"category":"61 일반 전기 시스템","code":"","name":"+ 하도어의외이머릴 리어 스트 관측 또는 우측 교저 한다 하니. 촉 또는","wt":"1","minutes":"31","hours":"0.52"},{"category":"61 일반 전기 시스템","code":"","name":"+ 하되 안전를 배터리 단자의 배터리 (> 배선들교체 한다","wt":"19","minutes":"49","hours":"0.82"},{"category":"61 일반 전기 시스템","code":"","name":"2 타 차게 트럴크리드의와이머릴하니스 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"61 일반 전기 시스템","code":"","name":"「 타우측교저 한다 도어의와이머림하니 스플 좌측 또는","wt":"16","minutes":"46","hours":"0.77"},{"category":"61 일반 전기 시스템","code":"","name":"개고 70027 기게바그늘 단절","wt":"15","minutes":"45","hours":"0.75"},{"category":"61 일반 전기 시스템","code":"","name":"안전를 배터리 단자의빼 터리 (+> 배선들교체 한다","wt":"19","minutes":"49","hours":"0.82"},{"category":"61 일반 전기 시스템","code":"","name":"절점하기고안시 스텔 기","wt":"1","minutes":"31","hours":"0.52"},{"category":"61 일반 전기 시스템","code":"","name":"허 알포 뻐 터리 0) 배션배전기즐될장작/교 처한다","wt":"1","minutes":"31","hours":"0.52"},{"category":"61 일반 전기 시스템","code":"61 12 061","name":"충전 박스 20 및 장척/교제","wt":"20","minutes":"50","hours":"0.83"},{"category":"63 라이트","code":"","name":"-6312.804 양쪽 전조를 교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"63 라이트","code":"","name":"[309 얄쪽 미러 보조 방향지시등랄장착하기/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"63 라이트","code":"","name":"양측 160 전조를 교제","wt":"22","minutes":"52","hours":"0.87"},{"category":"63 라이트","code":"","name":"우측 160 전조등 달 장착","wt":"1","minutes":"31","hours":"0.52"},{"category":"63 라이트","code":"","name":"조등 들: 우측 160 전. 장착","wt":"19","minutes":"49","hours":"0.82"},{"category":"63 라이트","code":"","name":"좌측 160 전조등 교체","wt":"1","minutes":"31","hours":"0.52"},{"category":"63 라이트","code":"","name":"좌측 전조등 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"63 라이트","code":"63 10 535","name":"NS 주간 SWISS 컨트롤 뮤닛 교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"63 라이트","code":"63 10 535","name":"좌측 전조등 탈장착","wt":"16","minutes":"46","hours":"0.77"},{"category":"63 라이트","code":"63 12 646","name":"양측 60 전조등 달장착","wt":"1","minutes":"31","hours":"0.52"},{"category":"63 라이트","code":"63 13 755","name":"얄쪽 미러 보조 방향지시등 탈장착하기/교환하기","wt":"10","minutes":"40","hours":"0.67"},{"category":"64 히터/에어컨","code":"","name":"다 전기 히터를 탈장","wt":"1","minutes":"31","hours":"0.52"},{"category":"64 히터/에어컨","code":"","name":"랑그 전기 히터를교체 한다","wt":"11","minutes":"41","hours":"0.68"},{"category":"64 히터/에어컨","code":"","name":"착/교환히터/메머컨용블로머탈","wt":"19","minutes":"49","hours":"0.82"},{"category":"64 히터/에어컨","code":"","name":"히터/메머컨용 블로어 탈장착/교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"64 히터/에어컨","code":"64 21 545","name":"전기 히터-히터 mol 낼각수 호스를 교제한다","wt":"1","minutes":"31","hours":"0.52"},{"category":"64 히터/에어컨","code":"64 21 545","name":"전좋식 냉각수 펌프-보상 탤크 냄각수 호스를 교체한다","wt":"1","minutes":"31","hours":"0.52"},{"category":"64 히터/에어컨","code":"64 21 545","name":"히턴 코어 - 보상 탱크 냄각수 호스를 교체한다","wt":"1","minutes":"31","hours":"0.52"},{"category":"65 오디오/내비게이션/정보","code":"","name":"메머백 컨트롤 뮤닛탈장착","wt":"19","minutes":"49","hours":"0.82"},{"category":"65 오디오/내비게이션/정보","code":"65 20 150","name":"백업 안테나 탈장착/교환","wt":"37","minutes":"67","hours":"1.12"},{"category":"65 오디오/내비게이션/정보","code":"65 75 556","name":"HOY 컨트롤 File 교체한다","wt":"12","minutes":"42","hours":"0.7"},{"category":"65 오디오/내비게이션/정보","code":"65 77 720","name":"좌측 6-필러 메어백센서 탈잠착","wt":"10","minutes":"40","hours":"0.67"},{"category":"66 주차/정속주행/카메라","code":"","name":"탈장착 후진 카메라","wt":"19","minutes":"49","hours":"0.82"},{"category":"66 주차/정속주행/카메라","code":"66 12 610","name":"원격조절잘치 교체","wt":"1","minutes":"31","hours":"0.52"},{"category":"66 주차/정속주행/카메라","code":"66 20 522","name":"전방 초를파 센서 한개 탈잠착/교체","wt":"1","minutes":"31","hours":"0.52"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"","name":"선루프 - 조 작용 구동 모터 기머 장치 교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"","name":"선루프 - 조작룡구동 모터 기어 장치 탈장착","wt":"19","minutes":"49","hours":"0.82"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 11 510","name":"앞 좌측 또는 SS 도어잡금장치용 맥추에이터 탈장착/교환","wt":"25","minutes":"55","hours":"0.92"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 11 520","name":"앞 도어잠금장치의 양쪽 액추에이터 탈장착/교환","wt":"50","minutes":"80","hours":"1.33"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 11 520","name":"충전 HAS 액추에이터 교체","wt":"15","minutes":"45","hours":"0.75"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 61 005","name":"선루프 조작용 구동모터 기어장치 탈장착","wt":"15","minutes":"45","hours":"0.75"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 62 000","name":"앞 좌측 또는 우측 윈도우 레귤레이터용 플랫 모터 탈장착/교환","wt":"16","minutes":"46","hours":"0.77"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 62 010","name":"SASS 레귤레이터의 양쪽 플랫 모터 탈장착/교환","wt":"31","minutes":"61","hours":"1.02"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 62 500","name":"앞 좌측 또는 7S 윈도우 레귤레이터용 플랫 모터 탈장착/교환","wt":"15","minutes":"45","hours":"0.75"},{"category":"67 전기식 구동장치(차체 액추에이터)","code":"67 62 510","name":"앞 윈도우 레귤레이터의 양쪽 플랫 모터 탈장착/교환","wt":"29","minutes":"59","hours":"0.98"},{"category":"72 차체 구성품/액세서리","code":"","name":"동반자측메머백 보들 탈장착/교환 모듈","wt":"36","minutes":"66","hours":"1.1"},{"category":"72 차체 구성품/액세서리","code":"","name":"모든 뒤안전 벨트 탈장착/교환","wt":"29","minutes":"59","hours":"0.98"},{"category":"72 차체 구성품/액세서리","code":"","name":"앞 양쪽 안전 벨트 탈장착/교환","wt":"19","minutes":"49","hours":"0.82"},{"category":"72 차체 구성품/액세서리","code":"","name":"앞 양쪽 하부 벨트 탈장착/교환는","wt":"1","minutes":"31","hours":"0.52"},{"category":"72 차체 구성품/액세서리","code":"","name":"우측 시트 사미드 - 메머백앞 좌측 또는 탈장착/교환","wt":"1","minutes":"31","hours":"0.52"},{"category":"72 차체 구성품/액세서리","code":"","name":"우측안전 벨트 탈장착/교환앞 좌측 또는","wt":"14","minutes":"44","hours":"0.73"},{"category":"72 차체 구성품/액세서리","code":"72 11 032","name":"Sos 안전벨트 탈장착/교환","wt":"24","minutes":"54","hours":"0.9"},{"category":"72 차체 구성품/액세서리","code":"72 11 100","name":"뒤 좌측 또는 우측 안전벨트 탈장착/교환","wt":"18","minutes":"48","hours":"0.8"},{"category":"72 차체 구성품/액세서리","code":"72 11 530","name":"앞 좌측 또는 우측 안전벨트 탈장착/교환","wt":"12","minutes":"42","hours":"0.7"},{"category":"72 차체 구성품/액세서리","code":"72 11 532","name":"앞 얄족 안전벨트 탈장착/교환","wt":"22","minutes":"52","hours":"0.87"},{"category":"72 차체 구성품/액세서리","code":"72 11 543","name":"앞 양쪽 하부벨트 탈장착/교환","wt":"10","minutes":"40","hours":"0.67"},{"category":"72 차체 구성품/액세서리","code":"72 11 600","name":"동반자측 메머백 모듈 탈장착/교환","wt":"40","minutes":"70","hours":"1.17"},{"category":"72 차체 구성품/액세서리","code":"72 12 060","name":"좌측 또는 우측 매리 메어백 탈잠착/교환","wt":"24","minutes":"54","hours":"0.9"},{"category":"72 차체 구성품/액세서리","code":"72 12 061","name":"좌측 또는 우측 매리 메어백 탈장착/교환","wt":"26","minutes":"56","hours":"0.93"},{"category":"72 차체 구성품/액세서리","code":"72 12 560","name":"좌측 또는 2S 매리 메어백 탈잠착/교환","wt":"22","minutes":"52","hours":"0.87"},{"category":"84 통신 시스템","code":"","name":"058 허브 탈장착/교체","wt":"19","minutes":"49","hours":"0.82"},{"category":"84 통신 시스템","code":"84 31 556","name":"동반자측 핸즈프리 시스템용 마이크로폰 탈장착/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"84 통신 시스템","code":"84 91 521","name":"문전자측 핸즈프리 시스템용 마이크로폰 탈장착/교환하기","wt":"1","minutes":"31","hours":"0.52"},{"category":"99 페인팅","code":"","name":"ede 위한 우측 프론트 사미드 패널 분해 및 설치작업","wt":"16","minutes":"46","hours":"0.77"},{"category":"99 페인팅","code":"","name":"ede 위해 프론트 도어 좌측 또는 우측 탈부착 작업","wt":"1","minutes":"31","hours":"0.52"},{"category":"99 페인팅","code":"","name":"도장를 위한 좌측 프론트 사이드 패널 분해 및 설치작업","wt":"16","minutes":"46","hours":"0.77"},{"category":"99 페인팅","code":"","name":"만부콕펙인 도어 좌도잘를 또는 우측 위해 프론트","wt":"19","minutes":"49","hours":"0.82"},{"category":"99 페인팅","code":"","name":"우측 뒤 사미드 패널 철거 및 장착작업시 도장한다","wt":"15","minutes":"45","hours":"0.75"},{"category":"99 페인팅","code":"","name":"우측뒤 | 사미드우측뒤및장착작업시도장 한다 패널 철거","wt":"19","minutes":"49","hours":"0.82"},{"category":"99 페인팅","code":"","name":"좌측 뒤 MOIS 패널 철거 및 장착작업시 도장한다","wt":"1","minutes":"31","hours":"0.52"},{"category":"99 페인팅","code":"","name":"좌측 뒤사미드및장착작업시도장 한다 패널 철거","wt":"19","minutes":"49","hours":"0.82"}],"engines":[]}];   // 내장 고장수리 작업시간(선택)
    // M모델 판별 (M-ZF8HP / M-DCT 가격·작업시간 분기): 모델명 정규식 + M엔진(S55/S58/S63/S68…) 코드
    var S9_M_RE = /\bi3\s*M\b/;
    var S9_HYD_PS = {};   // 유압식 파워스티어링 세대(파워스티어링 오일 소모품 표시)   // bmw_i3: 전기차(EPS)
    function s9IsM(v){ return !!v && (S9_M_RE.test(v.model_type||'') || /^S\d\d/i.test(v.engine_code||'')); }
    var S9_LABEL = 'i3';
    function s9LabelRe(tail){ return new RegExp('^'+S9_LABEL.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![0-9A-Za-z])'+(tail||''),'i'); }
    function s9Model(mt){ mt=String(mt||'').trim(); return s9LabelRe().test(mt) ? mt : (S9_LABEL+' '+mt).trim(); }              // 'X4 M Competition' → 그대로, '520d' → '5 520d'
    function s9GenLabel(g){ var t=String((g&&g.title)||'').replace(/\s*\(.*\)\s*$/,'').trim(); return t||S9_LABEL; }       // '6 GT (G32)' → '6 GT', 'iX1 (U11)' → 'iX1'
    function s9GenTitle(g){ var t=String((g&&g.title)||''); var re=s9LabelRe('\\s*'); return re.test(t) ? ('BMW '+S9_LABEL+' '+t.replace(re,'')) : ('BMW '+t); }
    var S9_METHOD_DOCS_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/method-docs"; // 작업 매뉴얼(PDF·양식 문서) 조회
    var S9_MD={};   // variant_key → {loading, items, synonyms, at}
    var S9_LABOR_SEARCH_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-search"; // 고장수리 서버 검색
    var S9_LABOR_OK=false;
    function s9ApplyLabor(L){
      try{
        if(!L) return false;
        function mapItem(it){ return {job_category:it.category, code:it.code, op_code:it.code, job_name:it.name,
          wt:it.wt, minutes:it.minutes, hours:it.hours, labor_time_h:it.hours,
          related_part_no:'', related_part_category:'', method_url:''}; }
        if(L.common && Array.isArray(L.engines)){
          var gk=(L.generation_key||'bmw_i3_i01');
          var common=(L.common||[]).map(mapItem), n=0;
          function s9MatchEng(v){
            var ec=(v.engine_code||'').toUpperCase();
            var mt=(v.model_type||'').toLowerCase();
            var base=mt.replace('xdrive','').replace('competition','').replace(/\s+/g,' ').trim();
            var eng=null;
            L.engines.forEach(function(e){ if(eng||!e.special)return; if(mt.indexOf(String(e.special).toLowerCase())>=0) eng=e; });
            if(!eng) L.engines.forEach(function(e){ if(!eng&&e.model&&(e.model||'').toLowerCase().replace(/\s+/g,' ').trim()===base) eng=e; });
            if(!eng) L.engines.forEach(function(e){ if(eng||e.special)return; var ek=(e.engine||e.key||'').toUpperCase(); if(ek&&ek.indexOf('_')<0&&ec.indexOf(ek)===0) eng=e; });
            return eng;
          }
          for(var k in DATA.variants){ var v=DATA.variants[k]; if(v.generation_key!==gk) continue;
            if(v._wt) continue;
            var eng=s9MatchEng(v);
            v.labor=(v.labor||[]).concat(eng?(eng.items||[]).map(mapItem):[], common); v._wt=1; n++;
          }
          console.log('[S9] 작업시간 동기화 OK ('+gk+' '+n+'종 · 공통 '+L.common.length+'건)'); return n>0;
        }
        var applied=0;
        for(var k2 in DATA.variants){ if(Array.isArray(L[k2])&&!DATA.variants[k2]._wt){ DATA.variants[k2].labor=(DATA.variants[k2].labor||[]).concat(L[k2]); DATA.variants[k2]._wt=1; applied++; } }
        if(applied){ console.log('[S9] 작업시간 동기화 OK (variant '+applied+'종)'); return true; }
        return false;
      }catch(e){ console.warn('[S9] 작업시간 병합 실패', e); return false; }
    }
    // [v2.2] 레거시 카테고리 정규화 — 1~4시리즈 DB(구 분류명)를 표준 분류명(Series-5 기준)으로 통일 (표준 데이터는 no-op)
    //   소모품 part_category / 작업 job_category(related_part_category 기준) / 오일 system 표기
    function s9NormalizeLegacy(){
      try{
        var CMAP={'에어크리너':'엔진오일','엔진오일필터':'엔진오일','엔진오일':'엔진오일','에어컨필터':'에어컨,히터 필터',
          '브레이크디스크_앞':'프론트 브레이크','브레이크패드_앞':'프론트 브레이크','브레이크센서_앞':'프론트 브레이크',
          '브레이크디스크_뒤':'리어 브레이크','브레이크패드_뒤':'리어 브레이크','브레이크센서_뒤':'리어 브레이크',
          '디퍼런셜오일_뒤':'디퍼런셜','디퍼런셜오일_앞':'디퍼런셜','자동변속기오일':'자동변속기 오일',
          '트랜스퍼박스':'트랜스퍼케이스 오일','트랜스퍼 박스':'트랜스퍼케이스 오일','트랜스퍼오일':'트랜스퍼케이스 오일','트랜스퍼케이스오일':'트랜스퍼케이스 오일'};
        var LMAP={'엔진오일':'엔진오일','엔진오일필터':'엔진오일','에어크리너':'엔진오일','에어컨필터':'에어컨,히터 필터','연료필터':'연료필터',
          '브레이크디스크_앞':'프론트 브레이크','브레이크패드_앞':'프론트 브레이크','브레이크센서_앞':'프론트 브레이크',
          '브레이크디스크_뒤':'리어 브레이크','브레이크패드_뒤':'리어 브레이크','브레이크센서_뒤':'리어 브레이크',
          '디퍼런셜오일_뒤':'리어 디퍼런셜','디퍼런셜오일_앞':'프론트 디퍼런셜','자동변속기오일':'자동변속기',
          '트랜스퍼박스':'트랜스퍼 케이스','트랜스퍼 박스':'트랜스퍼 케이스','트랜스퍼오일':'트랜스퍼 케이스','트랜스퍼케이스오일':'트랜스퍼 케이스'};
        var FMAP={'디퍼런셜오일_뒤':'디퍼런셜 오일 (뒤)','디퍼런셜오일_앞':'디퍼런셜 오일 (앞)','자동변속기오일':'자동변속기 오일',
          '배터리 용량':'배터리 (12V)','감속기 오일_뒤':'감속기 오일 (뒤)','감속기 오일_앞':'감속기 오일 (앞)','수동변속기오일':'수동변속기 오일'};
        for(var k in DATA.variants){ var v=DATA.variants[k];
          // slot 방식 데이터(X1 등): slot → 구 분류명 → 표준 분류명. spec이 '해당없음'인 플레이스홀더 행은 제거, spec은 부품명에 병기
          var SLOT={air:'에어크리너',oilfilter:'엔진오일필터',oil:'엔진오일',cabin:'에어컨필터',fuel:'연료필터',fdisc:'브레이크디스크_앞',fpad:'브레이크패드_앞',fsensor:'브레이크센서_앞',
            rdisc:'브레이크디스크_뒤',rpad:'브레이크패드_뒤',rsensor:'브레이크센서_뒤',fdiff:'디퍼런셜오일_앞',rdiff:'디퍼런셜오일_뒤',transfer:'트랜스퍼박스',brakefluid:'브레이크액',ps:'파워스티어링 오일',coolant:'냉각수'};
          v.consumables=(v.consumables||[]).filter(function(c){ return !(c.slot && /^\s*해당\s*없음/.test(c.spec||'')); });
          // slot/spec 없이 오는 X1형 데이터('디퍼런셜·구동계 유체' 묶음): 부품명으로 표준 분류 추정, 오일·용량 탭이 '해당없음'인 계통의 행은 제거
          var NA=function(re){ return (v.fluids||[]).some(function(f){ return re.test(f.system||'') && ((f.fluid_name||'')==='해당없음' || /미적용|해당없음|없음/.test(f.service_note||'') || parseFloat(f.capacity)===0); }); };
          var naRear=NA(/디퍼런셜.*(뒤|리어)/), naFront=NA(/디퍼런셜.*(앞|프론트)/), naTc=NA(/트랜스퍼/);
          v.consumables=v.consumables.filter(function(c){ if(c.slot) return true; var nm=(c.part_name||'');
            if((c.part_category||'').trim()==='디퍼런셜·구동계 유체'){
              if(/파워\s*스티어링/.test(nm)) return !!S9_HYD_PS[v.generation_key];
              if(/리어\s*디퍼런셜|디퍼런셜.*뒤/.test(nm)) return !naRear;
              if(/프론트\s*디퍼런셜|디퍼런셜.*앞/.test(nm)) return !naFront;
              if(/트랜스퍼/.test(nm)) return !naTc;
            }
            return true; });
          v.consumables.forEach(function(c){ if(c.slot) return; var raw=(c.part_category||'').trim(), nm=(c.part_name||'');
            if(raw==='디퍼런셜·구동계 유체'){
              c.part_category = /디퍼런셜/.test(nm)?'디퍼런셜' : /트랜스퍼/.test(nm)?'트랜스퍼케이스 오일' : /브레이크액/.test(nm)?'브레이크액' : /냉각수/.test(nm)?'냉각수' : /파워\s*스티어링/.test(nm)?'파워스티어링 오일' : raw;
            } else if(raw==='엔진오일'){
              if(/에어컨|마이크로\s*필터|활성탄|실내|캐빈|히터/.test(nm)) c.part_category='에어컨,히터 필터';
              else if(/연료\s*필터/.test(nm)) c.part_category='연료필터';
            } });
          v.consumables.forEach(function(c){
            var raw=(c.part_category||'').trim(); if(c.slot && SLOT[c.slot]) raw=SLOT[c.slot]; c._raw_category=raw;
            if(raw==='기타소모품' && /DTF|Dtf|트랜스퍼/i.test(c.part_name||'')) c.part_category='트랜스퍼케이스 오일';
            else if(CMAP[raw]) c.part_category=CMAP[raw];
            else if(c.slot && SLOT[c.slot]) c.part_category=raw;
            if(c.slot && c.spec && (c.part_name||'').indexOf(c.spec)<0) c.part_name=(c.part_name||'')+' ('+c.spec+')';
            if(c.part_category==='디퍼런셜' && /Hypoid|Axle|하이포이드|액슬/i.test(c.part_name||'') && !/디퍼런셜 오일/.test(c.part_name||'')){
              var g=(c.part_name||'').match(/G\s?\d/i); var front=/앞|front/i.test(raw+' '+(c.part_name||''));
              c.part_name=(front?'프론트':'리어')+' 디퍼런셜 오일'+(g?(' ('+g[0].replace(/\s/,'')+')'):''); }
          });
          (v.labor||[]).forEach(function(l){
            var rpc=(l.related_part_category||'').trim();
            if(LMAP[rpc]){ l.job_category=LMAP[rpc]; l.related_part_category=LMAP[rpc]; }
            else if(rpc && /^(정기점검|소모품교환|오일교환|브레이크)$/.test((l.job_category||'').trim())) l.job_category=rpc;
            if(l.job_category==='자동변속기'){ var m=(l.job_name||'').match(/^자동변속기\s*오일\s*교환\s*(?:\((.+?)\))?\s*$/); if(m) l.job_name=(m[1]?m[1]:'자동변속기 오일')+' 교환/점검'; }
          });
          (v.fluids||[]).forEach(function(f){ var s=(f.system||'').trim(); if(FMAP[s]){ f._system_raw=s; f.system=FMAP[s]; } });
        }
      }catch(e){ console.warn('[S9] 레거시 분류 정규화 실패', e); }
    }
    function s9MergeOilLabor(){
      try{
        var re=/에어크리너|에어필터|오일필터|엔진오일\s*스펙/;
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; if(!L.length) continue;
          var out=[], merged=false;
          for(var i=0;i<L.length;i++){ var l=L[i];
            var hit=(l.job_category==='엔진오일') && re.test(l.job_name||'');
            if(hit){ if(!merged){ merged=true;
              out.push({job_category:'엔진오일', code:'', op_code:'', job_name:'엔진오일 교환',
                wt:null, minutes:null, hours:1, labor_time_h:1,
                related_part_category:'엔진오일', related_part_no:'', method_url:''}); } }
            else out.push(l);
          }
          if(merged) v.labor=out;
        }
      }catch(e){ console.warn('[S9] 엔진오일 병합 실패', e); }
    }
    function s9FixAutoTrans(){
      try{
        function zfDetect(n){
          n=(n||'');
          if(/DCT|DKG|GS7D|듀얼\s?클러치|듀얼클러치/i.test(n)) return 'DCT';       // DCT(M-DCT/7DCT) → 팬 교환/레벨링 규격 미적용
          if(/AISIN|아이신|GA8G|GA8F|GA6F|AW-?1/i.test(n)){                       // 횡치 Aisin: 8단(F40/F44/F45/F48 등) / 6단(i8 등, 가격표 미등록)
            return /6단|6-?speed|GA6F|F21/i.test(n) ? 'Aisin6' : 'Aisin8'; }
          if(/8\s?HP|8\s?ZF|GA8/i.test(n)) return 'ZF8HP';
          if(/6\s?HP|6\s?ZF|GA6|6\s?Auto|6L45/i.test(n)) return 'ZF6HP';
          if(/A5S|5\s?HP|5\s?Auto/i.test(n)) return 'ZF5HP';
          return null;
        }
        function zfFamily(name, gen, hint, v){
          var f=zfDetect(name)||zfDetect(hint);
          if(!f){
            // (이 시리즈는 세대별 기본 규칙 없음 — 기본 ZF 8HP 계열)
          }
          f=f||'ZF8HP';
          if(f==='ZF8HP' && s9IsM(v)) f='M-ZF8HP';                       // M모델 8HP → M-ZF8HP (가격표 2h)
          return f;
        }
        var ZF_LABEL={Aisin8:'Aisin 8단 횡치'};
        function zfTime(fam, hint){ var dg=(typeof s9DsgFor==='function')?s9DsgFor(fam, hint||''):null; if(dg&&dg.item&&s9PriceNum(dg.item.time)>0) return s9PriceNum(dg.item.time);   // 관리자 등록 코드 시간 우선
          var T=(typeof S9_PRICE!=='undefined'&&S9_PRICE.trans)||[]; for(var i=0;i<T.length;i++){ if(T[i].key===fam && T[i].time) return T[i].time; } return 1.7; }
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[];
          var hint=''; (v.fluids||[]).forEach(function(f){ if(/자동변속기/.test(f.system||'')) hint+=' '+(f.spec||'')+' '+(f.fluid_name||''); });
          for(var i=0;i<L.length;i++){ var l=L[i];
            if(l.job_category!=='자동변속기' && l.job_category!=='AT') continue;
            var fam=zfFamily(l.job_name, v.generation_key, hint, v);
            if(fam==='DCT'||fam==='Aisin6') continue;       // DCT·Aisin 6단은 가격표 규격 없음 → DB 값 그대로 유지
            var lbl=ZF_LABEL[fam]||fam, tm=zfTime(fam, hint);
            var base=(l.job_name||'').replace(/\s*교환\/(점검|레벨링)\s*$/,'').trim();
            var code=(base && !/^자동변속기\s*오일$/.test(base) && base.indexOf(lbl)<0 && base.indexOf(fam)<0)?base:'';
            l.job_name_full=(code?code+' ':'')+lbl+' 교환/레벨링';
            l.job_name='자동변속기 오일 교환'; l.job_tag=lbl+(code?(' · '+code):'');   // 짧은 작업명 + 배지(계열 · 규격) — 원래 이름은 툴팁
            l.labor_time_h=tm; l.hours=tm;
          }
        }
      }catch(e){ console.warn('[S9] 자동변속기 보정 실패', e); }
    }
    function s9AddFluidConsumables(){
      try{
        function pno(s){ var m=(s||'').match(/부품번호\s*([0-9][0-9 ]{6,}[0-9])/); return m?m[1].trim():''; }
        function grade(f){ var m=((f.fluid_name||'')+' '+(f.spec||'')).match(/OSP|G\s?[1-5]/i); return m?m[0].replace(/\s/g,''):''; }
        var HYD_PS=S9_HYD_PS; // 유압식 PS(전동식 외) → 파워스티어링 오일 포함
        for(var k in DATA.variants){ var v=DATA.variants[k]; var fl=v.fluids||[]; var add=[];
          var hasDiff=(v.consumables||[]).some(function(c){return c.part_category==='디퍼런셜';});
          var hasTc=(v.consumables||[]).some(function(c){return c.part_category==='트랜스퍼케이스 오일';});
          var hasCat=function(cat){ return (v.consumables||[]).some(function(c){return c.part_category===cat;}); };
          var hasSpecRow=(v.consumables||[]).some(function(c){return /^권장규격/.test(c.part_name||'');});
          function find(re){ for(var i=0;i<fl.length;i++){ if(re.test(fl[i].system||'')) return fl[i]; } return null; }
          var eo=find(/엔진오일/);
          var specRow=null; (v.consumables||[]).forEach(function(c){ if(/^권장규격/.test(c.part_name||'')) specRow=c; });
          if(eo && eo.spec && specRow && (specRow.part_name||'').indexOf('(')<0){ specRow.part_name='권장규격 ('+eo.spec+(eo.viscosity?(' '+eo.viscosity):'')+')'; }
          if(eo && eo.spec && !hasSpecRow){ add.push({part_category:'엔진오일', part_name:'권장규격 ('+eo.spec+(eo.viscosity?(' '+eo.viscosity):'')+')', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          fl.forEach(function(f){ if(hasDiff) return; if(!/디퍼런셜/.test(f.system||'')) return; if(!f.fluid_name||f.fluid_name==='-'||f.fluid_name==='해당없음'||/미적용|미확보|해당없음|없음/.test(f.service_note||'')||parseFloat(f.capacity)===0) return;
            var rear=/뒤|리어|rear/i.test(f.system||''); var g=grade(f);
            add.push({part_category:'디퍼런셜', part_name:(rear?'리어':'프론트')+' 디퍼런셜 오일'+(g?(' ('+g+')'):''), position:null, oem_part_no:pno(f.service_note), aftermarket_part_no:'', buy_url:''}); });
          var tc=find(/트랜스퍼/);
          if(tc && !hasTc && tc.fluid_name && tc.fluid_name!=='-' && tc.fluid_name!=='해당없음' && !/미적용|미확보|해당없음|없음/.test(tc.service_note||'') && parseFloat(tc.capacity)!==0){
            add.push({part_category:'트랜스퍼케이스 오일', part_name:tc.fluid_name, position:null, oem_part_no:pno(tc.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(!hasCat('브레이크액')) add.push({part_category:'브레이크액', part_name:'브레이크액 DOT 4', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''});
          if(HYD_PS[v.generation_key] && !hasCat('파워스티어링 오일')){ add.push({part_category:'파워스티어링 오일', part_name:'파워스티어링 오일 (CHF 11S)', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          var cl=find(/냉각수/);
          if(cl && !hasCat('냉각수')){ var cnm=(cl.fluid_name&&cl.fluid_name!=='-')?cl.fluid_name:(cl.spec||''); if(cnm==='냉각수') cnm='';
            add.push({part_category:'냉각수', part_name:'냉각수'+(cnm?(' ('+cnm+')'):''), position:null, oem_part_no:pno(cl.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(add.length){ var merged=(v.consumables||[]).concat(add);
            var ORD={'엔진오일':0,'에어컨,히터 필터':1,'에어컨, 히터 필터':1,'연료필터':2,'프론트 브레이크':3,'리어 브레이크':4,'디퍼런셜':5,'자동변속기 오일':6,'트랜스퍼케이스 오일':7,'브레이크액':8,'파워스티어링 오일':9,'냉각수':10};
            v.consumables = merged.map(function(c,idx){var o=ORD[c.part_category]; return {c:c,i:idx,o:(o==null?11:o)};}).sort(function(a,b){return (a.o-b.o)||(a.i-b.i);}).map(function(x){return x.c;}); }
        }
      }catch(e){ console.warn('[S9] 소모품 추가 실패', e); }
    }
    // [v2] Supabase에서 받은 고장수리 작업시간 페이로드를 병합 후 후처리
    function s9PostProcess(repairList){
      (repairList||[]).forEach(function(L){ if(s9ApplyLabor(L)) S9_LABOR_OK=true; });
      s9NormalizeLegacy();       // 레거시 분류명 → 표준 분류명 (반드시 먼저)
      s9MergeOilLabor();
      s9FixAutoTrans();
      s9AddFluidConsumables();
    }
    const FUELKR = {Diesel:'디젤', Petrol:'가솔린', Hybrid:'하이브리드', PHEV:'PHEV', Electric:'전기'};
    const GEN_IMG = {
      'bmw_i3_i01':'https://cdn.imweb.me/upload/S2021110253d18bba1286f/4a9f57f916bf6.png'
    };
    const TABS = [
      {key:'spec',label:'기본제원'},{key:'issues',label:'트러블노트'},{key:'consumables',label:'소모품'},
      {key:'fluids',label:'오일·용량'},{key:'labor',label:'작업시간·매뉴얼'},{key:'videos',label:'작업영상',hide0:true},{key:'cleaning',label:'클리닝'}
    ];
    const root = document.getElementById('s9-bmw-i3-series-page');
    const S9_VEHICLE_SELECT_URL = "https://s9a.co.kr/bmw_select";
    const $ = id => document.getElementById(id);
    const esc = s => (s==null?'':String(s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const SHOP_SEARCH_URL = "/search?q=";
    const METHOD_URL = "/search?q=";
    // ── 오일·용량 "수정요청" 수신 설정 ──  URL이 있으면 URL 우선(쿼리로 차량/항목 전달), 없으면 이메일(mailto)
    const S9_FIX_URL   = "";                 // 예: "https://s9academy.imweb.me/inquiry"
    const S9_FIX_EMAIL = "bae6461@naver.com";   // 수신 이메일
    // ── 오일·용량 "수정요청" → 구글폼 연동 ──  폼 제작 후 "미리채우기 링크"에서 주소·entry ID 입력
    const S9_GFORM_URL = "";        // 예: https://docs.google.com/forms/d/e/1FAIpQLSxxxx/viewform
    const S9_GFORM_ENTRY = {        // 자동입력 4개 질문의 entry ID (예: "entry.123456")
      car:    "",   // Q1 차량(자동입력)
      vkey:   "",   // Q2 차량 코드(자동입력)
      system: "",   // Q3 수정 대상 항목(자동입력)
      current:""    // Q4 현재 등록된 값(자동입력)
    };
    // ── 오일·케미컬 가격표 (광명점/광주점), 2026-06-16 기준 ──
    var S9_PRICE = {
      engine:{ grades:['프리미엄 합성유','권장 규격 합성유','합성유','기본'],
        gm:{3:[176000,139000,108000,86000],4:[219000,169000,127000,98000],5:[261000,198000,147000,110000],6:[303000,228000,167000,123000],7:[346000,258000,186000,135000],8:[388000,288000,206000,147000],9:[431000,318000,226000,160000],10:[473000,348000,245000,172000],11:[515000,378000,265000,184000],12:[558000,408000,285000,197000]},
        gj:{3:[152000,123000,95000,84000],4:[188000,149000,112000,97000],5:[224000,175000,129000,110000],6:[260000,202000,146000,124000],7:[296000,228000,163000,137000],8:[332000,254000,180000,150000],9:[368000,280000,197000,163000],10:[404000,306000,214000,176000],11:[440000,332000,231000,190000],12:[476000,359000,248000,203000]} },
      coolant:{ items:[['진공순환식 냉각수 교환작업',55000],['프리미엄 냉각수 8L',96000]], total:166100 },
      trans:[
        {key:'ZF8HP',label:'ZF8HP (8HP45/70)',price:516000,note:'미션오일 팬 부품셋트 · 미션오일 6L · 팬 교환/레벨링',time:1.7,method:'https://drive.google.com/file/d/1Xorc4NwD4q6ty1q-0DwSLyhnRnLqVnwC/view?usp=sharing'},
        {key:'M-ZF8HP',label:'M-ZF8HP',price:675000,note:'미션오일 팬 부품셋트 · 미션오일 6L · 팬 교환/레벨링',time:2,method:''},
        {key:'M-DCT',label:'M-DCT',price:1280000,note:'정품 오일팬 · 흡입/압력 필터 · DCT1+ 7L',time:2,method:'https://docs.google.com/presentation/d/1k6PI0b6AzFnG6_m_YxYImbkvV30C-nR7/edit?usp=sharing'},
        {key:'ZF6HP',label:'ZF6HP',price:522000,note:'미션오일 팬 부품셋트 · 미션오일 6L · 팬 교환/레벨링',time:1.6,method:''},
        {key:'Aisin8',label:'Aisin 8단 횡치 (GA8G45AW/GA8F22AW)',price:369000,note:'미션오일 6L · 오버플로우 파이프 교환/레벨링',time:1.2,method:'https://docs.google.com/presentation/d/1-uqh-GaPnyzTPQ6nrjCQAgWbbVYroq6A/edit'} ],
      diff:{ oils:{G1:46000,G2:46000,G3:55000,G4:99000,G5:46000,OSP:45000}, front:60000, rear:50000, vat:1.1 },
      transfer:{ oil:45000, labor:70000, total:126500 },
      ac:{ '1234yf':35000, 'R134a':10000, equip:30000 },
      battery:{ all:[
        ['AGM60',190000,200000],['AGM70',205000,219000],['AGM80',225000,242000],['AGM95',266000,290000],['AGM105',320000,351000],
        ['GB450LS',74000,115000],['54459',77000,118000],['56219',93000,138000],['57820',100000,146000],['59042',120000,170000],
        ['60044',142000,197000],['95R',126000,178000],['64-114',132000,185000],['GB40AL',66000,105000],['GB40R',66000,105000],
        ['GB50L',78000,119000],['GB60R',93000,138000],['GB60AL',93000,138000],['GB80 L/R',100000,146000],['GB90 L/R',107000,155000],
        ['GB100 L/R',120000,170000],['GB120 L/R',157000,215000],['GB150 L',167000,227000],['GB170 L',187000,251000],['GB200 L',216000,286000] ] }
    };

    // ── [2026-11-24] 가격표 서버 연동: catalog-prices(브랜드 bmw) — 'S9 가격표 관리자'에서 저장하면 새로고침 시 반영. 서버 미등록·실패 시 위 내장 가격표(2026-06-16) 사용 ──
    var S9_PRICE_BUILTIN = JSON.parse(JSON.stringify(S9_PRICE));
    var S9_PRICE_META = { brand:'bmw', version:0, updated_at:'', note:'', source:'builtin' };
    var S9_PRICES_URL = S9_CATALOG.functionUrl.replace(/\/catalog\/?$/, '/catalog-prices');
    function s9PriceNum(v){ if(v==null||v==='') return 0; var n=Number(String(v).replace(/[^0-9.\-]/g,'')); return isFinite(n)?n:0; }
    function s9NormPrices(d){
      var B=S9_PRICE_BUILTIN; d=(d&&typeof d==='object')?d:{};
      ['engine','coolant','trans','diff','transfer','ac','battery'].forEach(function(k){ if(d[k]==null) d[k]=JSON.parse(JSON.stringify(B[k])); });
      if(!d.dsg||typeof d.dsg!=='object'||Array.isArray(d.dsg)) d.dsg={};
      var LIT=[3,4,5,6,7,8,9,10,11,12];
      if(!Array.isArray(d.engine.grades)||!d.engine.grades.length) d.engine.grades=B.engine.grades.slice();
      ['gm','gj'].forEach(function(b){ if(!d.engine[b]) d.engine[b]={}; LIT.forEach(function(L){ var a=d.engine[b][L]; if(!Array.isArray(a)) a=((B.engine[b]&&B.engine[b][L])||[]).slice(); while(a.length<d.engine.grades.length) a.push(0); d.engine[b][L]=a.slice(0,d.engine.grades.length); }); });
      if(!Array.isArray(d.coolant.items)) d.coolant.items=[]; if(d.coolant.vat==null) d.coolant.vat=0.1;
      d.coolant.total=Math.round(d.coolant.items.reduce(function(s,it){ return s+s9PriceNum(it[1]); },0)*(1+s9PriceNum(d.coolant.vat)));
      if(!Array.isArray(d.trans)) d.trans=[];
      Object.keys(d.dsg).forEach(function(c){ var it=d.dsg[c]; if(!it||typeof it!=='object'){ delete d.dsg[c]; return; } if(!Array.isArray(it.lines)) it.lines=[]; if(!it.branch) it.branch={gm:true,gj:false}; if(it.vat==null) it.vat=0.1; });
      if(!d.diff.oils) d.diff.oils={}; if(d.diff.vat==null) d.diff.vat=1.1;
      d.transfer.total=Math.round((s9PriceNum(d.transfer.oil)+s9PriceNum(d.transfer.labor))*1.1);
      if(!Array.isArray(d.battery.all)) d.battery.all=[];
      return d;
    }
    function s9LoadPrices(){
      return fetch(S9_PRICES_URL, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({token:s9GetToken(), brand:S9_PRICE_META.brand})})
        .then(function(r){ return r.json().then(function(p){ return {ok:r.ok, p:p}; }); })
        .then(function(x){ var p=x.p||{}; if(!x.ok||p.error||!p.data) return false;
          S9_PRICE=s9NormPrices(p.data); S9_PRICE_META.version=p.version||0; S9_PRICE_META.updated_at=p.updated_at||''; S9_PRICE_META.note=p.note||''; S9_PRICE_META.source='server';
          console.log('[S9] 가격표 서버본 v'+S9_PRICE_META.version+' 적용'); return true; })
        .catch(function(e){ console.warn('[S9] 가격표 서버 로드 실패 — 내장 가격표 사용', e); return false; });
    }
    function s9PricesReady(p){ return Promise.race([p, new Promise(function(r){ setTimeout(function(){ r(false); }, 4000); })]).catch(function(){ return false; }); }
    // 변속기 → 관리자 페이지에서 등록한 견적 가격표(dsg). 스펙의 변속기 코드(GA8HP51Z·GA8HP60MH…) 전체 → 접두어(5자 이상) → 계열 키(ZF8HP·M-ZF8HP·M-DCT·ZF6HP·Aisin8) 순으로 찾는다
    function s9DsgFor(fam, specText){
      var D=(S9_PRICE&&S9_PRICE.dsg)||{}; var keys=Object.keys(D); if(!keys.length) return null;
      var norm=function(s){ return String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,''); };
      var map={}; keys.forEach(function(k){ map[norm(k)]=k; });
      var cands=[]; var txt=String(specText||'').toUpperCase().replace(/\s+(X?MH)\b/g,'$1');
      (txt.split(/[^A-Z0-9]+/)).forEach(function(t){ if(t.length<4||!/[A-Z]/.test(t)||!/\d/.test(t)) return; for(var L=t.length; L>=5; L--) cands.push(t.slice(0,L)); });
      if(fam) cands.push(norm(fam));
      for(var i=0;i<cands.length;i++){ var k=map[cands[i]]; if(k && D[k] && (D[k].lines||[]).length) return {code:k, item:D[k]}; }
      return null;
    }
    function s9EstTotals(d){ var ps=0, ls=0; (d.lines||[]).forEach(function(l){ if(l.kind==='part') ps+=s9PriceNum(l.qty==null?1:l.qty)*s9PriceNum(l.unit); else ls+=s9PriceNum(l.price); }); var sup=ps+ls, vat=Math.round(sup*s9PriceNum(d.vat==null?0.1:d.vat)); return {parts:ps,labor:ls,supply:sup,vat:vat,total:sup+vat}; }
    function s9EstHTML(d){ var T=s9EstTotals(d); function w(n){ return Number(n).toLocaleString('ko-KR'); }
      var rows=(d.lines||[]).map(function(l){ var nm=''; if(l.no) nm+='<span class="s9-est-no">'+esc(l.no)+'</span>';
        nm+='<span class="s9-est-nm">'+esc(l.name)+(l.time?'<span class="s9-est-time">'+esc(l.time)+'h</span>':'')+'</span>';
        if(l.kind==='part'){ var q=(l.qty==null?1:l.qty); nm+='<span class="s9-est-q">'+esc(q)+(l.uom?esc(l.uom):'개')+' × '+w(s9PriceNum(l.unit))+'원</span>'; return '<tr><td>'+nm+'</td><td>'+w(s9PriceNum(q)*s9PriceNum(l.unit))+'</td><td class="dash">–</td></tr>'; }
        return '<tr><td>'+nm+'</td><td class="dash">–</td><td>'+w(s9PriceNum(l.price))+'</td></tr>'; }).join('');
      return '<div class="s9-est"><div class="s9-est-sum"><div><span class="s9-est-k">합계 금액</span><span class="s9-est-k2">부품 + 공임 · VAT 포함</span></div><div class="s9-est-sum-v">'+w(T.total)+'<small>원</small></div></div>'
        +'<table class="s9-est-tbl"><colgroup><col class="c1"><col class="c2"><col class="c3"></colgroup><thead><tr><th>작업내용</th><th>부품액</th><th>공임액</th></tr></thead><tbody>'+rows+'</tbody>'
        +'<tfoot><tr class="s9-est-sub"><td>소계</td><td>'+w(T.parts)+'</td><td>'+w(T.labor)+'</td></tr><tr><td>공급가액</td><td colspan="2">'+w(T.supply)+'</td></tr><tr><td>부가세 ('+Math.round(s9PriceNum(d.vat==null?0.1:d.vat)*100)+'%)</td><td colspan="2">'+w(T.vat)+'</td></tr><tr class="s9-est-tot"><td>합계</td><td colspan="2">'+w(T.total)+'원</td></tr></tfoot></table>'
        +'<div class="s9-est-foot"><span class="s9-est-tag">'+esc(d.basis||'광명점 견적 기준')+'</span><span>'+esc(d.date||'')+'</span>'+(d.time?'<span>· 표준 작업시간 '+esc(d.time)+'h</span>':'')+'</div></div>'; }

    let state = {gen:null, vk:null, tab:'spec', fuel:'all', view:'browse'};  // gen은 데이터 로드 후 설정
    let index = null;

    const genOf = k => DATA.generations.find(g=>g.generation_key===k) || DATA.generations[0];
    const variantsOf = k => Object.values(DATA.variants).filter(v=>v.generation_key===k)
        .sort((a,b)=>(a.fuel||'').localeCompare(b.fuel||'') || (a.model_type||'').localeCompare(b.model_type||''));
    const heroImgFor = k => GEN_IMG[k] || GEN_IMG['bmw_i3_i01'] || '';

    function renderGens(){
      $('s9GenList').innerHTML = DATA.generations.map(g=>{
        const yr = (g.title.match(/\((.*)\)/)||[])[1] ? g.year_label : g.year_label;
        return `<button class="s9-gen-btn ${g.generation_key===state.gen?'active':''}" data-g="${g.generation_key}">
          <span class="s9-gen-code">${esc(g.codes)}</span>
          <span class="s9-gen-name">${esc(s9GenLabel(g))} <span class="yr">(${esc(g.year_label)})</span></span>
          <span class="s9-gen-body">${esc(g.body_type)}</span>
        </button>`;}).join('');
      $('s9GenList').querySelectorAll('.s9-gen-btn').forEach(b=>b.onclick=()=>{
        state.gen=b.dataset.g; state.vk=null; state.view='browse';
        $('s9Keyword').value=''; render();
      });
    }

    function renderHero(){
      const g = genOf(state.gen);
      let imgGen = state.gen;
      if(state.view==='detail' && state.vk){ imgGen = DATA.variants[state.vk].generation_key; }
      var heroEl=$('s9HeroImage'), heroSrc=heroImgFor(imgGen); heroEl.src=heroSrc||''; heroEl.style.display=heroSrc?'':'none';
      const codeEl=$('s9CarCode'); if(codeEl) codeEl.textContent = (genOf(imgGen).codes.split(' / ')[0]||'');
      $('s9Title').classList.toggle('s9-long', state.view==='detail' && !!state.vk && ('BMW '+s9Model(DATA.variants[state.vk].model_type||'')).length>18);   // 긴 모델명은 제목 축소 (벤츠 페이지 1109판)
      if(state.view==='detail' && state.vk){
        const v = DATA.variants[state.vk];
        $('s9Eyebrow').textContent = `BMW · ${esc(s9GenLabel(g))} ${esc(g.codes)} · KR`;
        $('s9Title').textContent = `BMW ${s9Model(v.model_type)}`;
        $('s9Year').textContent = [esc(v.engine_code), (esc(v.model_year)||g.year_label)].filter(Boolean).join(' · ');
        $('s9Actions').innerHTML = '<button type="button" class="s9-action-btn s9-back" id="s9BackBtn">← 목록으로</button>' + ' <a class="s9-action-btn" href="' + esc(S9_VEHICLE_SELECT_URL) + '">BMW 차종 선택</a>';
        $('s9BackBtn').onclick=()=>{state.view='browse';state.vk=null;render();};
      } else {
        $('s9Eyebrow').textContent = 'BMW · i3 · KR';
        $('s9Title').textContent = state.view==='search' ? ('BMW '+S9_LABEL+' 통합검색') : s9GenTitle(g);
        $('s9Year').textContent = state.view==='search' ? '' : `${esc(g.year_label)}`;
        $('s9Actions').innerHTML = '<a class="s9-action-btn" href="' + esc(S9_VEHICLE_SELECT_URL) + '">BMW 차종 선택</a>';
      }
    }
    function summaryItem(label,val){return `<div class="s9-summary-item"><span class="s9-summary-label">${label}</span><span class="s9-summary-value">${esc(val)||'-'}</span></div>`;}
    function renderSummary(){
      const g = genOf(state.gen);
      let html;
      if(state.view==='detail' && state.vk){
        const v=DATA.variants[state.vk];
        html = summaryItem('엔진코드',v.engine_code)+summaryItem('연료',FUELKR[v.fuel]||v.fuel)
             + summaryItem('배기량',v.capacity_cc?Number(v.capacity_cc).toLocaleString()+' cc':'');
      } else {
        html = summaryItem('시리즈','i3')+summaryItem('세대',g.codes)+summaryItem('바디',g.body_type);
      }
      $('s9Summary').innerHTML = html;
    }

    function filteredVariants(){
      let rows = variantsOf(state.gen);
      if(state.fuel!=='all'){
        rows = rows.filter(v=> state.fuel==='Hybrid' ? (v.fuel==='Hybrid'||v.fuel==='PHEV') : (v.fuel||'')===state.fuel);
      }
      return rows;
    }
    function dataPills(v){
      const p=(label,n)=>`<span class="s9-pill ${n?'has':'no'}">${label} ${n||0}</span>`;
      return '<span class="s9-pills">'+p('소모품',v.consumables.length)+p('오일',v.fluids.length)+p('작업',v.labor.length)+p('클리닝',v.cleaning.length)+'</span>';
    }
    function renderBrowse(){
      const rows = filteredVariants();
      s9RenderIssueStrip();
      $('s9Bar').innerHTML = `<b>${genOf(state.gen).codes}</b> · ${rows.length}개 모델 — 행을 누르면 상세 정보가 열립니다`;
      const tb=$('s9TableBody');
      if(!rows.length){tb.innerHTML=`<tr class="s9-empty-row"><td colspan="6">해당 조건의 모델이 없습니다.</td></tr>`;return;}
      tb.innerHTML = rows.map(v=>`
        <tr class="s9-clickable" data-v="${v.variant_key}">
          <td><span class="s9-mname">${esc(v.model_type)}</span>${dataPills(v)}</td><td>${esc(v.engine_code)}</td>
          <td>${v.capacity_cc?Number(v.capacity_cc).toLocaleString():'-'}</td>
          <td>${esc(v.power)||'-'}</td><td>${esc(v.model_year)||'-'}</td>
          <td><span class="s9-fuel-tag s9-fuel-${esc(v.fuel)}">${FUELKR[v.fuel]||esc(v.fuel)||'-'}</span></td>
        </tr>`).join('');
      tb.querySelectorAll('tr.s9-clickable').forEach(tr=>tr.onclick=()=>{
        state.vk=tr.dataset.v; state.tab='spec'; state.view='detail'; render();
        root.scrollIntoView({behavior:'smooth',block:'start'});
      });
    }

    function pn(no){return no?`<span class="s9-pn" data-pn="${esc(no)}">${esc(no)}</span>`:'<span class="s9-muted">-</span>';}
    function buyBtn(c){
      if(c.buy_url) return `<a class="s9-buy" href="${esc(c.buy_url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">구매하기</a>`;
      return `<span class="s9-soon" title="구매 링크 준비중" onclick="event.stopPropagation()">준비중</span>`;
    }
    function methodLink(term,url){
      const href = url || (term ? METHOD_URL+encodeURIComponent(term) : '');
      if(!href) return '<span class="s9-muted">-</span>';
      return `<a class="s9-method" href="${esc(href)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">작업방법 ▸</a>`;
    }
    var S9_LB={major:'somo',q:'',open:{},rq:'',remote:[],loading:false,rerr:'',timer:null,seq:0};
    function laborSubOf(l){var c=(l.job_category||'');if(/^\s*\d/.test(c))return null;
      if(c.indexOf('엔진오일')>=0||c.indexOf('오일필터')>=0||c.indexOf('에어크리너')>=0||c.indexOf('에어필터')>=0)return '엔진오일';
      if(c.indexOf('에어컨')>=0||c.indexOf('히터')>=0)return '에어컨필터';
      if(c.indexOf('연료')>=0)return '연료필터';
      if(c.indexOf('브레이크')>=0)return '브레이크';
      if(c.indexOf('변속기')>=0||c.indexOf('디퍼런')>=0||c.indexOf('디퍼렌')>=0||c.indexOf('트랜스퍼')>=0||c.indexOf('기어')>=0)return '기어오일';
      return '기타';}
    function laborMajorOf(l){return laborSubOf(l)?'somo':'gojang';}
    var SOMO_ORDER=['엔진오일','에어컨필터','연료필터','브레이크','기어오일','기타'];
    function laborCounts(v){var s=0,g=0;(v.labor||[]).forEach(function(l){if(laborMajorOf(l)==='somo')s++;else g++;});return {somo:s,gojang:g};}
    function methodSoon(url){return url?('<a class="s9-method" href="'+esc(url)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">작업방법 ▸</a>'):'<span class="s9-buy-soon">준비중</span>';}
    function s9FixTemplate(v,f){
      var gen=(v&&v.generation_key)?String(v.generation_key).replace(/^bmw_[a-z0-9]+_/,'').toUpperCase():'';
      var car='BMW '+s9Model((v&&v.model_type)||'')+(gen?(' '+gen):'')+' '+((v&&v.engine_code)||'');
      var L='\n', BAR='────────────────────';
      var subject='[수정요청] '+car+' - '+(f.system||'');
      var body=''
        +'■ 차량 정보 (자동입력 · 수정하지 마세요)'+L
        +'· 바디: '+(gen||'-')+L
        +'· 모델: '+((v&&v.model_type)||'-')+L
        +'· 엔진: '+((v&&v.engine_code)||'-')+L
        +'· 차량코드: '+((v&&v.variant_key)||'-')+L+L
        +'■ 수정 대상 항목: '+(f.system||'-')+L
        +'■ 현재 등록된 값'+L
        +'· 유종: '+(f.fluid_name||'-')+L
        +'· 스펙·점도: '+([f.spec,f.viscosity].filter(Boolean).join(' ')||'-')+L
        +'· 용량: '+((f.capacity!=null)?(f.capacity+' '+(f.unit||'')):'-')+L
        +'· 비고: '+(f.service_note||'-')+L+L
        +BAR+L
        +'■ 수정 요청 내용 (아래에 작성해 주세요)'+L
        +'· 수정할 항목 (유종 / 스펙·점도 / 용량 / 비고 / 부품번호 중 택): '+L
        +'· 변경할 값: '+L
        +'· 추가 설명: '+L+L
        +'■ 요청자 (선택)'+L
        +'· 이름/연락처: '+L
        +BAR;
      return {subject:subject, body:body, car:car};
    }
    function fixReqBtn(v,f,fi){
      return '<button class="s9-fix" data-fxvk="'+esc((v&&v.variant_key)||'')+'" data-fxfi="'+fi+'" title="수정요청" aria-label="수정요청"></button>';
    }
    function s9won(n){return (n==null||isNaN(n))?'-':Number(n).toLocaleString('ko-KR')+'원';}
    function s9PriceMatch(v,f){
      var sys=(f.system||'');
      if(/엔진오일/.test(sys)){ var cap=parseFloat(f.capacity); if(!cap) return null;
        return {type:'engine', cap:cap, liter:Math.max(3,Math.min(12,Math.ceil(cap)))}; }
      if(/냉각수/.test(sys)) return {type:'coolant'};
      if(/자동변속기/.test(sys)){ var s=(f.spec||'')+' '+(f.fluid_name||''); var key=null; var isM=s9IsM(v);
        if(/GS7D36|M-?DCT|DKG/i.test(s) || (/DCT/i.test(s) && isM)) key='M-DCT';
        else if(/DCT|듀얼\s?클러치|듀얼클러치/i.test(s)) key=null;              // 일반 7단 DCT(횡치) — 가격표 미등록 → 준비중
        else if(/AISIN|아이신|GA8G|GA8F|GA6F|AW-?1/i.test(s)) key=(/6단|6-?speed|GA6F|F21/i.test(s)?null:'Aisin8');   // GA8 판정보다 먼저 / Aisin 6단(i8)은 준비중
        else if(/6\s?HP|6\s?ZF|GA6/i.test(s)) key='ZF6HP';
        else if(/8\s?HP|8\s?ZF|GA8/i.test(s)) key=(isM?'M-ZF8HP':'ZF8HP');
        if(!key) return null; var dg=s9DsgFor(key, s); if(dg) return {type:'dsg', code:dg.code, item:dg.item, fam:key};   // 관리자 페이지 등록 코드(견적 라인) 우선
        var it=null;
        for(var i=0;i<S9_PRICE.trans.length;i++){ if(S9_PRICE.trans[i].key===key){it=S9_PRICE.trans[i];break;} }
        return it?{type:'trans', item:it}:null; }
      if(/트랜스퍼/.test(sys)){ if(!f.fluid_name||f.fluid_name==='-'||f.fluid_name==='해당없음'||/미적용|미확보|해당없음|없음/.test(f.service_note||'')||parseFloat(f.capacity)===0) return null; return {type:'transfer'}; }
      if(/디퍼런셜/.test(sys)){ var m=((f.fluid_name||'')+' '+(f.spec||'')).match(/OSP|G\s?([1-5])/i); if(!m) return null;
        var gk=/OSP/i.test(m[0])?'OSP':('G'+m[1]); return {type:'diff', grade:gk, rear:/뒤|리어/.test(sys)}; }
      if(/에어컨|냉매/.test(sys)){ var gas=/134a/i.test(f.fluid_name||'')?'R134a':'1234yf'; return {type:'ac', gas:gas, cap:parseFloat(f.capacity)||0}; }
      if(/배터리/.test(sys)){ if(/고전압|HV|고압/i.test(sys)) return null; return {type:'battery', cap:parseFloat(f.capacity)||0}; }
      return null;
    }
    function s9AgmFor(cap){ if(!cap) return null; var ge=null,geN=1e9,mx=null,mxN=-1;
      S9_PRICE.battery.all.forEach(function(r){ var mm=/^AGM(\d+)/i.exec(r[0]); if(!mm) return; var n=+mm[1];
        if(n>=cap && n<geN){geN=n;ge=r[0];} if(n>mxN){mxN=n;mx=r[0];} });
      return ge||mx; }
    function priceCellFluid(v,f,fi){
      if(!s9PriceMatch(v,f)) return '<span class="s9-buy-soon">준비중</span>';
      return '<button class="s9-price" data-vk="'+esc(v.variant_key)+'" data-fi="'+fi+'">가격표 ▸</button>';
    }
    function s9DocEmbed(url){ if(!url) return '';
      var m=url.match(/drive\.google\.com\/file\/d\/([^\/?#]+)/); if(m) return 'https://drive.google.com/file/d/'+m[1]+'/preview';
      m=url.match(/docs\.google\.com\/(presentation|document|spreadsheets)\/d\/([^\/?#]+)/); if(m) return 'https://docs.google.com/'+m[1]+'/d/'+m[2]+'/preview';
      m=url.match(/[?&]id=([^&]+)/); if(m) return 'https://drive.google.com/file/d/'+m[1]+'/preview';
      return url; }
    function s9MethodRow(url){
      if(url && /^https?:/i.test(url)) return '<a class="s9-pm-mlink" href="#" data-doc="'+esc(s9DocEmbed(url))+'">작업방법 보기 \u25b8</a>';
      return '<span class="s9-pm-soon">준비중</span>';
    }
    function s9PriceCard(v,f){
      var mt=s9PriceMatch(v,f); if(!mt) return ''; var P=S9_PRICE, head='', sub='', method=s9MethodRow(''), dual=false, pane;
      function tbl(rows,tot){ return '<table class="s9-ptbl"><tbody>'+rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td'+(r[2]?' class="s9-pl"':'')+'>'+(typeof r[1]==='number'?s9won(r[1]):r[1])+'</td></tr>';}).join('')+(tot?('<tr class="s9-ptot"><td>'+esc(tot[0])+'</td><td>'+s9won(tot[1])+'</td></tr>'):'')+'</tbody></table>'; }
      function brNote(br){ return br==='gm' ? '<div class="s9-pm-brnote sep">작업비 · VAT 별도 (제품가 기준)</div>' : '<div class="s9-pm-brnote inc">작업비 포함</div>'; }
      if(mt.type==='engine'){ dual=true; var L=mt.liter; head='엔진오일'; sub='필요 용량 '+mt.cap+'L · '+L+'L 기준가';
        pane=function(br){ var arr=P.engine[br]; return '<table class="s9-ptbl"><thead><tr><th>등급</th><th>가격</th></tr></thead><tbody>'+
          P.engine.grades.map(function(g,i){return '<tr><td>'+esc(g)+'</td><td>'+s9won(arr[L][i])+'</td></tr>';}).join('')+'</tbody></table>'+brNote(br); };
      } else if(mt.type==='coolant'){ head='냉각수'; sub='VAT 포함';
        pane=function(){ return tbl(P.coolant.items.map(function(it){return [it[0],it[1]];}), ['합계',P.coolant.total]); };
      } else if(mt.type==='trans'){ var t=mt.item; head='자동변속기 오일'; sub=t.label+(t.time?(' · '+t.time+'h'):'')+' · 공임 포함'; method=s9MethodRow(t.method);
        pane=function(){ var rows=[['공임 포함 가격',t.price]]; if(t.note) rows.push(['구성',esc(t.note),true]); return tbl(rows,null); };
      } else if(mt.type==='dsg'){ var dd=mt.item, T0=s9EstTotals(dd); dual=true; head='자동변속기 오일'; sub=esc(dd.label||mt.code)+' · 필터·레벨링 포함'+(dd.time?(' · '+esc(dd.time)+'h'):'')+' · VAT 포함';
        pane=function(br){ if(br==='gj'){ if(dd.branch&&dd.branch.gj===false) return '<div class="s9-est-soon">광주점 가격은 준비 중입니다.<br>광명점 견적 기준 <b>'+s9won(T0.total)+'</b> 을 참고해 주세요.</div>'; if(dd.lines_gj&&dd.lines_gj.length) return s9EstHTML(Object.assign({},dd,{lines:dd.lines_gj,basis:(dd.basis_gj||'광주점 견적 기준')})); } return s9EstHTML(dd); };
      } else if(mt.type==='diff'){ var oil=P.diff.oils[mt.grade]||0, lab=mt.rear?P.diff.rear:P.diff.front, tot=Math.round((oil+lab)*P.diff.vat);
        head=(mt.rear?'리어':'프론트')+' 디퍼런셜 오일'; sub='규격 '+mt.grade+' · VAT 포함';
        pane=function(){ return tbl([['오일 ('+mt.grade+')',oil],['작업비용',lab]], ['합계',tot]); };
      } else if(mt.type==='transfer'){ head='트랜스퍼 케이스 오일'; sub='라베놀 DTF-1 · VAT 포함';
        pane=function(){ return tbl([['오일',P.transfer.oil],['작업비용',P.transfer.labor]], ['합계',P.transfer.total]); };
      } else if(mt.type==='ac'){ var rate=P.ac[mt.gas], est=mt.cap?Math.round(rate*mt.cap/100):null; head='에어컨 냉매'; sub=mt.gas+' · '+s9won(rate)+'/100g';
        pane=function(){ var rows=[]; if(mt.cap) rows.push(['충전량 '+mt.cap+'g 기준',est]); rows.push(['장비 사용',P.ac.equip]); return tbl(rows,null); };
      } else if(mt.type==='battery'){ dual=true; head='배터리'; var mName=s9AgmFor(mt.cap);
        sub = mName ? ('차량 사양 '+mt.cap+'Ah → '+mName+' 적용') : '전체 가격 (광명점/광주점)';
        pane=function(br){ var bi=(br==='gm')?1:2; var all=P.battery.all;
          function tb(rows){ return '<table class="s9-ptbl"><thead><tr><th>품명</th><th>가격</th></tr></thead><tbody>'+
            rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+s9won(r[bi])+'</td></tr>';}).join('')+'</tbody></table>'; }
          var matched = mName ? all.filter(function(r){return r[0]===mName;}) : [];
          var full = tb(all);
          if(matched.length){ return tb(matched)+
            '<button class="s9-pm-more" data-pmexpand="1"><span class="s9-mc">전체 가격 보기 \u25be</span><span class="s9-me">접기 \u25b4</span></button>'+
            '<div class="s9-pm-full">'+full+'</div>'+brNote(br); }
          return full+brNote(br); };
      }
      var gmPane=pane('gm'), gjPane=(dual?pane('gj'):gmPane);
      var seg='<div class="s9-seg-wrap"><button class="s9-seg on" data-pmtab="gm">광명점</button><button class="s9-seg" data-pmtab="gj">광주점</button></div>';
      var flag=dual?'':'<div class="s9-pm-flag">광명점·광주점 공통 가격입니다.</div>';
      return '<div class="s9-pm-hd"><div class="s9-pm-eyebrow">가격 안내</div><div class="s9-pm-ttl">'+esc(head)+'</div><div class="s9-pm-sub">'+sub+'</div><button class="s9-pm-x" data-pmx="1">\u00d7</button></div>'+
        seg+'<div class="s9-pm-bd">'+flag+
        '<div class="s9-pm-pane on" data-pane="gm">'+gmPane+'</div>'+
        '<div class="s9-pm-pane" data-pane="gj">'+gjPane+'</div>'+
        ''+
        '<div class="s9-pm-note">※ 차량 상태·옵션에 따라 실제 금액은 달라질 수 있습니다. 정확한 견적은 매장에 문의해 주세요.'+(S9_PRICE_META.updated_at?('<br>가격표 기준 '+esc(String(S9_PRICE_META.updated_at).slice(0,10))+(S9_PRICE_META.note?(' · '+esc(S9_PRICE_META.note)):'')):'')+'</div></div>';
    }
    var s9pmEl=null;
    function s9EnsurePModal(){ if(s9pmEl) return s9pmEl;
      s9pmEl=document.createElement('div'); s9pmEl.className='s9-pm-ov'; s9pmEl.innerHTML='<div class="s9-pm-card"></div>';
      s9pmEl.addEventListener('click',function(e){ var t=e.target;
        if(t===s9pmEl||(t.getAttribute&&t.getAttribute('data-pmx'))){ s9pmEl.classList.remove('on'); document.body.classList.remove('s9-pm-open'); return; }
        var dl=t.closest&&t.closest('[data-doc]');
        if(dl){ if(e.preventDefault) e.preventDefault(); s9OpenDoc(dl.getAttribute('data-doc')); return; }
        var expBtn=t.closest&&t.closest('[data-pmexpand]');
        if(expBtn){ var ec=s9pmEl.querySelector('.s9-pm-card'); if(ec) ec.classList.toggle('s9-exp'); return; }
        var tab=t.getAttribute&&t.getAttribute('data-pmtab');
        if(tab){ var card=s9pmEl.querySelector('.s9-pm-card');
          card.querySelectorAll('[data-pmtab]').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-pmtab')===tab); });
          card.querySelectorAll('[data-pane]').forEach(function(p){ p.classList.toggle('on', p.getAttribute('data-pane')===tab); }); }
      });
      document.body.appendChild(s9pmEl); return s9pmEl; }
    function s9ShowPrice(vk,fi){ var v=DATA.variants[vk]; if(!v) return; var f=v.fluids[fi]; if(!f) return;
      var card=s9PriceCard(v,f); if(!card) return; var el=s9EnsurePModal(); var pc=el.querySelector('.s9-pm-card'); pc.innerHTML=card; pc.classList.remove('s9-exp'); pc.classList.toggle('s9-est-card', card.indexOf('s9-est-tbl')>=0); el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    var s9dvEl=null;
    var S9_PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', S9_PDFJS_WORKER='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    function s9PdfLib(){ if(window.pdfjsLib) return Promise.resolve(window.pdfjsLib); if(window.__s9PdfP) return window.__s9PdfP;
      window.__s9PdfP=new Promise(function(res,rej){ var s=document.createElement('script'); s.src=S9_PDFJS;
        s.onload=function(){ if(window.pdfjsLib){ window.pdfjsLib.GlobalWorkerOptions.workerSrc=S9_PDFJS_WORKER; res(window.pdfjsLib); } else rej(new Error('pdfjs')); };
        s.onerror=function(){ window.__s9PdfP=null; rej(new Error('pdfjs load')); }; document.head.appendChild(s); });
      return window.__s9PdfP; }
    function s9IsPdf(url){ return /\.pdf(\?|#|$)/i.test(url) || /\/storage\/v1\/object\/(sign|public)\//.test(url); }
    function s9EnsureDocViewer(){ if(s9dvEl) return s9dvEl;
      s9dvEl=document.createElement('div'); s9dvEl.className='s9-dv-ov';
      s9dvEl.innerHTML='<div class="s9-dv-box"><div class="s9-dv-bar"><span class="s9-dv-ttl">작업방법</span><span class="s9-dv-r"><a class="s9-dv-open" href="#" target="_blank" rel="noopener">새 창</a><button class="s9-dv-x" data-dvx="1">\u00d7</button></span></div><iframe class="s9-dv-frame" referrerpolicy="no-referrer" allowfullscreen></iframe><div class="s9-dv-pdf" style="display:none"></div></div>';
      s9dvEl.addEventListener('click',function(e){ var t=e.target; if(t.tagName==='IMG'&&t.closest('.s9-dv-step, .s9-dv-srcs')){ e.preventDefault(); e.stopPropagation(); s9OpenLightbox(t.getAttribute('src')); return; } if(t===s9dvEl||(t.getAttribute&&t.getAttribute('data-dvx'))){ s9dvEl.classList.remove('on'); s9dvEl._seq=(s9dvEl._seq||0)+1; var fr=s9dvEl.querySelector('iframe'); if(fr) fr.src='about:blank'; var pv=s9dvEl.querySelector('.s9-dv-pdf'); if(pv) pv.innerHTML=''; } });
      document.body.appendChild(s9dvEl); return s9dvEl; }
    // 문서 뷰어: 구글 문서·일반 주소는 iframe, PDF(Storage 매뉴얼)는 pdf.js 로 페이지 안에 그림 (휴대폰 iframe PDF 문제 회피)
    function s9OpenDoc(url,title){ if(!url) return; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=title||'작업방법'; op.href=url; op.style.display=''; el.classList.add('on'); var seq=(el._seq=(el._seq||0)+1);
      if(/^structured:/.test(url)){ var it=s9MethodByRef(url); op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML=it?s9DocHTML(it):'<div class="s9-dv-msg">내용을 찾지 못했습니다.</div>'; pv.scrollTop=0; return; }
      if(!s9IsPdf(url)){ pv.style.display='none'; pv.innerHTML=''; fr.style.display=''; fr.src=url; return; }
      fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML='<div class="s9-dv-msg">매뉴얼을 불러오는 중…</div>';
      s9PdfLib().then(function(lib){ return lib.getDocument({url:url}).promise; }).then(function(pdf){ if(seq!==el._seq) return; pv.innerHTML='';
        var w=Math.max(300, pv.clientWidth-12), dpr=Math.min(window.devicePixelRatio||1, 2), chain=Promise.resolve();
        for(var i=1;i<=pdf.numPages;i++){ (function(n){ chain=chain.then(function(){ if(seq!==el._seq) return; return pdf.getPage(n).then(function(page){ if(seq!==el._seq) return;
          var vp0=page.getViewport({scale:1}), sc=w/vp0.width, vp=page.getViewport({scale:sc*dpr}); var c=document.createElement('canvas'); c.className='s9-dv-page'; c.setAttribute('data-page',n);
          c.width=Math.floor(vp.width); c.height=Math.floor(vp.height); c.style.width=Math.floor(w)+'px'; pv.appendChild(c);
          return page.render({canvasContext:c.getContext('2d'), viewport:vp}).promise; }); }); })(i); }
        return chain; })
      .catch(function(){ if(seq!==el._seq) return; pv.innerHTML='<div class="s9-dv-msg">페이지 안에서 표시할 수 없습니다.<br>오른쪽 위 <b>새 창</b> 버튼으로 열어 주세요.</div>'; });
    }
    var s9fxEl=null;
    function s9EnsureFixModal(){ if(s9fxEl) return s9fxEl;
      s9fxEl=document.createElement('div'); s9fxEl.className='s9-pm-ov s9-fx-ov';
      s9fxEl.innerHTML='<div class="s9-pm-card s9-fx-card"></div>';
      s9fxEl.addEventListener('click',function(e){ var t=e.target;
        if(t===s9fxEl||(t.getAttribute&&t.getAttribute('data-pmx'))){ s9fxEl.classList.remove('on'); document.body.classList.remove('s9-pm-open'); return; }
        if(t.closest&&t.closest('[data-fxcopy]')){ s9FixCopy(); return; }
        if(t.closest&&t.closest('[data-fxsend]')){ s9FixSend(); return; } });
      document.body.appendChild(s9fxEl); return s9fxEl; }
    function s9FixCopyFallback(txt,done){ try{ var t=document.createElement('textarea'); t.value=txt; t.style.position='fixed'; t.style.opacity='0'; document.body.appendChild(t); t.focus(); t.select(); document.execCommand('copy'); document.body.removeChild(t); done&&done(); }catch(e){} }
    function s9FixCopy(){ var ta=s9fxEl&&s9fxEl.querySelector('.s9-fx-ta'); if(!ta) return; var txt='받는사람: '+S9_FIX_EMAIL+'\n\n'+ta.value;
      var done=function(){ var b=s9fxEl.querySelector('[data-fxcopy]'); if(b){ var o=b.textContent; b.textContent='복사됨 ✓'; setTimeout(function(){b.textContent=o;},1500); } };
      try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done,function(){s9FixCopyFallback(txt,done);}); } else s9FixCopyFallback(txt,done); }catch(e){ s9FixCopyFallback(txt,done); } }
    function s9FixSend(){ var ta=s9fxEl&&s9fxEl.querySelector('.s9-fx-ta'); var sub=(s9fxEl&&s9fxEl.getAttribute('data-subject'))||'[수정요청]'; if(!ta) return;
      var href='mailto:'+S9_FIX_EMAIL+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(ta.value);
      try{ window.location.href=href; }catch(e){ try{ window.open(href,'_blank'); }catch(_){} } }
    function s9OpenFix(vk,fi){ var v=DATA.variants[vk]; if(!v) return; var f=v.fluids[fi]; if(!f) return; var tp=s9FixTemplate(v,f);
      var el=s9EnsureFixModal(); el.setAttribute('data-subject', tp.subject);
      var html='<div class="s9-pm-hd"><div class="s9-pm-eyebrow">수정 요청 · 이메일</div><div class="s9-pm-ttl">'+esc(f.system||'')+'</div><div class="s9-pm-sub">'+esc(tp.car)+'</div><button class="s9-pm-x" data-pmx="1">\u00d7</button></div>'
        +'<div class="s9-pm-bd">'
        +'<div class="s9-fx-to">받는사람 · <b>'+esc(S9_FIX_EMAIL)+'</b></div>'
        +'<textarea class="s9-fx-ta" spellcheck="false">'+esc(tp.body)+'</textarea>'
        +'<div class="s9-fx-btns"><button class="s9-fx-b2" data-fxcopy="1">내용 복사</button><button class="s9-fx-b1" data-fxsend="1">메일 앱 열기</button></div>'
        +'<div class="s9-pm-note">메일 앱이 안 열리면 [내용 복사] 후 네이버 메일에 붙여넣어 '+esc(S9_FIX_EMAIL)+' 으로 보내주세요.</div>'
        +'</div>';
      el.querySelector('.s9-fx-card').innerHTML=html; el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    function bindPrice(){ root.querySelectorAll('.s9-price[data-vk]').forEach(function(b){ if(b.dataset.bound) return; b.dataset.bound='1';
      b.onclick=function(e){ e.stopPropagation(); s9ShowPrice(b.dataset.vk, +b.dataset.fi); }; }); }
    function bindFix(){ root.querySelectorAll('button.s9-fix').forEach(function(b){ if(b.dataset.fbound) return; b.dataset.fbound='1';
      b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); s9OpenFix(b.getAttribute('data-fxvk'), +b.getAttribute('data-fxfi')); }); }); }
    function laborGroupOrder(v,major){var seen={},list=[];
      (v.labor||[]).forEach(function(l){if(laborMajorOf(l)!==major)return;var g=l.job_category||'기타';if(!seen[g]){seen[g]=1;list.push(g);}});
      if(major==='somo'){list.sort(function(a,b){var la=SOMO_ORDER.indexOf(laborSubOf({job_category:a})||'기타'),lb=SOMO_ORDER.indexOf(laborSubOf({job_category:b})||'기타');if(la!==lb)return la-lb;return a.localeCompare(b,'ko');});}
      else{list.sort(function(a,b){var na=parseInt((a.match(/\d+/)||[999])[0],10),nb=parseInt((b.match(/\d+/)||[999])[0],10);if(na!==nb)return na-nb;return a.localeCompare(b,'ko');});}
      return list;}
    function s9GojangSearch(v,q){
      var my=++S9_LB.seq;
      fetch(S9_LABOR_SEARCH_URL,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({token:S9_CATALOG.token,series:S9_CATALOG.series,generation_key:v.generation_key,engine_code:v.engine_code,q:q})})
      .then(function(r){return r.json().then(function(d){return {ok:r.ok,st:r.status,d:d};});})
      .then(function(x){ if(my!==S9_LB.seq) return;
        S9_LB.loading=false;
        if(!x.ok||!x.d||x.d.error){ S9_LB.remote=[]; S9_LB.rerr=(x.st===429?'요청이 너무 많습니다. 잠시 후 다시 시도해주세요.':(x.d&&x.d.error)||('오류 '+x.st)); }
        else { S9_LB.remote=x.d.items||[]; S9_LB.rq=q; S9_LB.rerr=''; S9_LB.rcount=x.d.count||S9_LB.remote.length; S9_LB.rtrunc=!!x.d.truncated; }
        laborRefresh(v); })
      .catch(function(e){ if(my!==S9_LB.seq) return; S9_LB.loading=false; S9_LB.remote=[]; S9_LB.rerr='검색 실패: '+(e&&e.message?e.message:e); laborRefresh(v); });
    }
    function gojangAiRow(){
      return '<tr><td colspan="5" style="padding:13px 18px;background:#fafcfb"><button type="button" id="s9LaborAiBtn" class="s9-mini-btn">\uD83E\uDD16 AI 어시스턴트에게 물어보기</button><span class="s9-muted" style="font-size:12px;margin-left:10px">원하는 작업이 안 보이면 AI에게 질문해 보세요</span></td></tr>';
    }
    function gojangTbody(v){
      var q=(S9_LB.q||'').trim();
      if(q.length<2) return '<tr class="s9-empty-row"><td colspan="5">작업명을 2자 이상 입력하면 해당 작업의 표준시간과 매뉴얼이 표시됩니다.<br><span class="s9-muted" style="font-size:12.5px">예: 마운트, 미미, 출력축, 워터펌프, 인젝터</span></td></tr>'+gojangAiRow();
      var MR=s9ManualRows(v,q);
      if(S9_LB.loading) return MR+'<tr class="s9-empty-row"><td colspan="5">검색 중...</td></tr>';
      if(S9_LB.rerr) return '<tr class="s9-empty-row"><td colspan="5">'+esc(S9_LB.rerr)+'</td></tr>'+gojangAiRow();
      var R=S9_LB.remote||[];
      if(!R.length) return MR+(MR?'':'<tr class="s9-empty-row"><td colspan="5">"'+esc(q)+'" 검색 결과가 없습니다.</td></tr>')+gojangAiRow();
      var h=MR,byc={},order=[];
      R.forEach(function(it){var c=it.category||'기타';if(!byc[c]){byc[c]=[];order.push(c);}byc[c].push(it);});
      order.forEach(function(c){
        h+='<tr class="s9-cgrp"><td colspan="5">'+esc(c)+'<span class="s9-grp-cnt">'+byc[c].length+'건</span></td></tr>';
        byc[c].forEach(function(it){
          h+='<tr class="s9-lrow"><td>'+esc(it.name)+'</td>'
            +'<td class="s9-time">'+(it.hours!=null?esc(it.hours)+'h':'-')+'</td>'
            +'<td>'+s9GojangMethodCell(v,it)+'</td><td>'+s9GojangExtrasCell(v,it)+'</td>'
            +'<td class="s9-fixcell">'+window.s9TimeBtn('BMW '+s9Model((v&&v.model_type)||''),((v&&v.engine_code)||''),((v&&v.generation_key)||''),(it.category||''),(it.name||''),(it.hours!=null?it.hours:''))+'</td></tr>';
        });
      });
      if(S9_LB.rtrunc) h+='<tr><td colspan="5" class="s9-muted" style="padding:8px 18px;font-size:12px">총 '+(S9_LB.rcount||R.length)+'건 중 상위 '+R.length+'건 표시 — 검색어를 더 구체적으로 입력하세요</td></tr>';
      return h+gojangAiRow();
    }
    function bindLaborAi(){var ab=$('s9LaborAiBtn');if(ab)ab.onclick=function(){
      window.S9_AI_EXTRA_LABOR=(S9_LB.remote||[]).slice(0,12);
      var q=(S9_LB.q||'').trim();
      window.S9_AI_ASK&&window.S9_AI_ASK(q?('"'+q+'" 작업의 표준 작업시간 알려줘'):'');
    };}
    // ── [작업 매뉴얼] Storage PDF 목록 (Edge Function method-docs · 엔진코드+차대로 자동 매칭) ──
    function s9MethodItems(v){ var m=v&&S9_MD[v.variant_key]; return (m&&m.items)||[]; }
    function s9MethodOk(x){ return !!(x&&(x.url||x.doc)); }
    function s9MethodFor(v,jobKey){ var it=s9MethodItems(v).filter(function(x){ return (!jobKey||x.job_key===jobKey) && s9MethodOk(x); }); return it[0]||null; }
    function s9MethodBtn(it){ if(!s9MethodOk(it)) return ''; return '<a class="s9-method" href="#" data-doc="'+esc(it.url||('structured:'+it.id))+'" data-doc-ttl="'+esc(it.title||'작업방법')+'">작업방법 \u25b8</a>'; }
    // ── [작업영상] method-docs v9 의 video 항목(Vimeo/YouTube) — 행 버튼 '작업영상 ▸' · 탭 상단 카드 목록 · 플레이어 모달 ──
    function s9VideoOk(x){ return !!(x&&x.video&&x.video.embed); }
    function s9VideoItems(v){ return s9MethodItems(v).filter(s9VideoOk); }
    function s9VideosByJob(v,jobKey,text){ text=String(text||''); return s9VideoItems(v).filter(function(x){ if(jobKey&&x.job_key===jobKey) return true; if(!x.job_match||!text) return false; try{ return new RegExp(x.job_match,'i').test(text); }catch(e){ return false; } }); }
    function s9VideoBtn(it,lab){ if(!s9VideoOk(it)) return ''; return '<a class="s9-method s9-vbtn" href="#" data-video="'+esc(String(it.id))+'" title="'+esc(it.title||'작업영상')+'">'+esc(lab||'작업방법')+'</a>'; }
    // 영상 버튼 묶음: 문서(작업방법)가 있으면 '영상', 없으면 첫 영상이 곧 '작업방법' (두 번째부터 '영상 2'…)
    function s9VideoCellBtns(vids,hasDoc){ return vids.map(function(x,i){ return s9VideoBtn(x, hasDoc?('영상'+(vids.length>1?' '+(i+1):'')):(i===0?'작업방법':('영상 '+(i+1)))); }).join(''); }
    function s9VideoBtns(v,jobKey,text,hasDoc){ return s9VideoCellBtns(s9VideosByJob(v,jobKey,text),!!hasDoc); }
    // 특이사항 버튼 묶음: 연결된 문서·영상 중 특이사항(적용 예외·작업시간 비고·규정값·주의)이 있는 것만
    function s9ExtrasBtns(items){ var its=(items||[]).filter(function(x){ return x&&x.extras&&x.extras.has; }); if(!its.length) return ''; return its.map(function(x){ var ref=x.url||('structured:'+x.id); return '<a class="s9-method" href="#" data-extras="'+esc(ref)+'">특이사항 \u25b8</a>'; }).join(''); }
    function s9VideoById(id){ var vk=state.vk, m=vk&&S9_MD[vk]; return ((m&&m.items)||[]).filter(function(x){ return String(x.id)===String(id) && s9VideoOk(x); })[0]||null; }
    function s9Dur(sec){ sec=Number(sec); if(!isFinite(sec)||sec<=0) return ''; var m=Math.floor(sec/60), s=Math.round(sec%60); if(s===60){ m++; s=0; } return m+':'+(s<10?'0':'')+s; }
    function s9VideoSub(x){ return [x.job_label, (x.labor_time_h!=null&&x.labor_time_h!==''?('S9 작업시간 '+x.labor_time_h+'h'):'')].filter(Boolean).join(' · '); }
    function s9VideoListHTML(v){ var items=s9VideoItems(v); if(!items.length) return '';   // [v6] 한 줄 띠 — 누르면 작업영상 탭
      var names=items.map(function(x){ return x.job_label||x.title||''; }).filter(Boolean); var t=names.slice(0,3).join(' · ')+(names.length>3?' 외 '+(names.length-3)+'편':'');
      return '<button type="button" class="s9-vstrip" data-vtab="videos" title="작업영상 탭 열기"><b>\u25b6 이 차량 작업영상</b><span class="c">'+items.length+'</span><span class="t">'+esc(t)+'</span><span class="go">전체 보기 \u203a</span></button>'; }
    // ── [작업영상 탭] 이 차량 영상 전부 (검색으로 거르기) · 작업시간 탭에는 한 줄 띠만 ──
    function s9VideoCard(x){ var d=s9Dur(x.video.duration);
      return '<button type="button" class="s9-vcard" data-video="'+esc(String(x.id))+'" data-q="'+esc(s9Norm([x.title,x.job_label,x.keywords,x.labor_note].join(' ')))+'"><span class="s9-vthumb"'+(x.video.thumb?' style="background-image:url(&quot;'+esc(x.video.thumb)+'&quot;)"':'')+'>'+(d?'<span class="s9-vdur">'+d+'</span>':'')+'</span><span class="s9-vtx"><b>'+esc(x.title||'작업영상')+'</b><span class="s9-vsub">'+esc(s9VideoSub(x)||'작업영상')+'</span>'+(x.labor_note?'<span class="s9-vnote">'+esc(x.labor_note)+'</span>':'')+'</span></button>'; }
    function s9VideosPanelHTML(v){ var m=v&&S9_MD[v.variant_key]; var items=s9VideoItems(v);
      if(!items.length) return '<div class="s9-vempty">'+((m&&m.loading)?'작업영상을 불러오는 중…':'이 모델에 등록된 작업영상이 없습니다.')+'</div>';
      return '<input type="search" class="s9-vq" id="s9VideoQ" placeholder="작업명·키워드로 찾기 (예: 에어 스트럿)" autocomplete="off"><div class="s9-vcards">'+items.map(s9VideoCard).join('')+'</div>'; }
    function s9VideoFilter(q){ q=s9Norm(q); root.querySelectorAll('.s9-vpanel .s9-vcard').forEach(function(c){ c.classList.toggle('s9-hide', !!q && (c.getAttribute('data-q')||'').indexOf(q)<0); }); }
    function s9VideoBadge(v){ var n=s9VideoItems(v).length; var tb=root.querySelector('.s9-tab[data-t="videos"]');
      if(!tb){ if(!n) return;   // [261226d] 작업영상 탭은 영상이 있을 때만 — 뒤늦게 확인되면 '클리닝' 앞에 탭·패널을 끼워 넣음
        var tabs=$('s9Tabs'), panels=$('s9Panels'); if(!tabs||!panels) return; var anchor=tabs.querySelector('.s9-tab[data-t="cleaning"]');
        tb=document.createElement('button'); tb.className='s9-tab'; tb.setAttribute('data-t','videos'); tb.innerHTML='작업영상';
        if(anchor) tabs.insertBefore(tb,anchor); else tabs.appendChild(tb);
        var pn=document.createElement('div'); pn.className='s9-panel'; pn.setAttribute('data-p','videos'); pn.innerHTML=panelHTML('videos',v);
        var ap=panels.querySelector('.s9-panel[data-p="cleaning"]'); if(ap) panels.insertBefore(pn,ap); else panels.appendChild(pn);
        tb.onclick=function(){ state.tab='videos'; tabs.querySelectorAll('.s9-tab').forEach(function(x){ x.classList.toggle('on',x.dataset.t===state.tab); }); panels.querySelectorAll('.s9-panel').forEach(function(x){ x.classList.toggle('on',x.dataset.p===state.tab); }); bindPN(); };
      }
      var c=tb.querySelector('.c'); if(!c){ c=document.createElement('span'); c.className='c'; tb.appendChild(c); } c.textContent=n; }
    var s9vdEl=null;
    function s9EnsureVideo(){ if(s9vdEl) return s9vdEl; s9vdEl=document.createElement('div'); s9vdEl.className='s9-vd-ov';
      s9vdEl.innerHTML='<div class="s9-vd-box"><div class="s9-vd-bar"><span class="s9-vd-ttl">작업영상</span><span class="s9-vd-r"><a class="s9-vd-open" href="#" target="_blank" rel="noopener">새 창</a><button type="button" class="s9-vd-x" data-vdx="1">\u00d7</button></span></div><div class="s9-vd-wrap"><iframe class="s9-vd-frame" src="about:blank" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="작업영상"></iframe></div><div class="s9-vd-foot"></div></div>';
      s9vdEl.addEventListener('click',function(e){ var t=e.target; if(t===s9vdEl||(t.getAttribute&&t.getAttribute('data-vdx'))) s9CloseVideo(); });
      document.addEventListener('keydown',function(e){ if((e.key==='Escape'||e.key==='Esc')&&s9vdEl.classList.contains('on')) s9CloseVideo(); });
      document.body.appendChild(s9vdEl); return s9vdEl; }
    function s9CloseVideo(){ if(!s9vdEl) return; s9vdEl.classList.remove('on'); var fr=s9vdEl.querySelector('iframe'); if(fr) fr.src='about:blank'; document.body.classList.remove('s9-pm-open'); }
    function s9OpenVideo(id){ var it=s9VideoById(id); if(!it) return; var el=s9EnsureVideo(); var fr=el.querySelector('iframe'), ttl=el.querySelector('.s9-vd-ttl'), op=el.querySelector('.s9-vd-open'), ft=el.querySelector('.s9-vd-foot');
      ttl.textContent=it.title||'작업영상'; op.href=it.video.embed||it.video.url; op.style.display='';   // 새 창: 플레이어 주소 (비메오에서 숨김 설정이어도 s9a.co.kr 에서 연 창은 재생됨)
      var sub=[it.job_label, it.labor_note||(it.labor_time_h!=null&&it.labor_time_h!==''?('S9 작업시간 '+it.labor_time_h+'h'):'')].filter(Boolean).join(' · ');
      ft.textContent=(sub?sub+' · ':'')+'구독자 전용 영상 · 외부 공유 금지';
      fr.src=it.video.embed+(it.video.embed.indexOf('?')>=0?'&':'?')+'autoplay=1'; el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    function s9JobDisp(l){ var nm=l.job_name||''; var cat=l.job_category||''; var tag=l.job_tag||'';
      if(!l.job_tag){ var code_=(nm.match(/G[AS]\d[A-Z0-9]*(?:\s*\([^)]*\))?|DTF-?\d|MSP\/?A|OSP|\bG[1-5]\b|ATF\s?\d\+?|Hypoid Axle Oil(?:\s*G\d)?/i)||[''])[0].trim();
        if(/트랜스퍼/.test(cat)&&/교환/.test(nm)){ tag=code_; l.job_name_full=l.job_name_full||nm; nm='트랜스퍼 케이스 오일 교환'; }
        else if(/리어 디퍼런셜|뒤/.test(cat)&&/교환/.test(nm)){ tag=code_; l.job_name_full=l.job_name_full||nm; nm='뒤 디퍼런셜 오일 교환'; }
        else if(/프론트 디퍼런셜|앞/.test(cat)&&/교환/.test(nm)){ tag=code_; l.job_name_full=l.job_name_full||nm; nm='앞 디퍼런셜 오일 교환'; } }
      return esc(nm)+(tag?'<span class="s9-opcode" title="'+esc(l.job_name_full||l.job_name||'')+'">'+esc(tag)+'</span>':''); }
    function s9LaborExtrasCell(v,l){
      var text=(l.job_category||'')+' '+(l.job_name||''); var k=S9_JOBKEY_BY_CAT[l.job_category||'']; var it=k?s9MethodFor(v,k):s9MethodByJob(v,text); var vids=s9VideosByJob(v,k,text);
      var xb=s9ExtrasBtns((it?[it]:[]).concat(vids));   // [261226] 소모품 행에서는 '부품 n' 버튼을 빼고 작업방법·특이사항만 (부품은 작업방법 문서 안에서 봄)
      if(!xb) return '<span class="s9-buy-soon">준비중</span>';
      return '<div class="s9-mbtns s9-mb2">'+xb+'</div>';
    }
    function s9LaborMethodCell(v,l){
      var text=(l.job_category||'')+' '+(l.job_name||''); var k=S9_JOBKEY_BY_CAT[l.job_category||'']; var vids=s9VideosByJob(v,k,text);
      if(l.method_url){ var lb=s9VideoCellBtns(vids,true); return lb?('<div class="s9-mbtns s9-mb2">'+methodSoon(l.method_url)+lb+'</div>'):methodSoon(l.method_url); }
      var it=k?s9MethodFor(v,k):s9MethodByJob(v,text); var db=it?s9MethodBtn(it):''; var vb=s9VideoCellBtns(vids,!!db);
      if(!db&&!vb) return '<span class="s9-buy-soon">준비중</span>';
      return (db&&vb)?('<div class="s9-mbtns s9-mb2">'+db+vb+'</div>'):(db||vb);
    }
    var S9_MKIND={fluid:'오일류',repair:'고장수리',inspection:'점검·조정'};
    // 오일·용량 탭 시스템명 / 작업시간 분류 → 매뉴얼 job_key (catalog_methods.job_key 와 같은 값이면 그 행에 링크가 붙음)
    var S9_JOBKEY_BY_CAT={'엔진오일':'engine_oil','자동변속기':'atf','AT':'atf','자동변속기 오일':'atf','자동변속기오일':'atf',
      '트랜스퍼 케이스':'transfer','트랜스퍼 박스':'transfer','트랜스퍼케이스 오일':'transfer',
      '디퍼런셜 오일 (앞)':'front_diff','프론트 디퍼런셜':'front_diff','앞 차축 디퍼런셜':'front_diff','앞차축 디퍼렌셜':'front_diff',
      '디퍼런셜 오일 (뒤)':'rear_diff','리어 디퍼런셜':'rear_diff','디퍼런셜':'rear_diff',
      '냉각수':'coolant','에어컨 냉매':'refrigerant','배터리 용량':'battery','배터리 (12V)':'battery','배터리':'battery','브레이크액':'brake_fluid',
      '프론트 브레이크':'front_brake','리어 브레이크':'rear_brake','에어컨,히터 필터':'cabin_filter','에어컨, 히터 필터':'cabin_filter','연료필터':'fuel_filter'};
    function s9TransText(v){ return (v&&v.fluids||[]).filter(function(f){ return /자동변속기/.test(f.system||''); }).map(function(f){ return [f.spec,f.fluid_name,f.service_note].filter(Boolean).join(' '); }).join(' '); }
    function s9MethodByJob(v,text){ text=String(text||''); if(!text) return null;
      var it=s9MethodItems(v).filter(function(x){ if(!s9MethodOk(x)||!x.job_match) return false; try{ return new RegExp(x.job_match,'i').test(text); }catch(e){ return false; } }); return it[0]||null; }
    function s9MethodByRef(ref){ var vk=state.vk, m=vk&&S9_MD[vk]; return ((m&&m.items)||[]).filter(function(x){ return x.url===ref || ('structured:'+x.id)===ref; })[0]||null; }
    function s9MethodTitleByUrl(url){ var it=s9MethodByRef(url); return it?it.title:''; }
    function s9FluidSlot(v,f){ return ''; }   // 작업방법은 작업시간·매뉴얼 탭에 모음 (오일·용량 탭·가격표에는 표시하지 않음)
    function s9GojangMethodCell(v,it){ var text=(it.category||'')+' '+(it.name||''); var m=s9MethodByJob(v,text); var db=m?s9MethodBtn(m):''; var vb=s9VideoBtns(v,'',text,!!db);
      if(!db&&!vb) return '<span class="s9-buy-soon">준비중</span>'; return (db&&vb)?('<div class="s9-mbtns s9-mb2">'+db+vb+'</div>'):(db||vb); }
    function s9GojangExtrasCell(v,it){ var text=(it.category||'')+' '+(it.name||''); var m=s9MethodByJob(v,text); var xb=s9ExtrasBtns((m?[m]:[]).concat(s9VideosByJob(v,'',text)));
      return xb?('<div class="s9-mbtns s9-mb2">'+xb+'</div>'):'<span class="s9-buy-soon">준비중</span>'; }
        function s9DocHTML(it){ var d=it.doc||{}; var esc_=esc; var h='<div class="s9-dv-doc">';
      if(d.summary) h+='<div>'+esc_(d.summary)+'</div>';
      if((d.warnings||[]).length) h+=d.warnings.map(function(w){ return '<div class="s9-dv-warn">\u26a0 '+esc_(w)+'</div>'; }).join('');
      if((d.specs||[]).length) h+='<h4>규정값</h4><table>'+d.specs.map(function(s){ return '<tr><td>'+esc_(s.name)+'</td><td><b>'+esc_(s.value)+'</b> '+esc_(s.unit||'')+(s.verified?'':' <span class="sm">(미확인)</span>')+'</td></tr>'; }).join('')+'</table>';
      if((d.parts||[]).length) h+='<h4>부품</h4><table>'+d.parts.map(function(p){ return '<tr><td>'+esc_(p.name)+'</td><td>'+esc_(p.part_no||'')+'</td><td>'+esc_(p.qty||'')+'</td></tr>'; }).join('')+'</table>';
      if((d.tools||[]).length) h+='<h4>전용공구</h4><table>'+d.tools.map(function(t){ return '<tr><td>'+esc_(t.name)+'</td><td>'+esc_(t.tool_no||'')+'</td></tr>'; }).join('')+'</table>';
      h+='<h4>작업 단계 ('+(d.steps||[]).length+')</h4>'+(d.steps||[]).map(function(s,i){ return '<div class="s9-dv-step"><b>'+(i+1)+'</b><div style="flex:1;min-width:0">'+esc_(s.text)+(s.caution?'<div class="c">\u26a0 '+esc_(s.caution)+'</div>':'')+(s.photo_url?'<img src="'+esc_(s.photo_url)+'" alt="" loading="lazy">':'')+'</div></div>'; }).join('');
      if((d.source_files||[]).length){ var n0=(d.steps||[]).length; h+='<h4>참고 자료 ('+d.source_files.length+')</h4>'+d.source_files.map(function(f,i){ return '<div class="s9-dv-step"><b>'+(n0+i+1)+'</b><div style="flex:1;min-width:0">'+esc_(f.note||f.name||'')+(f.url?'<img src="'+esc_(f.url)+'" alt="" loading="lazy">':'')+'</div></div>'; }).join(''); }
      h+='<div class="sm" style="margin-top:12px">'+(d.author_name?'작성 '+esc_(d.author_name)+' · ':'')+'구독자 전용 자료 · 외부 공유 금지</div></div>'; return h; }
    function s9MethodListHTML(v){ var items=s9MethodItems(v).filter(function(x){ return s9MethodOk(x)||s9VideoOk(x); }); if(!items.length) return '';
      return '<div class="s9-mlist-hd">작업 매뉴얼<span class="c">'+items.length+'</span></div>'+items.map(function(x){
        var sub=[x.job_label, x.source_doc, (x.pages?x.pages+'쪽':''), x.exclude_note, (x.tools_note?('전용공구: '+x.tools_note):'')].filter(Boolean).join(' · ');
        return '<div class="s9-mlist-row"><span class="s9-mkind s9-mkind-'+esc(x.kind||'fluid')+'">'+esc(S9_MKIND[x.kind]||'매뉴얼')+(x.doc_type==='structured'?' · 자체':(x.doc_type==='video'?' · 영상':''))+'</span><div class="s9-mlist-tx"><b>'+esc(x.title)+'</b>'+(sub?'<div class="s9-mlist-sub">'+esc(sub)+'</div>':'')+'</div>'+(s9VideoOk(x)?s9VideoBtn(x):s9MethodBtn(x))+'</div>'; }).join(''); }
    function s9MethodRefresh(v){
      root.querySelectorAll('[data-mslot]').forEach(function(el){ el.innerHTML=s9MethodBtn(s9MethodFor(v,el.getAttribute('data-mslot'))); });
      root.querySelectorAll('[data-mlist]').forEach(function(el){ el.innerHTML=s9MethodListHTML(v); });
      root.querySelectorAll('[data-vlist]').forEach(function(el){ el.innerHTML=s9VideoListHTML(v); });
      root.querySelectorAll('[data-vpanel]').forEach(function(el){ el.innerHTML=s9VideosPanelHTML(v); });
      s9VideoBadge(v);
      laborRefresh(v);
    }
    function s9LoadMethods(v){
      if(!v) return; var vk=v.variant_key, m=S9_MD[vk];   // [261205] 전기차도 조회 (작업영상은 연료와 무관)
      if(m && (m.loading || (m.items && Date.now()-m.at<50*60*1000))) return;   // 50분 캐시 (열람 주소는 1시간 유효)
      S9_MD[vk]={loading:true, items:null, at:Date.now()};
      var g=genOf(v.generation_key)||{};
      fetch(S9_METHOD_DOCS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:S9_CATALOG.token, series:S9_CATALOG.series, engine_code:v.engine_code||'', codes:g.codes||'', model_type:v.model_type||'', trans:s9TransText(v)})})
        .then(function(r){ return r.ok?r.json():{items:[]}; })
        .then(function(d){ S9_MD[vk]={loading:false, items:(d&&d.items)||[], synonyms:(d&&d.synonyms)||[], at:Date.now()}; if(state.view==='detail'&&state.vk===vk) s9MethodRefresh(v); })
        .catch(function(){ S9_MD[vk]={loading:false, items:[], at:0}; });
    }
    // ── [매뉴얼] 고장수리 화면 — 매뉴얼 작업 행 (작업시간·작업방법·특이사항·수정요청), 동의어 표로 검색어 맞춤 ──
    function s9Norm(s){ return String(s||'').toLowerCase().replace(/[\s\-_·,./()]/g,''); }
    function s9SynTokens(v,q){ var m=v&&S9_MD[v.variant_key]; var syn=(m&&m.synonyms)||[]; var nq=s9Norm(q); var out={}; out[nq]=1;
      syn.forEach(function(r){ var sl=s9Norm(r.slang), sts=String(r.standards||'').split(',').map(s9Norm).filter(Boolean);
        if(sl && nq.indexOf(sl)>=0){ sts.forEach(function(t){ out[t]=1; out[nq.replace(sl,t)]=1; }); }
        sts.forEach(function(t){ if(t && nq.indexOf(t)>=0){ out[sl]=1; } }); });
      return Object.keys(out).filter(function(t){ return t.length>=2; }); }
    function s9ManualMatch(v,it,q){ if(!q) return true; var toks=s9SynTokens(v,q); var hay=s9Norm([it.title,it.keywords,it.job_label,it.job_key].join(' '));
      var re_=null; try{ re_=it.job_match?new RegExp(it.job_match,'i'):null; }catch(e){}
      return toks.some(function(t){ return hay.indexOf(t)>=0 || (re_&&re_.test(t)); }); }
    function s9ExtrasHTML(it){ var x=it.extras||{}; var h='<div class="s9-dv-doc s9-dv-ex">';
      if(it.video&&it.labor_time_h!=null&&it.labor_time_h!=='') h+='<h4>S9 작업시간</h4><div><b>'+esc(it.labor_time_h)+'h</b>'+(it.job_label?' · '+esc(it.job_label):'')+'</div>';
      if((x.warnings||[]).length) h+='<h4>주의사항</h4>'+x.warnings.map(function(w){ return '<div class="s9-dv-warn">\u26a0 '+esc(w)+'</div>'; }).join('');
      if((x.specs||[]).length) h+='<h4>규정값</h4><table>'+x.specs.map(function(s){ return '<tr><td>'+esc(s.name)+'</td><td><b>'+esc(s.value)+'</b> '+esc(s.unit||'')+(s.verified===false?' <span class="sm">(미확인)</span>':'')+'</td></tr>'; }).join('')+'</table>';
      if((x.tools||[]).length) h+='<h4>전용공구</h4><table>'+x.tools.map(function(t){ return '<tr><td>'+esc(t.name)+'</td><td>'+esc(t.tool_no||'')+'</td></tr>'; }).join('')+'</table>';
      if(x.exclude_note) h+='<h4>적용 예외</h4><div>'+esc(x.exclude_note)+'</div>';
      if(x.labor_note) h+='<h4>작업시간 비고</h4><div>'+esc(x.labor_note)+'</div>';
      return h+'</div>'; }
    // ── 사진 확대 보기 (작업방법·원본 자료의 사진을 누르면 전체 화면, 한 번 더 누르면 실제 크기) ──
    var s9lbEl=null;
    function s9EnsureLightbox(){ if(s9lbEl) return s9lbEl; s9lbEl=document.createElement('div'); s9lbEl.className='s9-lb-ov';
      s9lbEl.innerHTML='<div class="s9-lb-bar"><a class="s9-lb-open" href="#" target="_blank" rel="noopener">새 창</a><button type="button" class="s9-lb-x">닫기 \u00d7</button></div><div class="s9-lb-body"><img alt=""></div>';
      s9lbEl.addEventListener('click',function(e){ var t=e.target; if(t.classList.contains('s9-lb-x')||t===s9lbEl||t.classList.contains('s9-lb-body')){ s9lbEl.classList.remove('on','zoom'); s9lbEl.querySelector('img').src=''; return; } if(t.tagName==='IMG'){ s9lbEl.classList.toggle('zoom'); } });
      document.body.appendChild(s9lbEl); return s9lbEl; }
    function s9OpenLightbox(src){ if(!src) return; var el=s9EnsureLightbox(); el.querySelector('img').src=src; el.querySelector('.s9-lb-open').href=src; el.classList.remove('zoom'); el.classList.add('on'); el.scrollTop=0; }
    function s9OpenParts(ref){ var it=s9MethodByRef(ref); if(!it) return; var ps=(it.doc&&it.doc.parts)||[]; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=(it.title||'')+' · 부품'; op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display='';
      pv.innerHTML='<div class="s9-dv-doc"><table><thead><tr><th>부품명</th><th>품번</th><th>수량</th></tr></thead><tbody>'+ps.map(function(p){ return '<tr><td>'+esc(p.name||'')+'</td><td>'+esc(p.part_no||'')+'</td><td>'+esc(p.qty||'')+'</td></tr>'; }).join('')+'</tbody></table><div class="sm" style="margin-top:10px">품번은 매뉴얼 작성자가 적은 값입니다. 구매는 소모품 탭의 구매 링크를 이용하세요.</div></div>'; pv.scrollTop=0; el.classList.add('on'); el._seq=(el._seq||0)+1; }
    function s9OpenExtras(ref){ var it=s9MethodByRef(ref); if(!it) return; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=(it.title||'')+' · 특이사항'; op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML=s9ExtrasHTML(it); pv.scrollTop=0; el.classList.add('on'); el._seq=(el._seq||0)+1; }
    function s9ManualRow(v,it){ var ref=it.url||('structured:'+it.id); var ex=it.extras&&it.extras.has;
      var mBtn=(s9MethodOk(it)?'<a class="s9-method" href="#" data-doc="'+esc(ref)+'" data-doc-ttl="'+esc(it.title||'')+'">작업방법 \u25b8</a>':(s9VideoOk(it)?s9VideoBtn(it):'<span class="s9-buy-soon">준비중</span>'));
      var parts=(it.doc&&it.doc.parts)||[]; var xBtn='<div class="s9-mbtns">'+(ex?'<a class="s9-method" href="#" data-extras="'+esc(ref)+'">특이사항 \u25b8</a>':'<span class="s9-buy-soon">준비중</span>')+(parts.length?'<a class="s9-method" href="#" data-parts="'+esc(ref)+'">부품 '+parts.length+' \u25b8</a>':'')+'</div>';
      var ap=(it.doc&&it.doc.applies)||[]; var tgt=ap.length?ap.slice(0,4).map(function(a){ return [a.engine,a.chassis].filter(Boolean).join(' · '); }).filter(Boolean).join(', ')+(ap.length>4?' 외':''):(it.job_label||'-');
      var upd=(it.doc&&it.doc.reviewed_at)?String(it.doc.reviewed_at).slice(0,10):'';
      var lt=it.labor_time_h; if(lt==null||lt===''){ var sp=((it.extras&&it.extras.specs)||[]).filter(function(x){ return /^작업\s*시간$/.test(String(x.name||'').trim()); })[0]; if(sp&&isFinite(parseFloat(sp.value))) lt=parseFloat(sp.value); }
      var hrs=(lt!=null&&lt!=='')?(esc(lt)+'h'):'-';
      return '<tr class="s9-lrow s9-mrow"><td>'+esc(it.title)+'<span class="s9-mbadge">'+esc((S9_MKIND[it.kind]||'매뉴얼')+(it.doc_type==='structured'?' · 자체':(it.doc_type==='video'?' · 영상':' · 캡처')))+'</span></td>'
        +'<td class="s9-time">'+hrs+'</td><td>'+mBtn+'</td><td>'+xBtn+'</td>'
        +'<td class="s9-fixcell">'+window.s9TimeBtn('BMW '+s9Model((v&&v.model_type)||''),((v&&v.engine_code)||''),((v&&v.generation_key)||''),(it.job_label||'매뉴얼'),(it.title||''),(lt!=null?lt:''))+'</td></tr>'; }
    function s9ManualRows(v,q){ var items=s9MethodItems(v).filter(function(x){ return (s9MethodOk(x)||s9VideoOk(x)) && s9ManualMatch(v,x,q); }); if(!items.length) return '';
      return '<tr class="s9-mhead"><td colspan="5">'+(q?'매뉴얼 작업':'이 차량 매뉴얼 작업')+' <span class="s9-grp-cnt">'+items.length+'건</span></td></tr>'+items.map(function(x){ return s9ManualRow(v,x); }).join(''); }
    function laborTbody(v){
      if(S9_LB.major==='gojang') return gojangTbody(v);
      var nq=(S9_LB.q||'').toLowerCase().replace(/\s+/g,'');
      var groups=laborGroupOrder(v,S9_LB.major), byg={};
      (v.labor||[]).forEach(function(l){if(laborMajorOf(l)!==S9_LB.major)return;var g=l.job_category||'기타';(byg[g]=byg[g]||[]).push(l);});
      function match(l){return !nq||[l.job_category,l.job_name,l.job_name_full,l.job_tag,l.related_part_category,l.related_part_no,l.code,l.op_code].filter(Boolean).join(' ').toLowerCase().replace(/\s+/g,'').indexOf(nq)>=0;}
      var any=false,h='';
      groups.forEach(function(g){
        var items=(byg[g]||[]).filter(match); if(!items.length)return; any=true;
        var open=nq?true:((g in S9_LB.open)?S9_LB.open[g]:(S9_LB.major==='somo'));
        h+='<tr class="s9-grp" data-grp="'+esc(g)+'"><td colspan="5"><span class="s9-grp-ar">'+(open?'▾':'▸')+'</span>'+esc(g)+'<span class="s9-grp-cnt">'+items.length+'건</span></td></tr>';
        if(open){items.forEach(function(l){
          var mk=S9_JOBKEY_BY_CAT[l.job_category||'']; var mit=mk?s9MethodFor(v,mk):s9MethodByJob(v,(l.job_category||'')+' '+(l.job_name||'')); var mh=(mit&&mit.labor_time_h!=null&&mit.labor_time_h!=='')?mit.labor_time_h:null;
          var showH=(mh!=null)?mh:l.labor_time_h;   // 매뉴얼에 작업시간이 있으면 매뉴얼 값이 우선
          h+='<tr class="s9-lrow"><td>'+s9JobDisp(l)+(l.related_part_no?'<span class="s9-opcode">'+esc(l.related_part_no)+'</span>':'')+'</td>'
            +'<td class="s9-time">'+(showH!=null?esc(showH)+'h':'-')+(mh!=null?'<span class="s9-mbadge" title="매뉴얼에 적힌 작업시간'+(l.labor_time_h!=null&&String(l.labor_time_h)!==String(mh)?' (표준 '+esc(l.labor_time_h)+'h)':'')+'">매뉴얼</span>':'')+'</td>'
            +'<td>'+s9LaborMethodCell(v,l)+'</td><td>'+s9LaborExtrasCell(v,l)+'</td>'+'<td class="s9-fixcell">'+window.s9TimeBtn('BMW '+s9Model((v&&v.model_type)||''), ((v&&v.engine_code)||''), ((v&&v.generation_key)||''), (l.job_category||''), (mh!=null?(mit.title||l.job_name||''):(l.job_name||'')), (showH!=null?showH:''))+'</td></tr>';
        });}
      });
      if(!any)return '<tr class="s9-empty-row"><td colspan="5">'+((S9_LB.major==='gojang'&&!S9_LABOR_OK&&!nq)?'작업시간(고장수리) 데이터를 불러오지 못했습니다. 잠시 후 새로고침(Ctrl+F5) 해주세요.':'검색 결과가 없습니다.')+'</td></tr>';
      return h;
    }
    function bindLaborGrp(v){var p=$('s9Panels');if(!p)return;
      p.querySelectorAll('.s9-grp[data-grp]').forEach(function(tr){tr.onclick=function(){var g=tr.getAttribute('data-grp');var cur=(g in S9_LB.open)?S9_LB.open[g]:(S9_LB.major==='somo');S9_LB.open[g]=!cur;laborRefresh(v);};});}
    function laborHead(){ return '<tr><th>작업명</th><th>표준시간</th><th>작업방법</th><th>특이사항</th><th>수정요청</th></tr>'; }
    function laborRefresh(v){var h=$('s9LaborHead');if(h)h.innerHTML=laborHead();var b=$('s9LaborBody');if(b){b.innerHTML=laborTbody(v);bindLaborGrp(v);bindPN();bindLaborAi();}}
    function nod(m){return `<table><tbody><tr class="s9-empty-row"><td colspan="7">${m}</td></tr></tbody></table>`;}
    // ── S9 트러블노트(이 세대의 알려진 문제·해결) — known-issues Edge Function (catalog_known_issues 테이블) ──
    var S9_ISSUES_URL = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/known-issues';
    var S9_ISSUES = [];          // 이 시리즈의 published 항목
    var S9_KI_OPEN = false;      // 목록 화면 띠 펼침 상태
    function s9IssueApplies(it, v){
      if(!v) return true;
      if(it.generation_key && it.generation_key!==v.generation_key) return false;
      if(it.fuel && it.fuel!==v.fuel) return false;
      var ec=it.engine_codes||[];
      if(ec.length){
        var mine=String(v.engine_code||'').toUpperCase().split(/[\s,\/]+/).filter(Boolean);
        if(!ec.some(function(c){ c=String(c).toUpperCase(); return mine.some(function(m){ return m===c||m.indexOf(c)===0; }); })) return false;
      }
      return true;
    }
    var S9_ITEM_BASE = 'https://s9a.co.kr/bmw_item/?idx=';   // BMW 상품(판매) 페이지. product_url 에 숫자(idx)만 적어도 주소가 됨
    function s9IssueUrl(it){ var u=String(it.product_url||'').trim(); if(!u) return ''; if(/^\d+$/.test(u)) return S9_ITEM_BASE+u; if(/^idx=\d+$/i.test(u)) return S9_ITEM_BASE+u.replace(/^idx=/i,''); if(/^\/?bmw_item/i.test(u)) return 'https://s9a.co.kr/'+u.replace(/^\//,''); return u; }      // 상품 버튼: 상품 주소가 있을 때만
    function s9IssuesForGen(gk){ return S9_ISSUES.filter(function(it){ return !it.generation_key||it.generation_key===gk; }); }
    function s9IssuesForModel(v){ return v?S9_ISSUES.filter(function(it){ return s9IssueApplies(it,v); }):[]; }
    function s9IssueCard(it, v){
      var codes=(it.fault_codes||[]).map(function(c){ return '<span class="s9-ki-code">'+esc(c)+'</span>'; }).join('');
      var tags='';
      if(it.coding_required) tags+='<span class="s9-ki-tag cod">코딩 필요</span>';
      if(it.level) tags+='<span class="s9-ki-tag lv-'+esc(it.level)+'">'+esc(it.level)+'</span>';
      if(it.source) tags+='<span class="s9-ki-tag'+(/S9/i.test(it.source)?' s9':'')+'">'+esc(it.source)+'</span>';
      var scope=[]; if((it.engine_codes||[]).length) scope.push('엔진 '+it.engine_codes.join(', ')); if(it.fuel) scope.push(FUELKR[it.fuel]||it.fuel);
      if(scope.length) tags+='<span class="s9-ki-tag">'+esc(scope.join(' · '))+'</span>';
      var rows=[['증상',it.symptoms],['원인',it.cause],['해결',it.solution],['코딩',it.coding_required?it.coding_note:''],['비고',it.note]].filter(function(r){ return r[1]; });
      var foot='';
      var url=s9IssueUrl(it);
      if(url) foot+='<a class="s9-buy" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(it.product_name||'해결 상품 보기')+' ▸</a>';
      else if(it.product_name) foot+='<span class="s9-soon" title="상품 준비중">'+esc(it.product_name)+' 준비중</span>';
      if(it.case_url) foot+='<a class="s9-ki-more" href="'+esc(it.case_url)+'" target="_blank" rel="noopener">자세히 보기</a>';   // 정비사례(입고 기록) 글
      if(it.labor_hours!=null) foot+='<span class="s9-time">작업 '+esc(it.labor_hours)+'h</span>';
      return '<div class="s9-ki-card'+(v&&s9IssueApplies(it,v)?' hit':'')+'" data-ki="'+esc(it.id)+'"><div class="s9-ki-head"><span class="s9-ki-title">'+esc(it.title)+'</span>'+codes+tags+'</div>'
        +'<dl class="s9-ki-body">'+rows.map(function(r){ return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'; }).join('')+'</dl>'
        +(foot?'<div class="s9-ki-foot">'+foot+'</div>':'')+'</div>';
    }
    function s9IssuesPanel(v){
      var list=s9IssuesForModel(v);
      if(!list.length) return '<div class="s9-ki-empty">이 모델에 등록된 트러블노트가 없습니다.</div>';
      return '<div class="s9-ki-panel">'+list.map(function(it){ return s9IssueCard(it,v); }).join('')+'</div>';
    }
    function s9RenderIssueStrip(){
      var el=$('s9IssueStrip'); if(!el) return;
      var list=s9IssuesForGen(state.gen);
      if(!list.length){ el.innerHTML=''; el.classList.add('s9-hide'); return; }
      el.classList.remove('s9-hide'); el.classList.toggle('open', S9_KI_OPEN);
      var g=(DATA.generations||[]).find(function(x){ return x.generation_key===state.gen; }); var code=g?String(g.codes||'').split(' / ')[0]:'';
      el.innerHTML='<button type="button">⚠ '+(code?esc(code)+' 트러블노트':'이 세대의 트러블노트')+' <span class="n">'+list.length+'</span><span class="ar">'+(S9_KI_OPEN?'접기 ▴':'펼치기 ▾')+'</span></button>'
        +'<div class="s9-ki-list">'+list.map(function(it){ return s9IssueCard(it,null); }).join('')+'</div>';
      el.querySelector('button').onclick=function(){ S9_KI_OPEN=!S9_KI_OPEN; s9RenderIssueStrip(); };
    }
    async function s9LoadIssues(){
      try{
        var res=await fetch(S9_ISSUES_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:s9GetToken(),series:S9_CATALOG.series})});
        var payload=await res.json();
        if(!res.ok||payload.error) throw new Error(payload.error||('HTTP '+res.status));
        S9_ISSUES=Array.isArray(payload.items)?payload.items:[];
      }catch(err){ console.warn('[S9] 알려진 문제 로드 실패', err); S9_ISSUES=[]; }
      index=null;            // 통합 검색 색인에 알려진 문제 포함
      if(state.view==='browse') s9RenderIssueStrip(); else if(state.view==='detail') renderDetail();
    }
    function panelHTML(key,v){
      if(key==='issues') return s9IssuesPanel(v);
      if(key==='videos') return '<div class="s9-vpanel" data-vpanel>'+s9VideosPanelHTML(v)+'</div>';
      if(key==='spec'){
        const rows=[['모델',v.model_type],['엔진코드',v.engine_code],['연료',FUELKR[v.fuel]||v.fuel],
          ['배기량',v.capacity_cc?Number(v.capacity_cc).toLocaleString()+' cc':null],
          ['엔진형식',v.engine_type],['기통',v.cylinders],['연식',v.model_year]].filter(r=>r[1]);
        return `<div class="s9-table-wrap"><table><tbody>${rows.map(r=>`<tr><td class="s9-spec-th">${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div><div class="s9-mlist" data-mlist>${s9MethodListHTML(v)}</div>`;
      }
      if(key==='consumables'){
        if(!v.consumables.length) return nod('등록된 소모품 정보가 없습니다.');
        return `<div class="s9-table-wrap"><table><thead><tr><th>분류</th><th>부품명</th><th>OEM 품번</th><th>구매</th></tr></thead><tbody>${
          v.consumables.map(c=>`<tr><td>${esc(c.part_category)}</td><td>${esc(c.part_name)}</td><td>${pn(c.oem_part_no)}</td><td>${buyBtn(c)}</td></tr>`).join('')}</tbody></table></div>`;
      }
      if(key==='fluids'){
        if(!v.fluids.length) return nod('등록된 오일·용량 정보가 없습니다.');
        return `<div class="s9-table-wrap"><table><thead><tr><th>시스템</th><th>유종</th><th>스펙/점도</th><th>용량</th><th>가격</th><th>비고</th><th>수정요청</th></tr></thead><tbody>${
          v.fluids.map((f,fi)=>`<tr><td>${esc(f.system)}</td><td>${esc(f.fluid_name)||'-'}</td>
          <td>${[f.spec,f.viscosity].filter(Boolean).map(esc).join(' / ')||'-'}</td>
          <td>${f.capacity!=null?`<span class="s9-time">${esc(f.capacity)} ${esc(f.unit)||''}</span>`:'<span class="s9-muted">-</span>'}</td>
          <td style="text-align:center">${priceCellFluid(v,f,fi)}${s9FluidSlot(v,f)}</td>
          <td class="s9-muted">${esc(f.service_note)||'-'}</td>
          <td class="s9-fixcell">${window.s9FixBtn(v.variant_key, ("BMW "+s9Model(v.model_type)+" ("+(v.engine_code||'')+")"), f.system, (f.fluid_name||''), ([f.spec,f.viscosity].filter(Boolean).join(" / ")), (f.capacity!=null?((f.capacity+" "+(f.unit||'')).trim()):''))}</td></tr>`).join('')}</tbody></table></div>`;
      }
      if(key==='labor'){
        const cc=laborCounts(v);
        return `<div class="s9-lb-top">
            <div class="s9-lb-tog">
              <button type="button" class="s9-lb-major ${S9_LB.major==='somo'?'on':''}" data-major="somo">소모품 <span class="c">${cc.somo}</span></button>
              <button type="button" class="s9-lb-major ${S9_LB.major==='gojang'?'on':''}" data-major="gojang">고장수리 <span class="c">검색</span></button>
            </div>
            <input id="s9LaborSearch" class="s9-inline-search" type="text" placeholder="${S9_LB.major==='gojang'?'작업명을 검색하면 해당 작업시간만 표시됩니다':'작업그룹·작업명·작업코드로 검색'}" value="${esc(S9_LB.q)}">
            ${S9_LB.major==='gojang'?'':'<div class="s9-lb-exp"><button type="button" class="s9-lb-xp" data-xp="open">전체 펼치기</button><button type="button" class="s9-lb-xp" data-xp="close">전체 접기</button></div>'}
          </div>
          <div class="s9-vlist" data-vlist>${s9VideoListHTML(v)}</div>
          <div class="s9-table-wrap"><table class="s9-labor-tbl"><colgroup><col style="width:44%"><col style="width:12%"><col style="width:14%"><col style="width:18%"><col style="width:12%"></colgroup><thead id="s9LaborHead">${laborHead()}</thead>
          <tbody id="s9LaborBody">${laborTbody(v)}</tbody></table></div>`;
      }
      if(key==='cleaning'){
        const rows=v.cleaning||[];
        const body = rows.length ? rows.map(c=>`<tr>
            <td>${esc(c.content)}</td>
            <td class="s9-time">${c.labor_time_h!=null&&c.labor_time_h!==''?esc(c.labor_time_h)+'h':'-'}</td>
            <td>${c.cost!=null&&c.cost!==''?esc(c.cost):'<span class="s9-muted">-</span>'}</td>
            <td>${methodLink(c.content,c.method_url)}</td><td class="s9-fixcell">${window.s9TimeBtn("BMW "+s9Model(v.model_type), (v.engine_code||''), "", "클리닝", (c.content||''), (c.labor_time_h!=null?c.labor_time_h:''))}</td></tr>`).join('')
          : `<tr class="s9-empty-row"><td colspan="5">클리닝 작업 데이터는 준비 중입니다.</td></tr>`;
        return `<div class="s9-table-wrap"><table><thead><tr><th>작업내용</th><th>작업시간</th><th>작업비용</th><th>작업방법</th><th>수정요청</th></tr></thead><tbody>${body}</tbody></table></div>`;
      }
    }
    function renderDetail(){
      const v=DATA.variants[state.vk];
      const counts={spec:'',issues:s9IssuesForModel(v).length,consumables:v.consumables.length,fluids:v.fluids.length,labor:v.labor.length,videos:s9VideoItems(v).length,cleaning:v.cleaning.length};
      const TABS_ON=TABS.filter(t=>!t.hide0||counts[t.key]>0); if(state.tab==='videos'&&!TABS_ON.some(t=>t.key==='videos')) state.tab='spec';   // [261226d] 작업영상 탭은 영상이 있을 때만

      $('s9Bar').innerHTML = [`<b>BMW ${esc(s9Model(v.model_type))}</b>`, esc(v.engine_code), (FUELKR[v.fuel]||esc(v.fuel))].filter(Boolean).join(' · ');
      $('s9Tabs').innerHTML = TABS_ON.map(t=>`<button class="s9-tab ${state.tab===t.key?'on':''}" data-t="${t.key}">${t.label}${counts[t.key]!==''?`<span class="c">${counts[t.key]}</span>`:''}</button>`).join('');
      $('s9Panels').innerHTML = TABS_ON.map(t=>`<div class="s9-panel ${state.tab===t.key?'on':''}" data-p="${t.key}">${panelHTML(t.key,v)}</div>`).join('');
      $('s9Tabs').querySelectorAll('.s9-tab').forEach(b=>b.onclick=()=>{
        state.tab=b.dataset.t;
        $('s9Tabs').querySelectorAll('.s9-tab').forEach(x=>x.classList.toggle('on',x.dataset.t===state.tab));
        $('s9Panels').querySelectorAll('.s9-panel').forEach(x=>x.classList.toggle('on',x.dataset.p===state.tab));
        bindPN();
      });
      const ls=$('s9LaborSearch');
      if(ls) ls.addEventListener('input',()=>{ S9_LB.q=ls.value;
        if(S9_LB.major==='gojang'){
          clearTimeout(S9_LB.timer); var q=ls.value.trim(); S9_LB.seq++;
          if(q.length<2){ S9_LB.remote=[]; S9_LB.rq=''; S9_LB.loading=false; S9_LB.rerr=''; laborRefresh(v); return; }
          S9_LB.loading=true; S9_LB.rerr=''; laborRefresh(v);
          S9_LB.timer=setTimeout(function(){ s9GojangSearch(v,q); },350);
        } else laborRefresh(v); });
      $('s9Panels').querySelectorAll('.s9-lb-major').forEach(b=>b.onclick=()=>{ if(S9_LB.major!==b.dataset.major){ S9_LB.major=b.dataset.major; S9_LB.q=''; S9_LB.open={}; renderDetail(); } });
      $('s9Panels').querySelectorAll('.s9-lb-xp').forEach(b=>b.onclick=()=>{ laborGroupOrder(v,S9_LB.major).forEach(g=>S9_LB.open[g]=(b.dataset.xp==='open')); laborRefresh(v); });
      bindLaborGrp(v);
      bindLaborAi();
      bindPN();
      bindPrice();
      bindFix();
      s9LoadMethods(v);
    }
    function bindPN(){
      root.querySelectorAll('.s9-pn[data-pn]').forEach(el=>{
        if(el.dataset.bound) return; el.dataset.bound='1';
        el.onclick=(e)=>{
          e.stopPropagation();
          if(navigator.clipboard) navigator.clipboard.writeText(el.dataset.pn);
          const t=el.textContent; el.classList.add('copied'); el.textContent='복사됨';
          setTimeout(()=>{el.classList.remove('copied');el.textContent=t;},900);
        };
      });
    }

    function buildIndex(){
      index=[];
      Object.values(DATA.variants).forEach(v=>{
        const base={vk:v.variant_key,gen:v.generation_key,model:v.model_type,engine:v.engine_code,fuel:v.fuel};
        v.consumables.forEach(c=>index.push({...base,kind:'소모품',tab:'consumables',
          text:[c.part_category,c.part_name,c.position,c.oem_part_no,c.aftermarket_part_no].filter(Boolean).join(' '),
          render:`${esc(c.part_category)} · ${esc(c.part_name)} ${pn(c.oem_part_no)} ${buyBtn(c)}`}));
        v.fluids.forEach(f=>index.push({...base,kind:'오일',tab:'fluids',
          text:[f.system,f.fluid_name,f.spec,f.viscosity].filter(Boolean).join(' '),
          render:`${esc(f.system)} · ${esc(f.fluid_name)||''} ${[f.spec,f.viscosity].filter(Boolean).map(esc).join(' / ')} ${f.capacity!=null?'· <span class="s9-time">'+esc(f.capacity)+esc(f.unit||'')+'</span>':''}`}));
        v.labor.forEach(l=>index.push({...base,kind:'작업',tab:'labor',
          text:[l.job_category,l.job_name,l.related_part_category,l.related_part_no].filter(Boolean).join(' '),
          render:`[${esc(l.job_category)}] ${esc(l.job_name)} ${l.related_part_no?pn(l.related_part_no):''} · <span class="s9-time">${esc(l.labor_time_h)}h</span>`}));
        s9IssuesForModel(v).forEach(it=>index.push({...base,kind:'트러블노트',tab:'issues',
          text:[it.title,(it.fault_codes||[]).join(' '),it.symptoms,it.product_name].filter(Boolean).join(' '),
          render:`${esc(it.title)} ${(it.fault_codes||[]).map(c=>'<span class="s9-ki-code">'+esc(c)+'</span>').join('')}${s9IssueUrl(it)?' <a class="s9-buy" href="'+esc(s9IssueUrl(it))+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">해결 상품 ▸</a>':''}`}));
        (v.cleaning||[]).forEach(c=>index.push({...base,kind:'클리닝',tab:'cleaning',
          text:[c.content,c.cost].filter(Boolean).join(' '),
          render:`${esc(c.content)} · <span class="s9-time">${esc(c.labor_time_h)}h</span> · ${esc(c.cost)||''}`}));
      });
    }
    const norm = s => (s||'').toLowerCase().replace(/\s+/g,'');
    function hl(html,q){
      const nq=norm(q); if(!nq) return html;
      return html.replace(/>([^<]+)</g,(m,txt)=>{
        if(norm(txt).includes(nq)){
          const re=new RegExp('('+q.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s*')+')','ig');
          return '>'+txt.replace(re,'<mark>$1</mark>')+'<';
        } return m;
      });
    }
    function renderSearch(q){
      if(!index) buildIndex();
      const nq=norm(q);
      const hits=index.filter(it=>norm(it.text).includes(nq)||norm(it.model).includes(nq)||norm(it.engine).includes(nq));
      const sv=$('s9Search');
      const models=new Set(hits.map(h=>h.vk));
      $('s9Bar').innerHTML = `<b>통합 검색</b> · "${esc(q)}" — ${hits.length}건 · ${models.size}개 모델`;
      if(!hits.length){sv.innerHTML=`<div class="s9-hit-line s9-muted" style="padding:30px 0;text-align:center">"${esc(q)}" 검색 결과가 없습니다.</div>`;return;}
      sv.innerHTML = hits.slice(0,300).map((h,i)=>`
        <div class="s9-hit" data-i="${i}">
          <div class="s9-hit-top"><span class="s9-hit-model">${esc(s9Model(h.model))}</span>
            <span class="s9-hit-gen">${esc(h.engine)} · ${esc(genOf(h.gen).codes)}</span>
            <span class="s9-hit-kind">${h.kind}</span></div>
          <div class="s9-hit-line">${hl(h.render,q)}</div>
        </div>`).join('') + (hits.length>300?`<div class="s9-hit-line s9-muted" style="padding:12px 0">상위 300건만 표시됩니다. 검색어를 더 구체적으로 입력하세요.</div>`:'');
      sv.querySelectorAll('.s9-hit').forEach((el,i)=>el.onclick=()=>{
        const h=hits[i]; state.gen=h.gen; state.vk=h.vk; state.tab=h.tab; state.view='detail';
        $('s9Keyword').value=''; render(); root.scrollIntoView({behavior:'smooth',block:'start'});
      });
      bindPN();
    }

    function render(){
      renderGens(); renderHero(); renderSummary();
      $('s9Browse').classList.toggle('s9-hide', state.view!=='browse');
      $('s9Detail').classList.toggle('s9-hide', state.view!=='detail');
      $('s9Search').classList.toggle('s9-hide', state.view!=='search');
      if(state.view!=='browse'){ var ks=$('s9IssueStrip'); if(ks) ks.classList.add('s9-hide'); }
      if(state.view==='browse') renderBrowse();
      else if(state.view==='detail') renderDetail();
    }

    let timer;
    $('s9Keyword').addEventListener('input',e=>{
      const val=e.target.value;
      clearTimeout(timer);
      timer=setTimeout(()=>{
        if(val.trim()){ state.view='search'; render(); renderSearch(val); }
        else { state.view='browse'; render(); }
      },140);
    });
    // [2026-11-24] 연료 버튼: 이 시리즈에 있는 연료만 표시(벤츠 페이지 방식) · 버튼 수가 홀수면 '전체'를 한 줄로
    function renderFuelButtons(){
      const have = new Set(Object.values(DATA.variants).map(v=>(v.fuel==='PHEV'?'Hybrid':v.fuel)).filter(Boolean));
      const list = [['all','전체']].concat([['Petrol','가솔린'],['Diesel','디젤'],['Hybrid','하이브리드'],['Electric','전기']].filter(f=>have.has(f[0])));
      if(!list.some(f=>f[0]===state.fuel)) state.fuel='all';
      const grid = $('s9FuelGrid'); if(!grid) return;
      grid.classList.toggle('s9-odd', list.length%2===1);
      grid.innerHTML = list.map(f=>`<button class="s9-fuel-btn ${state.fuel===f[0]?'active':''}" type="button" data-fuel="${f[0]}">${f[1]}</button>`).join('');
      grid.querySelectorAll('.s9-fuel-btn').forEach(b=>b.onclick=()=>{
        grid.querySelectorAll('.s9-fuel-btn').forEach(x=>x.classList.remove('active'));
        b.classList.add('active'); state.fuel=b.dataset.fuel;
        if(state.view==='browse') renderBrowse();
      });
    }
    root.querySelectorAll('.s9-fuel-btn').forEach(b=>b.onclick=()=>{
      root.querySelectorAll('.s9-fuel-btn').forEach(x=>x.classList.remove('active'));
      b.classList.add('active'); state.fuel=b.dataset.fuel;
      if(state.view==='browse') renderBrowse();
    });

    // ── [v2] Supabase 카탈로그 로드 → 병합 → 최초 렌더 ──
    function s9GetToken(){
      // [v2.1] 입력창 제거: 회원 전용 페이지에 내장된 토큰 사용
      return (S9_CATALOG.token || '').trim();
    }
    function s9BootMsg(msg){
      var el = $('s9GenList');
      if(el) el.innerHTML = '<div style="padding:22px 26px;font-size:13px;color:#f7dfa0;line-height:1.6">'+esc(msg)+'</div>';
    }
    function s9Paint(repairList){
      s9PostProcess(repairList);
      state.gen = DATA.generations[0].generation_key;
      renderFuelButtons();     // 데이터에 있는 연료만 버튼으로
      index = null;           // 검색 인덱스 재생성 유도
      render();
      s9LoadIssues();          // 트러블노트(비동기 · 실패해도 페이지는 그대로)
    }
    function s9Fallback(repairList){
      try{
        if(!S9_FALLBACK_DATA || !S9_FALLBACK_DATA.generations || !S9_FALLBACK_DATA.generations.length) return false;
        DATA = JSON.parse(JSON.stringify(S9_FALLBACK_DATA));
        s9Paint((repairList&&repairList.length)?repairList:(S9_FALLBACK_REPAIR||[]));
        console.warn('[S9] Supabase에 '+S9_CATALOG.series+' 카탈로그가 없어 내장 데이터로 표시합니다 — 모델 '+Object.keys(DATA.variants).length+'종');
        return true;
      }catch(e){ console.warn('[S9] 내장 데이터 표시 실패', e); return false; }
    }
    async function s9Boot(retry){
      var token = s9GetToken();
      if(!token || token==='여기에_토큰값_입력'){ s9BootMsg('페이지 설정 오류: 관리자에게 문의하세요. (토큰 미설정)'); return; }
      var pricesP = s9LoadPrices();   // 가격표 서버본(관리자 페이지 저장분) — 카탈로그와 병렬 로드
      s9BootMsg('정비제원 데이터를 불러오는 중...');
      try{
        var res = await fetch(S9_CATALOG.functionUrl, {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ token: token, series: S9_CATALOG.series })
        });
        var payload = await res.json();
        if(!res.ok || payload.error){
          if(res.status === 401){
            throw new Error('접근 권한 오류 — 페이지 내 토큰 설정을 확인하세요.');
          }
          throw new Error(payload.error || ('HTTP '+res.status));
        }
        DATA = payload.data || { generations:[], variants:{} };
        await s9PricesReady(pricesP);
        if(!DATA.generations.length || !Object.keys(DATA.variants||{}).length){
          if(!s9Fallback(payload.repair_labor)) s9BootMsg('등록된 차량 데이터가 없습니다.');
          return;
        }
        s9Paint(payload.repair_labor);
        console.log('[S9] Supabase 카탈로그 로드 OK — 모델 '+Object.keys(DATA.variants).length+'종');
      }catch(err){
        console.warn('[S9] 카탈로그 로드 실패', err);
        await s9PricesReady(pricesP);
        if(s9Fallback(null)) return;
        s9BootMsg('데이터 로드 실패: '+(err && err.message ? err.message : err)+' — 새로고침 후 다시 시도하세요.');
      }
    }
    // ── [AI] 현재 화면 컨텍스트를 AI 모듈에 제공 (선택 차량의 오일/소모품/작업시간 원본 포함) ──
    root.addEventListener('input',function(e){ if(e.target&&e.target.id==='s9VideoQ') s9VideoFilter(e.target.value); });
    root.addEventListener('click',function(e){ var vt=e.target&&e.target.closest&&e.target.closest('[data-vtab]'); if(vt){ e.preventDefault(); e.stopPropagation(); var tb=root.querySelector('.s9-tab[data-t="'+vt.getAttribute('data-vtab')+'"]'); if(tb) tb.click(); return; }
      var vb=e.target&&e.target.closest&&e.target.closest('[data-video]'); if(vb){ e.preventDefault(); e.stopPropagation(); s9OpenVideo(vb.getAttribute('data-video')); return; } var pp=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-parts]'); if(pp){ e.preventDefault(); e.stopPropagation(); s9OpenParts(pp.getAttribute('data-parts')); return; } var x=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-extras]'); if(x){ e.preventDefault(); e.stopPropagation(); s9OpenExtras(x.getAttribute('data-extras')); return; } var a=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-doc]'); if(a){ e.preventDefault(); e.stopPropagation(); s9OpenDoc(a.getAttribute('data-doc'), a.getAttribute('data-doc-ttl')||''); } }, true);   // 캡처 단계: 행 클릭 처리보다 먼저
    window.S9_AI_GET_CTX = function(){
      try{
        var c = { series:'BMW i3' };
        if(state.gen){ var g=genOf(state.gen); if(g) c.generation=(g.codes||'')+(g.year_label?(' ('+g.year_label+')'):''); }
        if(state.view==='detail' && state.vk && DATA.variants[state.vk]){
          var v=DATA.variants[state.vk];
          c.model='BMW '+s9Model(v.model_type||''); c.engine_code=v.engine_code||''; c.fuel=v.fuel||''; c.model_year=v.model_year||'';
          c.fluids=(v.fluids||[]).map(function(f){ return { system:f.system||'', name:f.fluid_name||'',
            spec:[f.spec,f.viscosity].filter(Boolean).join(' / '),
            capacity:(f.capacity!=null?(f.capacity+' '+(f.unit||'')).trim():''), note:f.service_note||'' }; });
          c.consumables=(v.consumables||[]).slice(0,60).map(function(x){ return { category:x.part_category||'', name:x.part_name||'', part_no:x.oem_part_no||'' }; });
          c._labor=v.labor||[];
        }
        return c;
      }catch(e){ return { series:'BMW i3' }; }
    };
    s9Boot();
  })();

  /* ============================================================
   * 7시리즈 공통 수정요청 모듈 (Formspree → mailto 폴백)
   *  · s9FixBtn : 오일·용량 탭 (연필 아이콘) — 용량/유종·스펙/기타
   *  · s9TimeBtn: 작업시간·클리닝 탭 (시계 아이콘) — 정확함/너무 김/너무 짧음
   * ============================================================ */
  (function(){
    function esc0(s){ return (''+s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    var GOLD='#8a6d2f';
    var EVOFF='flex:1;padding:9px 0;border:1px solid #d7dee2;border-radius:7px;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var EVON='flex:1;padding:9px 0;border:1px solid '+GOLD+';border-radius:7px;background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var SENDST='padding:9px 18px;border-radius:7px;border:1px solid '+GOLD+';background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CANCELST='padding:9px 18px;border-radius:7px;border:1px solid #d7dee2;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var S9_REQ_EMAIL='bae6461@naver.com';
    var S9_FORMSPREE='https://formspree.io/f/xjgqrvln';
    var freq={model:'',sys:'',fl:'',spec:'',cap:'',typeSel:null}, fov, fSendOk=false;
    function fToast(){
      var t=document.getElementById('s9treqtoast');
      if(!t){ t=document.createElement('div'); t.id='s9treqtoast'; t.className='s9-treq-toast'; document.body.appendChild(t); }
      t.textContent='\u2713 \uc218\uc815\uc694\uccad\uc774 \uc811\uc218\ub418\uc5c8\uc2b5\ub2c8\ub2e4. \uac10\uc0ac\ud569\ub2c8\ub2e4.';
      t.classList.add('show'); clearTimeout(t._tm); t._tm=setTimeout(function(){t.classList.remove('show');},2600);
    }
    function buildModal(){
      fov=document.createElement('div'); fov.className='s9-treq-ov';
      fov.innerHTML='<div class="s9-treq-modal"><div class="h">\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad</div>'
        +'<div class="sub" id="s9fctx"></div><div class="bd">'
        +'<label>\uc5b4\ub5a4 \uc815\ubcf4\uac00 \uc798\ubabb\ub410\ub098\uc694?</label>'
        +'<div class="s9-treq-eval" id="s9ftype">'
        +'<button type="button" data-v="\uc6a9\ub7c9 \uc624\ub958" style="'+EVOFF+'">\uc6a9\ub7c9 \uc624\ub958</button>'
        +'<button type="button" data-v="\uc720\uc885\u00b7\uc2a4\ud399 \uc624\ub958" style="'+EVOFF+'">\uc720\uc885\u00b7\uc2a4\ud399 \uc624\ub958</button>'
        +'<button type="button" data-v="\uae30\ud0c0" style="'+EVOFF+'">\uae30\ud0c0</button></div>'
        +'<label>\uc62c\ubc14\ub978 \uac12 (\uc120\ud0dd)</label>'
        +'<input id="s9fval" type="text" placeholder="\uc608: 6.5L \ub610\ub294 LL-04 5W-30" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid #d7dee2;border-radius:7px;font-family:inherit;font-size:14px;outline:none;margin-bottom:16px">'
        +'<label>\ucf54\uba58\ud2b8 (\uc120\ud0dd)</label><textarea id="s9fcmt" placeholder="\ucd94\uac00\ub85c \uc804\ub2ec\ud560 \ub0b4\uc6a9\uc774 \uc788\uc73c\uba74 \uc801\uc5b4\uc8fc\uc138\uc694"></textarea>'
        +'</div><div class="s9-treq-f">'
        +'<button type="button" id="s9fsend" style="'+SENDST+';opacity:.5;cursor:not-allowed">\uc804\uc1a1</button>'
        +'<button type="button" id="s9fcancel" style="'+CANCELST+'">\ucde8\uc18c</button></div></div>';
      document.body.appendChild(fov);
      var close=function(){ fov.classList.remove('on'); };
      fov.addEventListener('click',function(e){ if(e.target===fov) close(); });
      fov.querySelector('#s9fcancel').onclick=close;
      var val=fov.querySelector('#s9fval'), send=fov.querySelector('#s9fsend');
      function setSend(ok){ fSendOk=ok; send.setAttribute('style', SENDST+';opacity:'+(ok?'1':'.5')+';cursor:'+(ok?'pointer':'not-allowed')); }
      function upd(){ setSend(!!(freq.typeSel || val.value.trim())); }
      var tb=fov.querySelectorAll('#s9ftype button');
      tb.forEach(function(b){ b.onclick=function(){ var on=freq.typeSel===b.dataset.v; tb.forEach(function(x){x.setAttribute('style',EVOFF);}); if(!on){ b.setAttribute('style',EVON); freq.typeSel=b.dataset.v; } else freq.typeSel=null; upd(); }; });
      val.addEventListener('input',upd);
      send.onclick=function(){
        if(!fSendOk) return;
        var cmt=fov.querySelector('#s9fcmt').value.trim();
        var subj='[\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad] '+freq.model+' - '+freq.sys;
        var body='\u25a0 \uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad\n\n\ubaa8\ub378: '+freq.model+'\n\uc2dc\uc2a4\ud15c: '+freq.sys+'\n\uc720\uc885: '+(freq.fl||'-')+'\n\ud604\uc7ac \uac12: '+(freq.spec||'-')+(freq.cap?(' / '+freq.cap):'')+'\n\uc624\ub958 \uc720\ud615: '+(freq.typeSel||'-')+'\n\uc62c\ubc14\ub978 \uac12: '+(val.value.trim()||'-')+'\n\ucf54\uba58\ud2b8: '+(cmt||'-')+'\n\n\u2014 s9a.co.kr \uc815\ube44\uc81c\uc6d0 \ud398\uc774\uc9c0\uc5d0\uc11c \uc790\ub3d9 \uc791\uc131\ub428';
        fetch(S9_FORMSPREE,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
          _subject:subj, '\uc720\ud615':'\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad', '\ubaa8\ub378':freq.model, '\uc2dc\uc2a4\ud15c':freq.sys, '\uc720\uc885':(freq.fl||'-'),
          '\ud604\uc7ac\uac12':((freq.spec||'-')+(freq.cap?(' / '+freq.cap):'')), '\uc624\ub958\uc720\ud615':(freq.typeSel||'-'),
          '\uc62c\ubc14\ub978\uac12':(val.value.trim()||'-'), '\ucf54\uba58\ud2b8':(cmt||'-'), '\ucd9c\ucc98':'s9a.co.kr i3 \uc815\ube44\uc81c\uc6d0'
        })}).then(function(r){ if(r.ok){ close(); fToast(); } else { throw 0; } })
          .catch(function(){ window.location.href='mailto:'+S9_REQ_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); close(); });
      };
      fov._reset=function(){ tb.forEach(function(x){x.setAttribute('style',EVOFF);}); val.value=''; fov.querySelector('#s9fcmt').value=''; setSend(false); };
    }
    function openFreq(b){
      if(!fov) buildModal();
      freq.model=b.getAttribute('data-model')||''; freq.sys=b.getAttribute('data-sys')||'';
      freq.fl=b.getAttribute('data-fl')||''; freq.spec=b.getAttribute('data-spec')||'';
      freq.cap=b.getAttribute('data-cap')||''; freq.typeSel=null;
      fov.querySelector('#s9fctx').innerHTML='<b>'+esc0(freq.model)+'</b><br><b>'+esc0(freq.sys)+'</b>'+(freq.fl?(' \u00b7 '+esc0(freq.fl)):'')+(freq.spec?('<br>\ud604\uc7ac: '+esc0(freq.spec)):'')+(freq.cap?(' \u00b7 '+esc0(freq.cap)):'');
      fov._reset();
      fov.classList.add('on');
    }
    var PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    window.s9FixBtn=function(vk,model,sys,fl,spec,cap){
      return '<button type="button" class="s9-freq" title="\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad"'
        +' data-model="'+esc0(model)+'" data-sys="'+esc0(sys)+'" data-fl="'+esc0(fl)+'" data-spec="'+esc0(spec)+'" data-cap="'+esc0(cap)+'">'+PEN+'</button>';
    };
    document.addEventListener('click', function(e){
      var b=e.target&&e.target.closest?e.target.closest('.s9-freq'):null;
      if(b){ e.stopPropagation(); openFreq(b); }
    });
  })();

  (function(){
    var S9_REQ_EMAIL = 'bae6461@naver.com';
    var S9_FORMSPREE = 'https://formspree.io/f/xjgqrvln';
    var S9_REQ_FN = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-request'; // Supabase 접수(승인 대시보드 연동)
    var S9_REQ_TOKEN = (window.__s9Token ? window.__s9Token() : "");
    var S9_REQ_SERIES = 'bmw_i3';
    function esc(s){return (s==null?'':String(s)).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
    var GOLD='#8a6d2f';
    var EVOFF='flex:1;padding:9px 0;border:1px solid #d7dee2;border-radius:7px;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var EVON ='flex:1;padding:9px 0;border:1px solid '+GOLD+';border-radius:7px;background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var SENDST='padding:9px 18px;border-radius:7px;border:1px solid '+GOLD+';background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CANCELST='padding:9px 18px;border-radius:7px;border:1px solid #d7dee2;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CLK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    window.s9TimeBtn=function(model,engine,gen,cat,job,time){
      return '<button type="button" class="s9-treq" title="\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad"'
        +' data-model="'+esc(model)+'" data-engine="'+esc(engine)+'" data-gen="'+esc(gen)+'"'
        +' data-cat="'+esc(cat)+'" data-job="'+esc(job)+'" data-time="'+esc(time)+'">'+CLK+'</button>';
    };
    var ov, sendOk=false, cur={};
    function toast(msg){
      var t=document.getElementById('s9treqtoast');
      if(!t){ t=document.createElement('div'); t.id='s9treqtoast'; t.className='s9-treq-toast'; document.body.appendChild(t); }
      t.textContent=msg; t.classList.add('show'); clearTimeout(t._tm); t._tm=setTimeout(function(){t.classList.remove('show');},2600);
    }
    function build(){
      ov=document.createElement('div'); ov.className='s9-treq-ov'; ov.style.display='none';
      ov.innerHTML='<div class="s9-treq-modal"><div class="h">\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad</div>'
        +'<div class="sub" id="s9tctx"></div><div class="bd">'
        +'<label>\ud45c\uc2dc\ub41c \uc2dc\uac04\uc740\u2026</label>'
        +'<div class="s9-treq-eval" id="s9teval">'
        +'<button type="button" data-v="\uc815\ud655\ud568" style="'+EVOFF+'">\uc815\ud655\ud568</button>'
        +'<button type="button" data-v="\ub108\ubb34 \uae40" style="'+EVOFF+'">\ub108\ubb34 \uae40</button>'
        +'<button type="button" data-v="\ub108\ubb34 \uc9e7\uc74c" style="'+EVOFF+'">\ub108\ubb34 \uc9e7\uc74c</button></div>'
        +'<label>\uc815\ud655\ud55c \uc2dc\uac04 (\uc120\ud0dd)</label>'
        +'<div class="s9-treq-hr"><input type="number" id="s9thr" step="0.1" min="0" placeholder="#"><span>\uc2dc\uac04(h)</span></div>'
        +'<label>\ucf54\uba58\ud2b8 (\uc120\ud0dd)</label><textarea id="s9tcmt" placeholder="\ucd94\uac00\ub85c \uc804\ub2ec\ud560 \ub0b4\uc6a9\uc774 \uc788\uc73c\uba74 \uc801\uc5b4\uc8fc\uc138\uc694"></textarea>'
        +'</div><div class="s9-treq-f">'
        +'<button type="button" id="s9tsend" style="'+SENDST+';opacity:.5;cursor:not-allowed">\uc804\uc1a1</button>'
        +'<button type="button" id="s9tcancel" style="'+CANCELST+'">\ucde8\uc18c</button></div></div>';
      document.body.appendChild(ov);
      var close=function(){ ov.style.display='none'; };
      ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
      ov.querySelector('#s9tcancel').onclick=close;
      var hr=ov.querySelector('#s9thr'), send=ov.querySelector('#s9tsend');
      var setSend=function(ok){ sendOk=ok; send.setAttribute('style', SENDST+';opacity:'+(ok?'1':'.5')+';cursor:'+(ok?'pointer':'not-allowed')); };
      var upd=function(){ setSend(!!(cur.evalSel || (hr.value!=='' && parseFloat(hr.value)>=0))); };
      var tb=ov.querySelectorAll('#s9teval button');
      tb.forEach(function(b){ b.onclick=function(){ var on=cur.evalSel===b.dataset.v; tb.forEach(function(x){x.setAttribute('style',EVOFF);}); if(!on){ b.setAttribute('style',EVON); cur.evalSel=b.dataset.v; } else cur.evalSel=null; upd(); }; });
      hr.addEventListener('input',upd);
      send.onclick=function(){
        if(!sendOk) return;
        var cmt=ov.querySelector('#s9tcmt').value.trim();
        var modelTxt=cur.model+(cur.engine?(' ('+cur.engine+(cur.gen?(', '+cur.gen):'')+')'):'');
        var subj='[\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad] '+cur.model+' - '+cur.job;
        var body='\u25a0 \uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad\n\n\ubaa8\ub378: '+modelTxt+'\n\uc791\uc5c5\ubd84\ub958: '+(cur.cat||'-')+'\n\uc791\uc5c5\uba85: '+cur.job+'\n\ud604\uc7ac \ud45c\uc900\uc2dc\uac04: '+(cur.time!==''?cur.time+'h':'-')+'\n\ud3c9\uac00: '+(cur.evalSel||'-')+'\n\uc81c\uc548 \uc2dc\uac04: '+(hr.value!==''?hr.value+'h':'-')+'\n\ucf54\uba58\ud2b8: '+(cmt||'-')+'\n\n\u2014 s9a.co.kr \uc815\ube44\uc81c\uc6d0 \ud398\uc774\uc9c0\uc5d0\uc11c \uc790\ub3d9 \uc791\uc131\ub428';
        var ok=function(){ close(); toast('\u2713 \ubcc0\uacbd\uc694\uccad\uc774 \uc811\uc218\ub418\uc5c8\uc2b5\ub2c8\ub2e4. \uac10\uc0ac\ud569\ub2c8\ub2e4.'); };
        var viaFormspree=function(){
          fetch(S9_FORMSPREE,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
            _subject:subj, '\uc720\ud615':'\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad', '\ubaa8\ub378':modelTxt, '\uc791\uc5c5\ubd84\ub958':(cur.cat||'-'), '\uc791\uc5c5\uba85':cur.job,
            '\ud604\uc7ac\ud45c\uc900\uc2dc\uac04':(cur.time!==''?cur.time+'h':'-'), '\ud3c9\uac00':(cur.evalSel||'-'),
            '\uc81c\uc548\uc2dc\uac04':(hr.value!==''?hr.value+'h':'-'), '\ucf54\uba58\ud2b8':(cmt||'-'), '\ucd9c\ucc98':'s9a.co.kr i3 \uc815\ube44\uc81c\uc6d0'
          })}).then(function(r){ if(r.ok){ ok(); } else { throw 0; } })
            .catch(function(){ window.location.href='mailto:'+S9_REQ_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); close(); });
        };
        // 1\ucc28: Supabase \uc811\uc218 (\uc2b9\uc778 \ub300\uc2dc\ubcf4\ub4dc \uc5f0\ub3d9) \u2192 \uc2e4\ud328 \uc2dc Formspree \u2192 mailto
        fetch(S9_REQ_FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
          action:'submit', token:S9_REQ_TOKEN, series:S9_REQ_SERIES,
          generation_key:(cur.gen||''), model:modelTxt, category:(cur.cat||''), work_name:cur.job,
          current_hours:(cur.time!==''?cur.time:null), proposed_hours:(hr.value!==''?hr.value:null),
          evaluation:(cur.evalSel||''), comment:(cmt||'')
        })}).then(function(r){ if(r.ok){ ok(); } else { throw 0; } })
          .catch(viaFormspree);
      };
      ov._reset=function(){ tb.forEach(function(x){x.setAttribute('style',EVOFF);}); hr.value=''; ov.querySelector('#s9tcmt').value=''; setSend(false); };
    }
    function open(ds){
      if(!ov) build();
      cur={ model:ds.model||'', engine:ds.engine||'', gen:ds.gen||'', cat:ds.cat||'', job:ds.job||'', time:ds.time||'', evalSel:null };
      ov.querySelector('#s9tctx').innerHTML=(cur.model?'<b>'+esc(cur.model)+'</b>'+(cur.engine?(' \u00b7 '+esc(cur.engine)):'')+'<br>':'')
        +'\uc791\uc5c5: <b>'+esc(cur.job)+'</b> \u00b7 \ud604\uc7ac \ud45c\uc900\uc2dc\uac04 <b>'+(cur.time!==''?esc(cur.time)+'h':'-')+'</b>';
      ov._reset();
      ov.style.display='flex';
    }
    document.addEventListener('click',function(e){
      var b=e.target&&e.target.closest?e.target.closest('.s9-treq'):null;
      if(b){ e.stopPropagation(); open(b.dataset); }
    });
  })();

  /* ============================================================
   * S9 AI 정비 어시스턴트 — 플로팅 버튼 + 채팅 패널
   * · 데이터: Supabase Edge Function `ai-search` (회원 토큰 필수)
   * · 컨텍스트: window.S9_AI_GET_CTX() — 현재 선택 차량의 제원 자동 첨부
   * · 모달/패널은 document.body 에 부착 (아임웹 transform 이슈 회피)
   * ============================================================ */
  (function(){
    var S9_AI = {
      functionUrl: "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/ai-search",
      series: "bmw_i3",
      // 회원 전용 페이지에만 노출되는 접근 토큰 — S9_AI_TEST_TOKEN 시크릿과 동일하게 유지
      token: (window.__s9Token ? window.__s9Token() : ""),
      maxHistory: 8,          // 서버로 보내는 최근 대화 수 (질문+답변 쌍 기준 4쌍)
      maxLaborMatch: 25       // 질문 키워드로 추린 작업시간 항목 상한
    };
    var hist=[], panel=null, msgsEl=null, inEl=null, sendEl=null, busy=false;
    function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];}); }
    function fmt(s){ // 이스케이프 후 최소 마크다운(굵게/불릿/줄바꿈)만 허용
      var t=esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
      return t.split('\n').map(function(ln){
        var m=ln.match(/^\s*[-·•]\s+(.*)$/); return m?('<span class="li">'+m[1]+'</span>'):ln;
      }).join('<br>').replace(/(<br>)+(<span class="li">)/g,'<br>$2').replace(/(<\/span>)<br>(<span class="li">)/g,'$1$2');
    }
    function ctx(){ try{ return (window.S9_AI_GET_CTX && window.S9_AI_GET_CTX()) || {}; }catch(e){ return {}; } }
    function laborMatches(c,q){
      var L=c._labor||[];
      var toks=String(q||'').toLowerCase().split(/[\s,./()]+/).filter(function(t){return t.length>=2;});
      var out=[];
      if(toks.length){
        for(var i=0;i<L.length && out.length<S9_AI.maxLaborMatch;i++){
          var l=L[i]; var hay=((l.job_category||'')+' '+(l.job_name||'')+' '+(l.related_part_category||'')).toLowerCase();
          for(var j=0;j<toks.length;j++){ if(hay.indexOf(toks[j])>=0){
            out.push({ category:l.job_category||'', job:l.job_name||'', part_no:l.related_part_no||'', hours:(l.labor_time_h!=null?l.labor_time_h:l.hours) }); break; } }
        }
      }
      // 고장수리 서버검색 결과가 있으면 컨텍스트에 포함 (AI 보조)
      var ex=window.S9_AI_EXTRA_LABOR||[];
      for(var k=0;k<ex.length && out.length<S9_AI.maxLaborMatch;k++){
        out.push({ category:ex[k].category||'', job:ex[k].name||ex[k].job||'', part_no:'', hours:(ex[k].hours!=null?ex[k].hours:null) });
      }
      return out;
    }
    function ctxLabel(c){
      if(c.model) return '<b>'+esc(c.model)+'</b>'+(c.engine_code?(' \u00b7 '+esc(c.engine_code)):'')+(c.model_year?(' \u00b7 '+esc(c.model_year)):'');
      if(c.generation) return '<b>BMW i3</b> \u00b7 '+esc(c.generation);
      return '<b>BMW i3</b> \u00b7 \ucc28\ub7c9 \ubbf8\uc120\ud0dd';
    }
    function chipsFor(c){
      return c.model
        ? ['\uc774 \ucc28 \uc5d4\uc9c4\uc624\uc77c \uaddc\uaca9\uacfc \uc6a9\ub7c9 \uc54c\ub824\uc918','\ube0c\ub808\uc774\ud06c \uad00\ub828 \uc791\uc5c5\uc2dc\uac04\uc740?','\uc774 \ucc28\ub7c9 \uc815\ube44 \uc2dc \uc8fc\uc758\uc0ac\ud56d\uc740?']
        : ['i3 120Ah \uac10\uc18d\uae30 \uc624\uc77c \uc6a9\ub7c9\uc740?','94Ah\uc640 120Ah \ucc28\uc774 \uc54c\ub824\uc918','\ucc28\ub7c9\uc744 \uc120\ud0dd\ud558\uba74 \ubb34\uc5c7\uc774 \ub2ec\ub77c\uc838?'];
    }
    function scrollBottom(){ if(msgsEl) msgsEl.scrollTop=msgsEl.scrollHeight; }
    function addMsg(role,html){ var d=document.createElement('div'); d.className='s9-ai-m '+role; d.innerHTML=html; msgsEl.appendChild(d); scrollBottom(); return d; }
    function addTyping(){ var d=document.createElement('div'); d.className='s9-ai-typing'; d.innerHTML='<i></i><i></i><i></i>'; msgsEl.appendChild(d); scrollBottom(); return d; }
    function renderHello(){
      var c=ctx();
      var w=document.createElement('div'); w.className='s9-ai-hello';
      w.innerHTML='<b>S9 AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8</b>\uc785\ub2c8\ub2e4.<br>'
        +(c.model?('\ud604\uc7ac \uc120\ud0dd\ub41c <b>'+esc(c.model)+'</b> \uae30\uc900\uc73c\ub85c \uc624\uc77c \uaddc\uaca9\u00b7\uc6a9\ub7c9, \uc18c\ubaa8\ud488, \ud45c\uc900 \uc791\uc5c5\uc2dc\uac04\uc744 \ubc14\ub85c \ub2f5\ubcc0\ud569\ub2c8\ub2e4.')
                :('\ucc28\ub7c9\uc744 \uc120\ud0dd\ud558\uba74 \ud574\ub2f9 \ubaa8\ub378 \uc81c\uc6d0 \uae30\uc900\uc73c\ub85c \ub354 \uc815\ud655\ud788 \ub2f5\ubcc0\ud569\ub2c8\ub2e4.'));
      msgsEl.appendChild(w);
      var ch=document.createElement('div'); ch.className='s9-ai-chips';
      chipsFor(c).forEach(function(q){ var b=document.createElement('button'); b.type='button'; b.className='s9-ai-chip'; b.textContent=q;
        b.onclick=function(){ inEl.value=q; send(); }; ch.appendChild(b); });
      msgsEl.appendChild(ch);
    }
    function ensurePanel(){
      if(panel) return panel;
      panel=document.createElement('div'); panel.className='s9-ai-panel';
      panel.innerHTML=''
        +'<div class="s9-ai-hd">'
        +  '<div class="s9-ai-eyebrow">S9 \uc815\ube44\uc5f0\uad6c\uc18c</div>'
        +  '<div class="s9-ai-ttl">AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8</div>'
        +  '<div class="s9-ai-ctx" id="s9aiCtx"></div>'
        +  '<button type="button" class="s9-ai-x" aria-label="\ub2eb\uae30">\u00d7</button>'
        +'</div>'
        +'<div class="s9-ai-msgs" id="s9aiMsgs"></div>'
        +'<div class="s9-ai-ft">'
        +  '<div class="s9-ai-inrow">'
        +    '<textarea class="s9-ai-in" rows="1" placeholder="\uc815\ube44 \uad00\ub828 \uc9c8\ubb38\uc744 \uc785\ub825\ud558\uc138\uc694"></textarea>'
        +    '<button type="button" class="s9-ai-send" aria-label="\uc804\uc1a1">\u27a4</button>'
        +  '</div>'
        +  '<div class="s9-ai-note">AI \ub2f5\ubcc0\uc740 \ucc38\uace0\uc6a9\uc785\ub2c8\ub2e4. \uacf5\uc784\u00b7\uac00\uaca9\uc740 \ud398\uc774\uc9c0 \ud45c\uc640 \uac00\uaca9 \ubc84\ud2bc \uae30\uc900\uc774 \uc6b0\uc120\uc785\ub2c8\ub2e4.</div>'
        +'</div>';
      document.body.appendChild(panel);
      msgsEl=panel.querySelector('#s9aiMsgs'); inEl=panel.querySelector('.s9-ai-in'); sendEl=panel.querySelector('.s9-ai-send');
      panel.querySelector('.s9-ai-x').onclick=function(){ panel.classList.remove('on'); };
      sendEl.onclick=send;
      inEl.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send(); } });
      inEl.addEventListener('input',function(){ inEl.style.height='auto'; inEl.style.height=Math.min(inEl.scrollHeight,110)+'px'; });
      renderHello();
      return panel;
    }
    function refreshCtxChip(){ var el=panel&&panel.querySelector('#s9aiCtx'); if(el) el.innerHTML=ctxLabel(ctx()); }
    async function send(){
      if(busy) return;
      var q=(inEl.value||'').trim(); if(!q) return;
      if(q.length>500) q=q.slice(0,500);
      inEl.value=''; inEl.style.height='auto';
      addMsg('user',esc(q));
      hist.push({role:'user',content:q});
      busy=true; sendEl.disabled=true;
      var tip=addTyping();
      try{
        var c=ctx();
        var payload={ token:S9_AI.token, series:S9_AI.series, question:q,
          history: hist.slice(-(S9_AI.maxHistory+1),-1),
          context:{ series:c.series, generation:c.generation||'', model:c.model||'', engine_code:c.engine_code||'',
            fuel:c.fuel||'', model_year:c.model_year||'', fluids:c.fluids||[], consumables:c.consumables||[],
            labor_matches: laborMatches(c,q) } };
        var res=await fetch(S9_AI.functionUrl,{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
        var data=null; try{ data=await res.json(); }catch(e){}
        tip.remove();
        if(res.status===401){ addMsg('err','\uc811\uadfc \uad8c\ud55c \uc624\ub958 \u2014 \ud68c\uc6d0 \uc804\uc6a9 \uae30\ub2a5\uc785\ub2c8\ub2e4. \uad00\ub9ac\uc790\uc5d0\uac8c \ubb38\uc758\ud558\uc138\uc694.'); hist.pop(); return; }
        if(!res.ok || !data || data.error || !data.answer){ throw new Error((data&&data.error)||('HTTP '+res.status)); }
        addMsg('ai',fmt(data.answer));
        hist.push({role:'assistant',content:data.answer});
        if(hist.length>S9_AI.maxHistory*2) hist=hist.slice(-S9_AI.maxHistory*2);
      }catch(err){
        if(tip&&tip.parentNode) tip.remove();
        addMsg('err','\ub2f5\ubcc0\uc744 \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 ('+esc(err&&err.message?err.message:err)+'). \uc7a0\uc2dc \ud6c4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.');
        hist.pop();
      }finally{ busy=false; sendEl.disabled=false; inEl.focus(); }
    }
    // ── 플로팅 버튼 ──
    var fab=document.createElement('button'); fab.type='button'; fab.className='s9-ai-fab'; fab.setAttribute('aria-label','AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8 \uc5f4\uae30');
    fab.innerHTML='AI<span class="sp">\u2726</span>';
    fab.onclick=function(){ var p=ensurePanel(); var on=p.classList.toggle('on'); if(on){ refreshCtxChip(); setTimeout(function(){ inEl&&inEl.focus(); },80); } };
    document.body.appendChild(fab);
    // 외부(고장수리 검색 등)에서 질문을 전달하는 훅
    window.S9_AI_ASK=function(q){ var p=ensurePanel(); if(!p.classList.contains('on')){ p.classList.add('on'); refreshCtxChip(); } setTimeout(function(){ inEl&&inEl.focus(); },80); if(q){ inEl.value=String(q); send(); } };
  })();

  
