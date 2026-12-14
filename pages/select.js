/* S9 BMW 차종 선택 — 기존 bmw_select 위젯(검색·탭·M 스트라이프·아임웹 이미지) 그대로, 링크만 같은 페이지의 ?series=<key> 로 (2026-12-15)
   loader.js 가 ?series= 없는 주소에서 select.css 와 함께 불러옴. 단독으로도 됨:
     <section id="s9-bmw-page"></section> + select.css + select.js
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/bmw@main/pages/select.js (+ select.css) */
(function () {
  var host = document.getElementById("s9-bmw-page");
  if (!host) { host = document.createElement("section"); host.id = "s9-bmw-page"; var cs = document.currentScript; (cs && cs.parentNode ? cs.parentNode : document.body).insertBefore(host, cs || null); }
  var sel = document.createElement("section"); sel.id = "s9-bmw-model-selector"; sel.innerHTML = "<div class=\"s9-wrap\">\n    <div class=\"s9-head\">\n      <div>\n        <p class=\"s9-eyebrow\"><span class=\"s9-stripe\"></span> BMW LINEUP</p>\n        <h2 class=\"s9-title\">BMW 차종 선택</h2>\n        <p class=\"s9-sub\">\n          차종을 선택하면 해당 BMW 제원·정보 페이지로 이동합니다.\n        </p>\n      </div>\n\n      <div class=\"s9-search-box\">\n        <svg class=\"s9-search-ico\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\">\n          <circle cx=\"11\" cy=\"11\" r=\"7\" stroke=\"currentColor\" stroke-width=\"2\"/>\n          <path d=\"M20 20l-3.2-3.2\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n        </svg>\n        <input class=\"s9-search\" id=\"s9BmwSearch\" type=\"text\" autocomplete=\"off\"\n               aria-label=\"차종 검색\" placeholder=\"차종 검색  예: X5, 3, iX\">\n        <button class=\"s9-clear\" id=\"s9BmwClear\" type=\"button\" aria-label=\"검색어 지우기\">✕</button>\n      </div>\n    </div>\n\n    <div class=\"s9-tabs\" id=\"s9BmwTabs\">\n      <button class=\"s9-tab active\" data-filter=\"all\">전체 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"series\">시리즈 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"x\">X SUV <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"i\">전기 / i <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"z\">Z 로드스터 <span class=\"s9-count\"></span></button>\n    </div>\n\n    <div class=\"s9-resultline\" id=\"s9BmwResult\"></div>\n\n    <div class=\"s9-grid\" id=\"s9BmwGrid\"></div>\n\n    <div class=\"s9-empty\" id=\"s9BmwEmpty\">\n      <p>‘<b id=\"s9BmwEmptyKw\"></b>’에 대한 검색 결과가 없습니다.</p>\n      <button class=\"s9-reset\" id=\"s9BmwReset\" type=\"button\">검색 초기화</button>\n    </div>\n  </div>"; host.innerHTML = ""; host.appendChild(sel);
  var BASE = location.pathname;                                   // 같은 페이지에 ?series= 를 붙여 연다
  function seriesUrl(key) { return BASE + "?series=" + key; }

  /*
    key: loader.js 가 아는 시리즈 키 (pages/<key>.css|js)
    image: 아이엠웹에 업로드한 이미지 링크 (그대로 유지)
  */
  const bmwModels = [
        { name: "1", year: "2004 - 현재", type: "series", body: "hatch", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/375fb437a8041.png", key: "1series" },
        { name: "2", year: "2014 - 현재", type: "series", body: "coupe", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/8040673bcc933.png", key: "2series" },
        { name: "3", year: "1982 - 현재", type: "series", body: "sedan", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/bf0eb0ac7628d.png", key: "3series" },
        { name: "4", year: "2013 - 현재", type: "series", body: "coupe", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/b38e5f66eda02.png", key: "4series" },
        { name: "5", year: "1987 - 현재", type: "series", body: "sedan", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/25d7d3f779864.png", key: "5series" },
        { name: "6", year: "2003 - 현재", type: "series", body: "coupe", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/edf1eb6208a32.png", key: "6series" },
        { name: "7", year: "1986 - 현재", type: "series", body: "sedan", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/effe5f8ce36b0.png", key: "7series" },
        { name: "8", year: "1989 - 현재", type: "series", body: "coupe", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/0e960d2c890b6.png", key: "8series" },
        { name: "X1", year: "2009 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/43feb0a196176.png", key: "x1" },
        { name: "X2", year: "2018 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/c58cc502775ad.png", key: "x2" },
        { name: "X3", year: "2004 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/f6424b72fc1fa.png", key: "x3" },
        { name: "X4", year: "2014 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/168ce45d0cfd9.png", key: "x4" },
        { name: "X5", year: "1999 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/d76a8f89ab447.png", key: "x5" },
        { name: "X6", year: "2008 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/74b437923fc12.png", key: "x6" },
        { name: "X7", year: "2017 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/90302cab0f92a.png", key: "x7" },
        { name: "XM", year: "2022 - 현재", type: "x", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/5ed5312b9ec62.png", key: "xm" },
        { name: "i3", year: "2013 - 2022", type: "i", body: "ev", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/4a9f57f916bf6.png", key: "i3" },
        { name: "i8", year: "2014 - 2020", type: "i", body: "evsport", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/908b300375f11.png", key: "i8" },
        { name: "iX", year: "2021 - 현재", type: "i", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/3552e8c33461a.png", key: "ix" },
        { name: "Z4", year: "2003 - 현재", type: "z", body: "roadster", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/47849474656b4.png", key: "z4" }
    /* 제외: Z1, Z2, Z3, Z8 / 클래식 1500-2000, 1502-2002 / 2 액티브 투어러(2 시리즈 페이지에 포함) */
  ];
const grid = sel.querySelector("#s9BmwGrid");
  const search = sel.querySelector("#s9BmwSearch");
  const clearBtn = sel.querySelector("#s9BmwClear");
  const tabs = sel.querySelectorAll("#s9BmwTabs .s9-tab");
  const empty = sel.querySelector("#s9BmwEmpty");
  const emptyKw = sel.querySelector("#s9BmwEmptyKw");
  const resetBtn = sel.querySelector("#s9BmwReset");
  const resultLine = sel.querySelector("#s9BmwResult");

  let currentFilter = "all";

  function esc(value) {
    return String(value || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function isDiscontinued(year) {
    return !/현재|concept|custom/i.test(year);
  }

  function getTypeLabel(type) {
    if (type === "x") return "SUV";
    if (type === "i") return "EV";
    if (type === "z") return "ROADSTER";
    if (type === "classic") return "CLASSIC";
    return "SERIES";
  }

  function carSvg(body) {
    const common = `
      <circle cx="38" cy="66" r="9" fill="#111827"/>
      <circle cx="104" cy="66" r="9" fill="#111827"/>
      <circle cx="38" cy="66" r="4" fill="#ffffff"/>
      <circle cx="104" cy="66" r="4" fill="#ffffff"/>
      <path d="M23 66H13c-3 0-5-2-5-5v-9c0-3 2-5 5-5h8" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
      <path d="M119 47h8c3 0 5 2 5 5v9c0 3-2 5-5 5h-9" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
    `;
    const shapes = {
      suv: `<path d="M18 47c8-16 22-24 43-24h26c17 0 29 8 37 24" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M24 47h94c8 0 15 7 15 15v4H9v-4c0-8 7-15 15-15z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M51 28v19M84 28v19" stroke="#111827" stroke-width="3"/>`,
      sedan: `<path d="M22 49c10-14 25-21 44-21h14c17 0 29 7 39 21" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M19 49h101c8 0 14 6 14 14v3H8v-3c0-8 5-14 11-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M60 31v18M87 31v18" stroke="#111827" stroke-width="3"/>`,
      coupe: `<path d="M24 51c15-16 33-23 56-21 17 1 31 8 41 21" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M17 51h103c8 0 14 5 14 12v3H8v-3c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M73 32v19" stroke="#111827" stroke-width="3"/>`,
      hatch: `<path d="M24 48c8-15 21-22 39-22h18c18 0 31 8 39 22" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h102c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M55 29v19M82 29v19" stroke="#111827" stroke-width="3"/>`,
      roadster: `<path d="M28 52c14-13 27-18 44-18h12c12 0 23 6 34 18" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M17 52h103c8 0 14 5 14 12v2H8v-2c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M73 36v16" stroke="#111827" stroke-width="3"/>`,
      ev: `<path d="M25 48c9-15 22-22 40-22h16c18 0 31 8 39 22" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h102c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M68 34l-8 14h10l-5 13 15-19H69l6-8z" fill="#111827"/>`,
      evsport: `<path d="M23 52c16-17 35-24 58-22 17 1 30 8 41 22" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M17 52h103c8 0 14 5 14 12v2H8v-2c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M70 36l-7 12h9l-5 12 14-18H70l5-6z" fill="#111827"/>`,
      classic: `<path d="M23 47h96c8 0 14 6 14 14v5H9v-5c0-8 6-14 14-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M35 47V31h50l23 16" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M59 31v16M84 31v16" stroke="#111827" stroke-width="3"/>`,
      mpv: `<path d="M20 48c9-16 22-24 42-24h20c18 0 31 8 40 24" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h103c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M52 28v20M80 28v20" stroke="#111827" stroke-width="3"/>`
    };
    return `<svg viewBox="0 0 142 82" role="img" aria-label="car icon">${shapes[body] || shapes.sedan}${common}</svg>`;
  }

  function renderVehicle(item) {
    if (item.image && item.image.trim() !== "") {
      return `<img class="s9-img" src="${esc(item.image)}" alt="BMW ${esc(item.name)}" loading="lazy" data-body="${esc(item.body)}">`;
    }
    return carSvg(item.body);
  }

  function bindImageFallback() {
    grid.querySelectorAll(".s9-img").forEach(function (img) {
      img.addEventListener("error", function () {
        const body = img.getAttribute("data-body") || "sedan";
        img.parentElement.innerHTML = carSvg(body);
      });
    });
  }

  // 탭별 개수 표시
  function setTabCounts() {
    tabs.forEach(function (tab) {
      const f = tab.getAttribute("data-filter");
      const n = f === "all" ? bmwModels.length : bmwModels.filter(function (m) { return m.type === f; }).length;
      const span = tab.querySelector(".s9-count");
      if (span) span.textContent = n;
    });
  }

  function render() {
    const keyword = search.value.trim().toLowerCase();
    clearBtn.classList.toggle("show", keyword.length > 0);

    const filtered = bmwModels.filter(function (item) {
      const matchFilter = currentFilter === "all" || item.type === currentFilter;
      const matchSearch =
        item.name.toLowerCase().includes(keyword) ||
        item.year.toLowerCase().includes(keyword) ||
        item.type.toLowerCase().includes(keyword) ||
        getTypeLabel(item.type).toLowerCase().includes(keyword);
      return matchFilter && matchSearch;
    });

    grid.innerHTML = filtered.map(function (item, i) {
      const disc = isDiscontinued(item.year);
      return `
        <a class="s9-card" href="${esc(seriesUrl(item.key))}" data-type="${esc(item.type)}" aria-label="BMW ${esc(item.name)} 정보 보기" style="animation-delay:${Math.min(i * 24, 240)}ms">
          <span class="s9-badge${disc ? " disc" : ""}">${esc(getTypeLabel(item.type))}</span>
          <span class="s9-arrow" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <div class="s9-icon">${renderVehicle(item)}</div>
          <div class="s9-model">${esc(item.name)}</div>
          <div class="s9-year">${esc(item.year)}</div>
        </a>`;
    }).join("");

    bindImageFallback();

    const hasResult = filtered.length > 0;
    empty.style.display = hasResult ? "none" : "block";
    if (!hasResult) emptyKw.textContent = search.value.trim() || "(검색어 없음)";

    resultLine.innerHTML = hasResult ? `총 <b>${filtered.length}</b>개 차종` : "";
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      currentFilter = tab.getAttribute("data-filter");
      render();
    });
  });

  search.addEventListener("input", render);

  clearBtn.addEventListener("click", function () {
    search.value = "";
    search.focus();
    render();
  });

  resetBtn.addEventListener("click", function () {
    search.value = "";
    tabs.forEach(function (t) { t.classList.remove("active"); });
    tabs[0].classList.add("active");
    currentFilter = "all";
    render();
    search.focus();
  });

  setTabCounts();
  render();
    
})();
