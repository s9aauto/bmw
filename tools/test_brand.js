// jsdom 시험: tools/build_brand.py 가 만든 브랜드 번들(벤츠·랜드로버·포르쉐·폭스바겐 등)이 가짜 서버 응답으로 제대로 뜨는지 확인한다.
//   node tools/test_brand.js <brand> <pages 폴더> [차종 키…]      예) node tools/test_brand.js mb ../benz/pages
// 차종마다 세 가지 방문자로 띄운다.
//   ① 로그인하지 않은 방문자(무료 등급): 무료 정보는 보이고 회원 전용 탭은 잠김, 트러블노트는 제목·증상만
//   ② 정기구독 회원(전체 등급): 작업시간·클리닝까지 열림, 브랜드 규칙(변속기 배지·소모품·제원표·가격표) 확인
//   ③ 열람권 회원: 차종을 열 때 '열람권 1건 사용' 확인 → 사용 후 열림 (첫 차종 키와 --deep 로 지정한 차종만)
// 실제 서버·결제·회원 정보는 쓰지 않는다 (모든 요청은 아래 가짜 응답으로 받음).
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs'); const path = require('path');
const args = process.argv.slice(2).filter(a => a !== '--deep');
const DEEP_ALL = process.argv.includes('--deep');
const BRAND = args[0], PAGES = path.resolve(args[1] || '.'), want = args.slice(2);
if (!BRAND || !args[1]) { console.error('사용: node tools/test_brand.js <brand> <pages 폴더> [키…]'); process.exit(2); }
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'brands', BRAND + '_models.json'), 'utf8'));
const EXPECT = {   // 브랜드별 기대값 · fx = 가짜 응답에 넣는 그 브랜드의 표기(모델명·규격·작업명)
  mb: { short: 'Benz', eyebrow: 'MERCEDES-BENZ', select: '벤츠 차종 선택', selectPath: '/benz_select',
        atBadge: /9G-TRONIC · MB 236\.17/, atBadge2: /AMG SPEEDSHIFT 9G/, brake: '브레이크액 DOT 4+ (MB 331.0)', atPart: 'ATF (MB 236.17) · 9 G-TRONIC',
        diffPart: '리어 디퍼런셜 오일 (MB 239.71)', specRows: ['변속기', '구동방식', '최고출력'], drive4: '사륜구동 (4MATIC)', priceBrand: 'mb',
        oilRe: /MB 229\.52/, leakRe: /교환\/점검|MB 236/, diffBadge: /MB 239\.71/, tcBadge: /MB 236\.15 \/ 236\.17/, recRow: '권장규격 (MB 229.52 5W-30)', transText: '9 G-TRONIC',
        fx: { v1: ['T 220 d 4MATIC', 'OM654 (654.920)', 'Diesel', 1950, '9 G-TRONIC'], v2: ['AMG T 63 S', 'M177 (177.980)', 'Petrol', 3982, 'AMG SPEEDSHIFT MCT 9'], r1: /220 d/, r2: /63 S/,
              oil: ['MB 229.52', '5W-30'], at: 'ATF (MB 236.17)', tc: ['ATF (트랜스퍼 케이스)', 'MB 236.15'], diff: ['75W-85', 'MB 239.71'], coolant: 'MB 325.5', oem: ['A6541801100', 'A0004208700'], engine: 'OM654',
              atJob: '(ATF, 9-Speed Automatic) (MB 236.17) 교환/점검', diffJob: '75W-85 (MB 239.71) 교환/점검 (뒤)', tcJob: '(ATF, Transfer/Automatic) (MB 236.15 / 236.17) 교환/점검' } },
  landrover: { short: 'Land Rover', eyebrow: 'LAND ROVER', select: '랜드로버 차종 선택', selectPath: '/landrover_select',
        atBadge: /ZF 8HP76 · Shell L12108/, atBadge2: /Aisin AWF21/, brake: '브레이크액 DOT 4 (저점도 DOT 4 · JLR 규격)', atPart: 'ATF (Shell L12108) · ZF 8HP76 (8단 자동)',
        diffPart: '리어 디퍼런셜 오일 (STJLR.50.5505)', specRows: ['변속기', '구동방식', '최고출력'], drive4: '사륜구동 (4WD)', priceBrand: 'landrover',
        oilRe: /STJLR\.03\.5006/, leakRe: /교환\/점검|Shell L12108/, diffBadge: /STJLR\.50\.5505/, tcBadge: /WSS-M2C938-A/, recRow: '권장규격 (STJLR.03.5006 0W-20)', transText: 'ZF 8HP76 (8단 자동)',
        fx: { v1: ['T D300 AWD', '306DT (Ingenium)', 'Diesel', 2997, 'ZF 8HP76 (8단 자동)'], v2: ['T P250 SE', 'PT204 (Ingenium)', 'Petrol', 1997, 'Aisin AWF21 (6단 자동)'], r1: /D300/, r2: /P250/,
              oil: ['STJLR.03.5006', '0W-20'], at: 'ATF (Shell L12108)', tc: ['트랜스퍼 케이스 오일', 'WSS-M2C938-A'], diff: ['디퍼런셜 오일', 'STJLR.50.5505'], coolant: 'STJLR.03.5005', oem: ['LR011279', 'LR160437'], engine: '306DT',
              atJob: 'ATF (Shell L12108) 교환/점검', diffJob: '디퍼런셜 오일 (STJLR.50.5505) 교환/점검 (뒤)', tcJob: '트랜스퍼 케이스 오일 (WSS-M2C938-A) 교환/점검' } },
  porsche: { short: 'Porsche', eyebrow: 'PORSCHE', select: '포르쉐 차종 선택', selectPath: '/porsche_select',
        atBadge: /PDK 8단/, atBadge2: /팁트로닉 S 8단/, brake: '브레이크액 DOT 4', atPart: 'ATF (FFL-4) · PDK (8단)',
        diffPart: '리어 디퍼런셜 오일 (75W-90 GL-5)', specRows: ['변속기', '구동방식', '최고출력'], drive4: '사륜구동 (AWD)', priceBrand: 'porsche',
        driveOf: (m) => (m.awd === 'none' ? m.drive : '사륜구동 (AWD)'),   // 가짜 응답에는 트랜스퍼 줄이 있어 박스터·카이맨(전 모델 후륜)만 후륜으로 나와야 함
        oilRe: /Porsche A40/, leakRe: /교환\/점검|FFL-4/, diffBadge: /뒤 디퍼런셜 오일 교환/, tcBadge: /트랜스퍼 케이스 오일 교환/, recRow: '권장규격 (Porsche A40 0W-40)', transText: 'PDK (8단)',
        fx: { v1: ['T Carrera 4S', 'DKK (9A2 Evo)', 'Petrol', 2981, 'PDK (8단)'], v2: ['T Turbo GT', 'MCW.AA', 'Petrol', 3996, 'Tiptronic S (8단 자동)'], r1: /Carrera 4S/, r2: /Turbo GT/,
              oil: ['Porsche A40', '0W-40'], at: 'ATF (FFL-4)', tc: ['트랜스퍼 케이스 오일', 'Shell TF0870'], diff: ['디퍼런셜 오일', '75W-90 GL-5'], coolant: 'G12evo', oem: ['95810722210', '95B698151F'], engine: 'DKK',
              atJob: 'ATF (FFL-4) 교환/점검', diffJob: '디퍼런셜 오일 (75W-90 GL-5) 교환/점검 (뒤)', tcJob: '트랜스퍼 케이스 오일 (Shell TF0870) 교환/점검' } },
  vw: { short: 'VW', eyebrow: 'VOLKSWAGEN', select: '폭스바겐 차종 선택', selectPath: '/vw_select',
        atBadge: /DSG 6단 습식 · DQ250/, atBadge2: /자동 8단 · AL1000/, brake: '브레이크액 DOT 4', atPart: 'DSG 오일 (G 052 182) · Wet 6 DSG (DQ250) (6단 습식 듀얼클러치)',
        diffPart: '리어 디퍼런셜 오일', specRows: ['변속기', '구동방식', '최고출력'], drive4: '사륜구동 (4MOTION)', priceBrand: 'vw',
        driveOf: () => '사륜구동 (4MOTION)',   // 가짜 응답에는 트랜스퍼·앞 디퍼런셜 줄이 있어 두 차종 모두 사륜으로 나와야 함 (전륜 판별은 실제 데이터 비교에서 확인)
        eyebrowOf: (m) => 'VOLKSWAGEN · ' + m.label.toUpperCase() + ' · KR',   // 목록 머리말은 세대 제목에서 뽑은 차명(가짜 응답의 세대 제목 = 차종 라벨)
        titleOf: (m, mt) => 'VW ' + m.label + ' ' + mt,                         // 상세 제목 = 'VW <세대 차명> <모델>'
        oilRe: /VW 507 00/, leakRe: /교환\/점검|DQ250/, diffBadge: /뒤 디퍼런셜 오일 교환/, tcBadge: /Transfer box gear oil/, recRow: '권장규격 (VW 507 00 5W-30)', transText: 'Wet 6 DSG (DQ250) (6단 습식 듀얼클러치)',
        fx: { v1: ['T 2.0 TDI 4Motion', 'DFGA', 'Diesel', 1968, 'Wet 6 DSG (DQ250) (6단 습식 듀얼클러치)'], v2: ['T R-Line 2.0 TSI', 'DKZA', 'Petrol', 1984, '8 Auto (AL1000) (8단 자동)'], r1: /2\.0 TDI 4Motion/, r2: /R-Line 2\.0 TSI/,
              oil: ['VW 507 00', '5W-30'], at: 'DSG 오일 (G 052 182)', tc: ['트랜스퍼 케이스 오일', 'G 052 145'], diff: ['디퍼런셜 오일', 'G 052 145 S2'], coolant: 'G12evo', oem: ['03N115562B', '5Q0698151'], engine: 'DFGA',
              atJob: '6-speed dual clutch gearbox 교환/점검', diffJob: '리어 디퍼런셜 오일 교환/점검', tcJob: 'Transfer box gear oil 교환/점검' } },
}[BRAND];
const FX = EXPECT && EXPECT.fx;
if (!EXPECT) { console.error('이 브랜드의 기대값이 없음: ' + BRAND); process.exit(2); }
const tick = (ms) => new Promise(r => setTimeout(r, ms));

