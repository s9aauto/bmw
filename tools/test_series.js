// jsdom 스모크 테스트: 20개 시리즈 번들이 로드·렌더되는지 (가짜 서버 응답으로) — node tools/test_series.js [키…]
// 확인: 스크립트 오류 없음 · 세대 목록 렌더 · 첫 차종 상세 렌더 · 탭에 '오일·용량'·'작업시간·매뉴얼'·'데이터 현황·내 요청' 포함 · 시리즈 라벨/루트 id 일치
const { JSDOM } = require('jsdom');
const fs = require('fs'); const path = require('path');
const PAGES = path.join(__dirname, '..', 'pages');
const LOADER = fs.readFileSync(path.join(PAGES, 'loader.js'), 'utf8');
const SERIES = [...LOADER.matchAll(/\{ key:'([a-z0-9]+)', n:'([a-z0-9]+)', name:'([^']+)' \}/g)].map(m => ({ key: m[1], n: m[2], name: m[3] }));
const want = process.argv.slice(2);
const tick = (ms) => new Promise(r => setTimeout(r, ms));

function payloadFor(series) {
  const gk = series + '_t01', vk1 = gk + '_320d', vk2 = gk + '_m340i';
  const mk = (vk, mt, ec, fuel, cc, hp) => ({ variant_key: vk, generation_key: gk, model_type: mt, engine_code: ec, fuel, capacity_cc: cc, power: hp + 'HP / ' + Math.round(hp * 0.7457) + 'kW', model_year: '2020–현재', engine_type: '2.0 (' + hp + 'HP)', cylinders: 4,
    consumables: [{ part_category: '엔진오일 필터', part_name: '오일필터', oem_part_no: '11428507683', aftermarket_part_no: 'OX404D', buy_url: '' }, { part_category: '에어컨 필터', part_name: '활성탄 필터', oem_part_no: '64119382886', aftermarket_part_no: '', buy_url: '' }],
    fluids: [{ system: '엔진오일', fluid_name: 'LL-04 5W-30', spec: 'BMW LL-04', viscosity: '5W-30', capacity: 5.25, unit: 'L', service_note: '교환 주기 10,000km' }, { system: '자동변속기오일', fluid_name: 'GA8HP51Z (ATF 3+)', spec: 'ZF GA8HP51Z', viscosity: '', capacity: 9.0, unit: 'L', service_note: '테스트' }],
    labor: [{ job_category: '엔진', job_name: '엔진오일 교환', related_part_category: '엔진오일', related_part_no: '', labor_time_h: 0.5, method_url: '' }, { job_category: '정기점검', job_name: '배터리 교환', related_part_category: '배터리', related_part_no: '', labor_time_h: 0.8, method_url: '' }],
    cleaning: [{ content: '흡기 클리닝', labor_time_h: 2, cost: '', method_url: '' }] });
  return { data: { generations: [{ series, generation_key: gk, title: '테스트 (T01)', year_label: '2020 - 현재', codes: 'T01 / T02', body_type: 'Sedan', sort_order: 1 }], variants: { [vk1]: mk(vk1, '320d', 'B47D20', 'Diesel', 1995, 190), [vk2]: mk(vk2, 'M340i', 'B58B30', 'Petrol', 2998, 374) } },
    repair_labor: [{ generation_key: gk, common: [{ category: '11 엔진', code: '', name: '엔진 마운트 양쪽 교환', wt: 26, minutes: 156, hours: 2.6 }], engines: [{ engine: 'B47', model: '', special: null, items: [{ category: '13 연료공급', code: '', name: '연료필터 교환', wt: 6, minutes: 36, hours: 0.6 }] }] }],
    tier: 'basic', meta: { series, variants: 2, repair_rows: 2 } };
}

async function runOne(s) {
  const js = fs.readFileSync(path.join(PAGES, s.key + '.js'), 'utf8');
  const rootId = 's9-bmw-' + s.n + '-series-page';
  const dom = new JSDOM(`<!doctype html><html><head></head><body><section id="${rootId}" data-token="s9f_test_token"></section></body></html>`,
    { url: 'https://s9a.co.kr/bmw_select?series=' + s.key, runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window; const errors = [];
  w.addEventListener('error', e => errors.push('window.error: ' + (e.message || e.error)));
  w.console.error = (...a) => errors.push('console.error: ' + a.map(String).join(' ').slice(0, 200));
  w.console.warn = () => {}; w.console.log = () => {};
  w.HTMLElement.prototype.scrollIntoView = function () {}; w.scrollTo = () => {};
  w.requestAnimationFrame = (f) => setTimeout(f, 0);
  const series = (js.match(/series: "(bmw_[a-z0-9]+)",/) || [])[1];
  const calls = [];
  w.fetch = async (url, o) => {
    url = String(url); calls.push(url.replace(/^https:\/\/[^/]+/, ''));
    const json = (d, status = 200) => ({ ok: status < 300, status, url, json: async () => d, text: async () => JSON.stringify(d) });
    if (/\/functions\/v1\/catalog(\?|$)/.test(url)) return json(payloadFor(series));
    if (/catalog-prices/.test(url)) return json({ ok: false }, 404);
    if (/known-issues/.test(url)) return json({ items: [] });
    if (/method-docs/.test(url)) return json({ items: [], synonyms: [] });
    if (/labor-search/.test(url)) return json({ items: [], count: 0, fallback: null });
    if (/labor-summary/.test(url)) return json({ ok: false }, 403);
    if (/my-status/.test(url)) return json({ ok: true, tiles: {}, siblings: [], requests: {}, recent: [], mine_locked: true });
    if (/\/s9_sub/.test(url)) return { ok: false, status: 302, url: 'https://s9a.co.kr/login', text: async () => '' };
    return json({ error: 'unmocked ' + url }, 404);
  };
  try { w.eval(js); } catch (e) { errors.push('eval: ' + e.message); }
  await tick(400);
  const root = w.document.getElementById(rootId);
  const res = { key: s.key, errors, ok: true, notes: [] };
  const fail = (m) => { res.ok = false; res.notes.push(m); };
  if (!root) { fail('root 없음'); return res; }
  const gens = root.querySelectorAll('#s9GenList .s9-gen-btn');
  if (!gens.length) fail('세대 목록 비어 있음 (' + root.textContent.replace(/\s+/g, ' ').trim().slice(0, 120) + ')');
  else { gens[0].click(); await tick(150); }
  // 차종 선택
  const vbtn = root.querySelector('tr.s9-clickable, .s9-clickable');
  if (vbtn) { vbtn.click(); await tick(300); } else res.notes.push('차종 버튼을 못 찾음(선택자) — 상세 검사 생략');
  const tabs = [...root.querySelectorAll('.s9-tab')].map(t => t.textContent.trim());
  for (const need of ['오일·용량', '작업시간·매뉴얼', '데이터 현황·내 요청']) if (!tabs.some(t => t.indexOf(need) >= 0)) fail('탭 없음: ' + need + ' (탭: ' + tabs.join('|') + ')');
  if (tabs.some(t => /작업영상/.test(t))) fail('작업영상 탭이 0건인데 보임');
  const eyebrow = root.querySelector('#s9Eyebrow'); if (eyebrow && !/BMW/.test(eyebrow.textContent)) fail('eyebrow 이상: ' + eyebrow.textContent);
  if (/bmw_4\b|s9-bmw-4-series/.test(js) && s.key !== '4series') fail('4시리즈 흔적');
  // 현황 탭 클릭 → my-status 호출
  const st = [...root.querySelectorAll('.s9-tab')].find(t => /데이터 현황/.test(t.textContent)); if (st) { st.click(); await tick(300); if (!calls.some(c => /my-status/.test(c))) fail('현황 탭에서 my-status 미호출'); }
  // 오일·용량 탭: 비고 클램프 클래스
  const fl = [...root.querySelectorAll('.s9-tab')].find(t => /오일·용량/.test(t.textContent)); if (fl) { fl.click(); await tick(150); if (!root.querySelector('.s9-fnote-t')) fail('오일·용량 비고 2줄 클램프 요소 없음'); }
  if (errors.length) res.ok = false;
  return res;
}

(async () => {
  let bad = 0;
  for (const s of SERIES) {
    if (want.length && !want.includes(s.key)) continue;
    const r = await runOne(s);
    console.log((r.ok ? 'PASS ' : 'FAIL ') + s.key.padEnd(8) + (r.notes.length ? ' ' + r.notes.join(' / ') : '') + (r.errors.length ? ' ERR: ' + r.errors.slice(0, 3).join(' | ') : ''));
    if (!r.ok) bad++;
  }
  console.log(bad ? ('\n' + bad + ' FAIL') : '\nALL PASS'); process.exit(bad ? 1 : 0);
})();