function payload(m, mode, opened) {
  const gk = m.gens[0].key, vk1 = gk + '_t1', vk2 = gk + '_t2', series = m.series;
  const mk = (vk, mt, ec, fuel, cc, at) => {
    const open = mode === 'full' || (mode === 'credit' && opened.has(vk));
    return {
      variant_key: vk, generation_key: gk, model_type: mt, engine_code: ec, fuel, capacity_cc: cc, power: '194HP / 143kW', model_year: '2020 - 현재', engine_type: fuel === 'Electric' ? '88.9kWh · 후륜 모터' : 'I4 Turbo', cylinders: fuel === 'Electric' ? null : 4,
      consumables: [{ part_category: '엔진오일', part_name: '오일필터', oem_part_no: FX.oem[0], aftermarket_part_no: 'OX 1217D', buy_url: '' }, { part_category: '프론트 브레이크', part_name: '브레이크 패드', oem_part_no: FX.oem[1], aftermarket_part_no: '', buy_url: '' }],
      fluids: [
        { system: '엔진오일', fluid_name: '엔진오일', spec: FX.oil[0], viscosity: FX.oil[1], capacity: 6.5, unit: 'L', service_note: '교환 주기 10,000km' },
        { system: '자동변속기 오일', fluid_name: FX.at, spec: at, viscosity: '', capacity: null, unit: 'L', service_note: '용량 미기재' },
        { system: '트랜스퍼 케이스', fluid_name: FX.tc[0], spec: FX.tc[1], viscosity: '', capacity: null, unit: 'L', service_note: '용량 미기재' },
        { system: '디퍼런셜 오일 (뒤)', fluid_name: FX.diff[0], spec: FX.diff[1], viscosity: '', capacity: null, unit: 'L', service_note: '용량 미기재' },
        { system: '디퍼런셜 오일 (앞)', fluid_name: '', spec: '', viscosity: '', capacity: null, unit: 'L', service_note: '자료 없음 (입력 필요)' },
        { system: '냉각수', fluid_name: '냉각수', spec: FX.coolant, viscosity: '', capacity: 9, unit: 'L', service_note: '' },
        { system: '에어컨 냉매', fluid_name: 'R1234yf', spec: '', viscosity: '', capacity: 600, unit: 'g', service_note: '' },
        { system: '배터리 용량', fluid_name: 'AGM', spec: '', viscosity: '', capacity: 80, unit: 'Ah', service_note: '' }],
      ...(open ? {} : { locked: { labor: 6, cleaning: 1 } }),
      labor: open ? [
        { job_category: '엔진오일', job_name: '오일필터 교환/점검', related_part_category: '엔진오일', related_part_no: '', labor_time_h: 0.3, method_url: '' },
        { job_category: '엔진오일', job_name: '에어크리너 교환/점검', related_part_category: '엔진오일', related_part_no: '', labor_time_h: 0.2, method_url: '' },
        { job_category: '자동변속기', job_name: FX.atJob, related_part_category: '자동변속기', related_part_no: '', labor_time_h: 1.5, method_url: '' },
        { job_category: '리어 디퍼런셜', job_name: FX.diffJob, related_part_category: '리어 디퍼런셜', related_part_no: '', labor_time_h: 0.5, method_url: '' },
        { job_category: '트랜스퍼 케이스', job_name: FX.tcJob, related_part_category: '트랜스퍼 케이스', related_part_no: '', labor_time_h: 0.6, method_url: '' },
        { job_category: '프론트 브레이크', job_name: '브레이크 패드 교환/점검', related_part_category: '프론트 브레이크', related_part_no: '', labor_time_h: 0.8, method_url: '' }] : [],
      cleaning: open ? [{ content: '흡기 클리닝', labor_time_h: 2, cost: '', method_url: '' }] : [],
    };
  };
  const variants = { [vk1]: mk(vk1, ...FX.v1), [vk2]: mk(vk2, ...FX.v2) };
  const gens = [{ series, generation_key: gk, title: m.label + ' (T000)', year_label: '2020 – 현재', codes: 'T000 / S000', body_type: 'Sedan', sort_order: 1 }];
  const repair = mode === 'full' ? [{ generation_key: gk, common: [{ category: '엔진', code: '', name: '엔진 마운트 양쪽 교환', wt: 26, minutes: 156, hours: 2.6 }], engines: [{ engine: FX.engine, model: '', special: '', items: [{ category: '엔진', code: '', name: '타이밍 체인 교환', wt: 82, minutes: 492, hours: 8.2 }] }] }] : [];
  return { gens, variants, repair, vk1, vk2, gk };
}
const KI = (gk, open) => [1, 2].map(n => ({ id: 'k' + n, item_key: 'k' + n, generation_key: gk, engine_codes: null, fuel: null, title: n === 1 ? '요소수 경고등 점등' : '에어 서스펜션 내려앉음', fault_codes: n === 1 ? ['P20E800'] : ['C156D00'], symptoms: n === 1 ? '주행 가능 거리 경고가 뜹니다' : '주차 후 차고가 낮아집니다',
  ...(open ? { cause: '원인본문' + n, solution: '해결본문' + n, coding_required: false, note: '비고본문' + n } : { locked: true }) }));

async function boot(m, mode) {
  const js = fs.readFileSync(path.join(PAGES, m.key + '.js'), 'utf8');
  const dom = new JSDOM(`<!doctype html><html><head></head><body><section id="${m.root}" data-token="TESTTOKEN"></section></body></html>`,
    { url: 'https://s9a.co.kr' + EXPECT.selectPath + '?series=' + m.key, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: new VirtualConsole() });
  const w = dom.window; const errors = []; const calls = []; const opened = new Set(); let bal = 30;
  w.__s9SelectUrl = () => w.location.pathname;   // 로더가 넣어 주는 값
  w.addEventListener('error', e => errors.push('window.error: ' + (e.message || e.error)));
  w.console.error = (...a) => errors.push('console.error: ' + a.map(String).join(' ').slice(0, 200));
  const warns = []; w.console.warn = (...a) => warns.push(a.map(String).join(' ').slice(0, 160)); w.console.log = () => {};
  w.HTMLElement.prototype.scrollIntoView = function () {}; w.scrollTo = () => {}; w.requestAnimationFrame = f => setTimeout(f, 0);
  if (mode === 'credit') w.localStorage.setItem('s9_member_session_v1', JSON.stringify({ a: 'ACCESS', r: 'REFRESH', e: Math.floor(Date.now() / 1000) + 3000, m: 'tester@example.com' }));
  w.fetch = async (url, o) => {
    const u = String(url); let b = {}; try { b = JSON.parse((o && o.body) || '{}'); } catch (e) {}
    calls.push({ u: u.replace(/^https:\/\/[^/]+/, '').replace(/\?.*$/, ''), b });
    const j = (d, st = 200) => ({ ok: st < 400, status: st, url: u, json: async () => d, text: async () => JSON.stringify(d) });
    if (/\/s9_sub/.test(u)) return { ok: false, status: 404, url: 'https://s9a.co.kr/login', text: async () => '', json: async () => ({}) };
    if (/catalog-prices/.test(u)) return mode === 'free' ? j({ error: 'locked' }, 403) : j({ brand: b.brand, version: 1, updated_at: '2026-11-23', note: '', data: { cleaning: { rate: 110000 } } });   // 벤츠 서버 가격표에는 클리닝만 있음
    if (/\/functions\/v1\/catalog$/.test(u)) {
      const P = payload(m, mode, opened);
      if (mode === 'full') return j({ data: { generations: P.gens, variants: P.variants }, repair_labor: P.repair, tier: 'full' });
      if (mode === 'free') return j({ data: { generations: P.gens, variants: P.variants }, repair_labor: [], tier: 'free', locked: { repair_labor: 2 } });
      const view = x => ({ credit: true, ok: false, opened: false, charged: false, need_confirm: false, reached: null, balance: bal, day_used: opened.size, day_limit: 10, month_used: 0, month_limit: 0, valid_until: '2027-01-21', expired: false, days_left: 24, ...x });
      const res = v => j({ data: { generations: P.gens, variants: payload(m, mode, opened).variants }, repair_labor: [], tier: 'basic', member: { status: 'active', expires_at: null }, view_mode: 'per_variant', view: v });
      if (!b.variant_key) return res(view({}));
      if (opened.has(b.variant_key)) return res(view({ ok: true, opened: true }));
      if (!b.use) return res(view({ need_confirm: true }));
      opened.add(b.variant_key); bal--; return res(view({ ok: true, opened: true, charged: true, balance: bal }));
    }
    if (/known-issues/.test(u)) { const P = payload(m, mode, opened); return j({ items: KI(P.gk, mode === 'full' || (mode === 'credit' && b.variant_key && opened.has(b.variant_key))) }); }
    if (/method-docs/.test(u)) return j({ items: [], synonyms: [] });
    if (/labor-search/.test(u)) return j({ items: [], count: 0, truncated: false, fallback: null });
    if (/labor-summary/.test(u)) return j({ ok: false }, 403);
    if (/my-status/.test(u)) return j({ ok: true, tiles: {}, siblings: [], requests: {}, recent: [], mine_locked: mode === 'free' });
    if (/s9-pay/.test(u)) return j({ ready: false });
    return j({ error: 'unmocked ' + u }, 404);
  };
  try { w.eval(js); } catch (e) { errors.push('eval: ' + e.message); }
  await tick(380);
  return { w, d: w.document, root: w.document.getElementById(m.root), errors, warns, calls, js, P: payload(m, mode, opened) };
}
const tabOf = (root, k) => [...root.querySelectorAll('#s9Tabs .s9-tab')].find(t => t.dataset.t === k);
const panel = (root, k) => root.querySelector(`.s9-panel[data-p='${k}']`);
const txt = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

async function runModel(m, deep) {
  const notes = []; const fail = s => notes.push(s); let checks = 0; const ok = (c, s) => { checks++; if (!c) fail(s); };
  // ① 로그인하지 않은 방문자
  { const { d, root, errors, warns, calls, js } = await boot(m, 'free');
    ok(!!root && root.classList.contains('s9-' + BRAND + '-page'), '루트 없음/클래스 이상');
    ok(!/BMW|bmw_|xDrive|ISTA/.test(js.split('\n').slice(4).filter(l => !/^\s*(\/\/|\*)/.test(l)).map(l => l.replace(/\s\/\/ .*$/, '')).join('\n')), '번들 코드에 BMW 전용 문구가 남음');
    const gens = root.querySelectorAll('#s9GenList .s9-gen-btn');
    ok(gens.length === 1, '세대 목록 ' + gens.length + '개 (' + txt(root).slice(0, 100) + ')');
    ok(txt(root.querySelector('#s9Eyebrow')) === (EXPECT.eyebrowOf ? EXPECT.eyebrowOf(m) : m.html_eyebrow), 'eyebrow(목록): ' + txt(root.querySelector('#s9Eyebrow')));
    ok(txt(root.querySelector('#s9Title')) === EXPECT.short + ' ' + m.label + ' (T000)', '제목(목록): ' + txt(root.querySelector('#s9Title')));
    const sel = root.querySelector('#s9Actions a'); ok(sel && txt(sel) === EXPECT.select && sel.getAttribute('href') === EXPECT.selectPath, '차종 선택 버튼: ' + (sel ? txt(sel) + ' → ' + sel.getAttribute('href') : '없음'));
    const hero = root.querySelector('#s9HeroImage'); ok(hero && hero.getAttribute('src') === (m.gens[0].img || m.placeholder_img || DATA.placeholder_img), '대표 이미지가 세대 값과 다름');
    ok(!/BMW/.test(txt(d.body)), '화면에 BMW 글자: ' + (txt(d.body).match(/.{0,30}BMW.{0,30}/) || [''])[0]);
    const row = root.querySelector('tr.s9-clickable'); ok(!!row, '차종 행 없음');
    if (row) { row.click(); await tick(200);
      { const T = (mt) => (EXPECT.titleOf ? EXPECT.titleOf(m, mt) : EXPECT.short + ' ' + mt); ok(txt(root.querySelector('#s9Title')) === T(FX.v2[0]) || txt(root.querySelector('#s9Title')) === T(FX.v1[0]), '제목(상세): ' + txt(root.querySelector('#s9Title'))); }
      ok(new RegExp('^' + EXPECT.eyebrow + ' · ' + m.label.toUpperCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' T000 / S000 · KR$').test(txt(root.querySelector('#s9Eyebrow'))), 'eyebrow(상세): ' + txt(root.querySelector('#s9Eyebrow')));
      for (const k of ['labor', 'cleaning']) ok(tabOf(root, k) && tabOf(root, k).querySelector('.s9-lockc'), k + ' 탭에 자물쇠 없음');
      ok(tabOf(root, 'issues') && !tabOf(root, 'issues').querySelector('.s9-lockc'), '트러블노트 탭이 잠겨 있음');
      tabOf(root, 'labor').click(); await tick(60);
      const lp = panel(root, 'labor'); ok(lp && lp.querySelector('button.s9-sub-lock') && !EXPECT.leakRe.test(txt(lp)), '작업시간 탭: 잠금 안내가 없거나 내용이 보임');
      if (lp && lp.querySelector('button.s9-sub-lock')) { lp.querySelector('button.s9-sub-lock').click(); await tick(80); const ov = d.querySelector('.s9-sub-ov'); ok(ov && ov.classList.contains('on') && /회원 전용/.test(txt(ov)) && !!ov.querySelector('a[href*="idx=440"]'), '구독 안내 창이 안 열리거나 결제 주소 없음'); d.dispatchEvent(new d.defaultView.KeyboardEvent('keydown', { key: 'Escape' })); await tick(60); }
      tabOf(root, 'issues').click(); await tick(60);
      const ip = panel(root, 'issues'); ok(ip && ip.querySelectorAll('.s9-ki-card').length === 2 && /요소수 경고등 점등/.test(txt(ip)) && !/원인본문|해결본문/.test(txt(ip)) && ip.querySelectorAll('.s9-ki-lockrow').length === 2, '트러블노트: 제목·증상 2건 + 안내 줄이 아님 (' + txt(ip).slice(0, 90) + ')');
      tabOf(root, 'fluids').click(); await tick(60);
      ok(EXPECT.oilRe.test(txt(panel(root, 'fluids'))), '오일·용량(무료 정보)이 안 보임');
      tabOf(root, 'spec').click(); await tick(60);
      const sp = txt(panel(root, 'spec')); for (const r of EXPECT.specRows) ok(sp.includes(r), '제원표에 ' + r + ' 줄 없음');
    }
    ok(!calls.some(c => /\/catalog$/.test(c.u) && c.b.variant_key), '비회원인데 차종 열기 요청을 보냄');
    ok(!warns.some(x => /가격표|보정 실패|소모품 추가 실패|정규화 실패/.test(x)), '경고: ' + warns.filter(x => /가격표|실패/.test(x)).join(' | '));
    ok(errors.length === 0, '오류(비회원): ' + errors.slice(0, 2).join(' | '));
  }
  // ② 정기구독 회원
  { const { d, root, errors, warns, calls, P } = await boot(m, 'full');
    const rows = [...root.querySelectorAll('tr.s9-clickable')]; const r1 = rows.find(r => FX.r1.test(txt(r))) || rows[0];
    ok(rows.length === 2, '차종 행 ' + rows.length + '개');
    if (r1) { r1.click(); await tick(220);
      const sp = txt(panel(root, 'spec')); ok(sp.includes(EXPECT.transText) && sp.includes(EXPECT.driveOf ? EXPECT.driveOf(m) : EXPECT.drive4) && sp.includes('194HP'), '제원표 값(변속기·구동방식·출력): ' + sp.slice(0, 160));
      tabOf(root, 'labor').click(); await tick(120);
      const lp = panel(root, 'labor'), lt = txt(lp);
      ok(!lp.querySelector('button.s9-sub-lock'), '구독 회원인데 작업시간 탭이 잠김');
      ok(/자동변속기 오일 교환/.test(lt) && EXPECT.atBadge.test(lt), '변속기 작업명·배지: ' + (lt.match(/.{0,40}자동변속기.{0,60}/) || [lt.slice(0, 120)])[0]);
      ok(/뒤 디퍼런셜 오일 교환/.test(lt) && EXPECT.diffBadge.test(lt) && /트랜스퍼 케이스 오일 교환/.test(lt) && EXPECT.tcBadge.test(lt), '디퍼런셜·트랜스퍼 작업명 줄임/규격 배지');
      ok(/엔진오일 교환/.test(lt) && !/에어크리너 교환\/점검/.test(lt), '엔진오일 작업 묶기');
      ok(lp.querySelectorAll('button.s9-price').length >= 1, '가격표 버튼 없음(엔진오일)');
      const pb = lp.querySelector('button.s9-price'); if (pb) { pb.click(); await tick(80); const pm = d.querySelector('.s9-pm-card'); ok(pm && /엔진오일/.test(txt(pm)) && /7L 기준가/.test(txt(pm)), '가격표 창(엔진오일 6.5L→7L): ' + txt(pm).slice(0, 80)); const x = d.querySelector('.s9-pm.on [data-s9-close], .s9-pm.on .s9-pm-x'); if (x) x.click(); d.dispatchEvent(new d.defaultView.KeyboardEvent('keydown', { key: 'Escape' })); await tick(40); }
      tabOf(root, 'consumables').click(); await tick(80);
      const ct = txt(panel(root, 'consumables'));
      ok(ct.includes(EXPECT.brake) && ct.includes(EXPECT.atPart) && ct.includes(EXPECT.diffPart) && ct.includes(EXPECT.recRow) && !ct.includes('프론트 디퍼런셜 오일'), '소모품 보강: ' + ct.slice(0, 200));
      tabOf(root, 'cleaning').click(); await tick(60); ok(/흡기 클리닝/.test(txt(panel(root, 'cleaning'))), '클리닝 탭 내용 없음');
      tabOf(root, 'issues').click(); await tick(60); ok(/원인본문1/.test(txt(panel(root, 'issues'))) && !root.querySelector('.s9-ki-lockrow'), '트러블노트 원인·해결이 안 보임');
      const st = tabOf(root, 'status'); if (st) { st.click(); await tick(200); ok(calls.some(c => /my-status/.test(c.u) && c.b.series === m.series), '현황 탭이 서버를 부르지 않음'); } else fail('데이터 현황 탭 없음');
      ok(!/BMW/.test(txt(d.body)), '화면에 BMW 글자(구독): ' + (txt(d.body).match(/.{0,30}BMW.{0,30}/) || [''])[0]);
      root.querySelector('#s9BackBtn').click(); await tick(80);
      const r2 = [...root.querySelectorAll('tr.s9-clickable')].find(r => FX.r2.test(txt(r))); if (r2) { r2.click(); await tick(200); tabOf(root, 'labor').click(); await tick(100); ok(EXPECT.atBadge2.test(txt(panel(root, 'labor'))), '둘째 차종 변속기 배지: ' + (txt(panel(root, 'labor')).match(/.{0,30}자동변속기.{0,60}/) || [''])[0]); tabOf(root, 'spec').click(); await tick(40); ok(txt(panel(root, 'spec')).includes(EXPECT.driveOf ? EXPECT.driveOf(m) : m.drive), '구동방식 기본값(' + m.drive + ') 없음'); }
    }
    ok(calls.some(c => /catalog-prices/.test(c.u) && c.b.brand === EXPECT.priceBrand), '가격표를 브랜드 ' + EXPECT.priceBrand + ' 로 부르지 않음');
    ok(calls.filter(c => /\/catalog$/.test(c.u)).every(c => c.b.series === m.series), '카탈로그 시리즈 키가 다름');
    ok(!warns.some(x => /가격표 서버 로드 실패|보정 실패|소모품 추가 실패|정규화 실패|병합 실패/.test(x)), '경고(구독): ' + warns.filter(x => /실패/.test(x)).join(' | '));
    ok(errors.length === 0, '오류(구독): ' + errors.slice(0, 2).join(' | '));
  }
  // ③ 열람권 회원
  if (deep) { const { d, root, errors, calls } = await boot(m, 'credit');
    const row = root.querySelector('tr.s9-clickable'); row.click(); await tick(260);
    tabOf(root, 'labor').click(); await tick(80);
    let lp = panel(root, 'labor'); ok(/열람권 1건을 사용해 이 차종을 엽니다/.test(txt(lp)) && /30건 → 29건/.test(txt(lp)) && /2027\.01\.21/.test(txt(lp)), '열람권 확인 카드: ' + txt(lp).slice(0, 120));
    const useBtn = lp.querySelector('[data-use-vk]'); ok(!!useBtn, '사용 버튼 없음');
    if (useBtn) { useBtn.click(); await tick(300); lp = panel(root, 'labor'); ok(/자동변속기 오일 교환/.test(txt(lp)) && !/열람권 1건을 사용해/.test(txt(lp)), '사용 후 작업시간이 안 열림: ' + txt(lp).slice(0, 100));
      ok(calls.filter(c => /\/catalog$/.test(c.u) && c.b.use === true).length === 1, '차감 요청이 한 번이 아님');
      ok(/열람권\s*29건/.test(txt(d.body)), '회원 줄의 남은 열람권 29건 표시 없음'); }
    ok(errors.length === 0, '오류(열람권): ' + errors.slice(0, 2).join(' | '));
  }
  return { key: m.key, ok: notes.length === 0, notes, checks };
}

(async () => {
  let bad = 0, total = 0; const models = DATA.models.filter(m => !want.length || want.includes(m.key));
  for (let i = 0; i < models.length; i++) {
    const m = models[i]; let r;
    try { r = await runModel(m, DEEP_ALL || i === 0); } catch (e) { r = { key: m.key, ok: false, notes: ['시험 중단: ' + (e && e.stack || e).toString().slice(0, 300)], checks: 0 }; }
    total += r.checks;
    console.log((r.ok ? 'PASS ' : 'FAIL ') + m.key.padEnd(17) + ' ' + String(r.checks).padStart(2) + '항목' + (r.notes.length ? '\n     - ' + r.notes.join('\n     - ') : ''));
    if (!r.ok) bad++;
  }
  console.log('\n' + models.length + '개 차종 · ' + total + '항목 · ' + (bad ? bad + '개 차종 FAIL' : 'ALL PASS')); process.exit(bad ? 1 : 0);
})();
