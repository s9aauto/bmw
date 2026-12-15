/* S9 이용권 관리자 페이지 (2026-12-15) — 담당자(직원 중 admin·member_manager)만 씀
   아임웹 숨김 페이지의 코드 위젯에 아래 2줄만 두면 됩니다.
     <section id="s9-member-admin"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/member-admin.js"></script>
   하는 일: 담당자 로그인 → 회원 찾기·목록 → 33,000원 이용권 주기(끝나는 날짜) · 기간 바꾸기 · 켜기/끄기 · 임시 비밀번호 다시 정하기 · 변경 기록
   서버: Supabase 함수 s9-member-admin (담당자 권한은 서버가 확인). 비밀번호는 이 화면·서버 어디에도 저장하지 않음. */
(function(){
  'use strict';
  if(window.__s9MemberAdmin) return; window.__s9MemberAdmin=true;
  var SB='https://sdzcpjogqvhqkrbvzoxx.supabase.co';
  var KEY='sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78';
  var FN=SB+'/functions/v1/s9-member-admin';
  var LS='s9_admin_session_v1';
  var root=document.getElementById('s9-member-admin');
  if(!root){ root=document.createElement('section'); root.id='s9-member-admin'; var cs=document.currentScript; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }

  var css=''
  +'#s9-member-admin{font-family:"Pretendard","Noto Sans KR",system-ui,sans-serif;color:#1f2937;max-width:1080px;margin:0 auto;padding:20px 14px;font-size:14px;line-height:1.5}'
  +'#s9-member-admin *{box-sizing:border-box}'
  +'#s9-member-admin h2{font-size:20px;margin:0 0 4px}#s9-member-admin h3{font-size:16px;margin:0 0 10px}'
  +'.s9a-sub{color:#6b7280;font-size:13px;margin:0 0 16px}'
  +'.s9a-card{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;margin:0 0 14px;box-shadow:0 1px 2px rgba(0,0,0,.04)}'
  +'.s9a-row{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}'
  +'.s9a-f{display:flex;flex-direction:column;gap:4px;min-width:150px;flex:1}'
  +'.s9a-f label{font-size:12px;color:#4b5563}'
  +'#s9-member-admin input,#s9-member-admin select{border:1px solid #d1d5db;border-radius:8px;padding:9px 10px;font-size:14px;width:100%;background:#fff}'
  +'.s9a-btn{border:0;border-radius:8px;padding:9px 14px;font-size:14px;cursor:pointer;background:#e5e7eb;color:#111827;white-space:nowrap}'
  +'.s9a-btn.p{background:#16a34a;color:#fff}.s9a-btn.d{background:#fee2e2;color:#b91c1c}.s9a-btn.s{padding:6px 10px;font-size:13px}'
  +'.s9a-btn:disabled{opacity:.5;cursor:default}'
  +'.s9a-msg{margin-top:10px;font-size:13px;border-radius:8px;padding:8px 10px;display:none}'
  +'.s9a-msg.ok{display:block;background:#ecfdf5;color:#065f46}.s9a-msg.er{display:block;background:#fef2f2;color:#991b1b}'
  +'.s9a-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap}'
  +'.s9a-tbl{width:100%;border-collapse:collapse;font-size:13px}'
  +'.s9a-tbl th{text-align:left;color:#6b7280;font-weight:500;border-bottom:1px solid #e5e7eb;padding:8px 6px;white-space:nowrap}'
  +'.s9a-tbl td{border-bottom:1px solid #f3f4f6;padding:8px 6px;vertical-align:top}'
  +'.s9a-tag{display:inline-block;border-radius:999px;padding:2px 8px;font-size:12px}'
  +'.s9a-tag.on{background:#dcfce7;color:#166534}.s9a-tag.off{background:#f3f4f6;color:#6b7280}.s9a-tag.end{background:#fef3c7;color:#92400e}'
  +'.s9a-acts{display:flex;flex-wrap:wrap;gap:4px}'
  +'.s9a-edit{background:#f9fafb;border-radius:8px;padding:10px;margin-top:6px}'
  +'.s9a-scroll{overflow-x:auto}'
  +'.s9a-hint{font-size:12px;color:#6b7280;margin-top:6px}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function load(){ try{ return JSON.parse(localStorage.getItem(LS)||'null'); }catch(e){ return null; } }
  function save(x){ try{ x?localStorage.setItem(LS,JSON.stringify(x)):localStorage.removeItem(LS); }catch(e){} }
  async function auth(path,body){ var r=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}); var j=null; try{ j=await r.json(); }catch(e){} return {ok:r.ok,j:j}; }
  function keep(j){ if(!j||!j.access_token) return false; save({a:j.access_token,r:j.refresh_token,e:Date.now()+((j.expires_in||3600)-60)*1000,m:(j.user&&j.user.email)||''}); return true; }
  async function token(){ var x=load(); if(!x) return ''; if(Date.now()<x.e) return x.a; var r=await auth('token?grant_type=refresh_token',{refresh_token:x.r}); if(r.ok&&keep(r.j)) return load().a; save(null); return ''; }
  async function call(action,data){
    var t=await token(); if(!t){ showLogin('로그인이 만료됐어요. 다시 로그인해 주세요.'); throw new Error('login'); }
    var r=await fetch(FN,{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify(Object.assign({action:action},data||{}))});
    var j={}; try{ j=await r.json(); }catch(e){}
    if(r.status===401){ save(null); showLogin(j.msg||'다시 로그인해 주세요.'); throw new Error('login'); }
    if(!r.ok) throw new Error(j.msg||('오류 '+r.status));
    return j;
  }
  function ymd(d){ var k=new Date(d.getTime()+9*3600e3); return k.toISOString().slice(0,10); }
  function kst(iso){ if(!iso) return '없음'; return ymd(new Date(iso)); }
  function dt(iso){ var k=new Date(new Date(iso).getTime()+9*3600e3).toISOString(); return k.slice(0,10)+' '+k.slice(11,16); }
  function endOf(d){ return d? d+'T23:59:59+09:00' : null; }
  function plus(months){ var d=new Date(); d.setMonth(d.getMonth()+months); return ymd(d); }
  function msg(el,t,ok){ el.className='s9a-msg '+(ok?'ok':'er'); el.textContent=t; }
  var ACT={grant:'이용권 줌',update:'이용권 바꿈',turn_on:'켬',turn_off:'끔',reset_password:'비밀번호 1234로 정함'};

  function showLogin(note){
    root.innerHTML='<div class="s9a-card" style="max-width:420px;margin:30px auto"><h2>이용권 관리</h2><p class="s9a-sub">담당자 계정으로 로그인해 주세요.</p>'
      +'<div class="s9a-f"><label>이메일</label><input id="s9a-le" type="email" autocomplete="username"></div>'
      +'<div class="s9a-f" style="margin-top:8px"><label>비밀번호</label><input id="s9a-lp" type="password" autocomplete="current-password"></div>'
      +'<button class="s9a-btn p" id="s9a-lb" style="margin-top:12px;width:100%">로그인</button><div class="s9a-msg" id="s9a-lm"></div></div>';
    var m=root.querySelector('#s9a-lm'); if(note) msg(m,note,false);
    async function go(){
      var b=root.querySelector('#s9a-lb'); b.disabled=true;
      var r=await auth('token?grant_type=password',{email:root.querySelector('#s9a-le').value.trim().toLowerCase(),password:root.querySelector('#s9a-lp').value});
      b.disabled=false;
      if(r.ok&&keep(r.j)) start(); else msg(m,'이메일이나 비밀번호가 맞지 않아요.',false);
    }
    root.querySelector('#s9a-lb').onclick=go;
    root.querySelector('#s9a-lp').onkeydown=function(e){ if(e.key==='Enter') go(); };
  }
  async function logout(){ var x=load(); save(null); if(x&&x.a){ try{ await fetch(SB+'/auth/v1/logout',{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+x.a}}); }catch(e){} } showLogin(); }

  var ME=null, ROWS=[];
  async function start(){
    root.innerHTML='<div class="s9a-card">불러오는 중…</div>';
    try{ ME=await call('me'); }catch(e){ if(e.message!=='login') root.innerHTML='<div class="s9a-card">'+esc(e.message)+'</div>'; return; }
    if(!ME.manager){ root.innerHTML='<div class="s9a-card" style="max-width:420px;margin:30px auto"><h3>이용권 담당자만 쓸 수 있어요</h3><p class="s9a-sub">'+esc(ME.email)+' 계정에는 담당자 권한이 없어요. 대표님께 요청해 주세요.</p><button class="s9a-btn" id="s9a-out">로그아웃</button></div>'; root.querySelector('#s9a-out').onclick=logout; return; }
    root.innerHTML=''
      +'<div class="s9a-top"><div><h2>이용권 관리</h2><p class="s9a-sub" style="margin:0">33,000원 회원 이용권을 주고, 늘리고, 끄는 곳이에요. 결제를 확인한 뒤에 주세요.</p></div>'
      +'<div>'+esc(ME.name||ME.email)+' <button class="s9a-btn s" id="s9a-out">로그아웃</button></div></div>'
      +'<div class="s9a-card"><h3>이용권 주기</h3><div class="s9a-row">'
      +'<div class="s9a-f"><label>회원 이메일 (아임웹 아이디와 같게)</label><input id="s9a-ge" type="email"></div>'
      +'<div class="s9a-f"><label>이름</label><input id="s9a-gn"></div>'
      +'<div class="s9a-f" style="max-width:170px"><label>끝나는 날</label><input id="s9a-gd" type="date"></div></div>'
      +'<div class="s9a-row" style="margin-top:8px">'
      +'<div class="s9a-f"><label>메모 (결제일·주문번호 등)</label><input id="s9a-gm"></div>'
      +'<button class="s9a-btn p" id="s9a-gb">이용권 주기</button></div>'
      +'<div class="s9a-hint">새 회원은 임시 비밀번호 1234로 로그인 계정이 만들어져요. 회원이 로그인해서 비밀번호를 바꾸면 구독 자료가 열려요.</div>'
      +'<div class="s9a-msg" id="s9a-gmsg"></div></div>'
      +'<div class="s9a-card"><div class="s9a-row" style="margin-bottom:10px"><h3 style="margin:0;flex:1">회원 목록</h3>'
      +'<div class="s9a-f" style="max-width:260px"><input id="s9a-q" placeholder="이메일·이름으로 찾기"></div><button class="s9a-btn" id="s9a-qb">찾기</button></div>'
      +'<div class="s9a-scroll"><table class="s9a-tbl"><thead><tr><th>회원</th><th>상태</th><th>사용 (오늘 · 이번 달)</th><th>끝나는 날</th><th>메모</th><th></th></tr></thead><tbody id="s9a-tb"></tbody></table></div>'
      +'<div class="s9a-msg" id="s9a-lmsg"></div></div>'
      +'<div class="s9a-card"><h3>변경 기록 <span class="s9a-sub" id="s9a-logfor"></span></h3><div class="s9a-scroll"><table class="s9a-tbl"><thead><tr><th>때</th><th>회원</th><th>한 일</th><th>끝나는 날</th><th>담당자</th></tr></thead><tbody id="s9a-lg"></tbody></table></div></div>';
    root.querySelector('#s9a-out').onclick=logout;
    root.querySelector('#s9a-gd').value=plus(12);
    root.querySelector('#s9a-gb').onclick=grant;
    root.querySelector('#s9a-qb').onclick=list;
    root.querySelector('#s9a-q').onkeydown=function(e){ if(e.key==='Enter') list(); };
    list(); logs();
  }
  async function grant(){
    var m=root.querySelector('#s9a-gmsg'), b=root.querySelector('#s9a-gb');
    var email=root.querySelector('#s9a-ge').value.trim().toLowerCase(), d=root.querySelector('#s9a-gd').value;
    if(!email){ msg(m,'회원 이메일을 넣어 주세요.',false); return; }
    if(!d){ msg(m,'끝나는 날을 골라 주세요.',false); return; }
    b.disabled=true;
    try{
      var r=await call('grant',{email:email,name:root.querySelector('#s9a-gn').value,tier:'basic',expires_at:endOf(d),memo:root.querySelector('#s9a-gm').value});
      msg(m, email+' 님에게 '+d+'까지 이용권을 줬어요. '+(r.login_created?'로그인 계정도 만들었어요. 임시 비밀번호는 1234예요.':'이미 로그인 계정이 있어서, 회원은 쓰던 비밀번호로 로그인하면 돼요.'), true);
      ['#s9a-ge','#s9a-gn','#s9a-gm'].forEach(function(s){ root.querySelector(s).value=''; });
      list(); logs();
    }catch(e){ if(e.message!=='login') msg(m,e.message,false); }
    b.disabled=false;
  }
  function use(u){ u=u||{}; return '차종 '+(u.view_today||0)+'/10 · '+(u.view_month||0)+'/30<br><span style="color:#6b7280;font-size:12px">AI '+(u.ai_today||0)+' · '+(u.ai_month||0)+'회</span>'; }
  function state(r){
    if(!r.active) return '<span class="s9a-tag off">꺼짐</span>';
    if(r.effective==='free') return '<span class="s9a-tag end">기간 끝남</span>';
    return '<span class="s9a-tag on">사용 중</span>';
  }
  async function list(){
    var tb=root.querySelector('#s9a-tb'), m=root.querySelector('#s9a-lmsg'); m.className='s9a-msg';
    tb.innerHTML='<tr><td colspan="6">불러오는 중…</td></tr>';
    try{ ROWS=(await call('list',{q:root.querySelector('#s9a-q').value})).rows||[]; }catch(e){ if(e.message!=='login') tb.innerHTML='<tr><td colspan="6">'+esc(e.message)+'</td></tr>'; return; }
    if(!ROWS.length){ tb.innerHTML='<tr><td colspan="6" style="color:#6b7280">아직 회원이 없어요.</td></tr>'; return; }
    tb.innerHTML=ROWS.map(function(r,i){
      return '<tr><td><b>'+esc(r.name||'(이름 없음)')+'</b><br><span style="color:#6b7280">'+esc(r.email)+'</span>'+(!r.has_login?'<br><span style="color:#b45309;font-size:12px">로그인 계정 없음</span>':(r.must_change?'<br><span style="color:#b45309;font-size:12px">임시 비밀번호(1234) 그대로</span>':''))+'</td>'
        +'<td>'+state(r)+'</td><td style="white-space:nowrap">'+use(r.usage)+'</td><td>'+kst(r.expires_at)+'</td><td style="max-width:200px">'+esc(r.memo||'')+'</td>'
        +'<td><div class="s9a-acts"><button class="s9a-btn s" data-a="ext" data-i="'+i+'">기간 바꾸기</button>'
        +(r.active?'<button class="s9a-btn s d" data-a="off" data-i="'+i+'">끄기</button>':'<button class="s9a-btn s" data-a="on" data-i="'+i+'">켜기</button>')
        +'<button class="s9a-btn s" data-a="pw" data-i="'+i+'">비밀번호</button><button class="s9a-btn s" data-a="log" data-i="'+i+'">기록</button></div><div data-box="'+i+'"></div></td></tr>';
    }).join('');
  }
  root.addEventListener('click', async function(e){
    var b=e.target.closest&&e.target.closest('[data-a]'); if(!b||!root.contains(b)) return;
    var i=+b.getAttribute('data-i'), r=ROWS[i], a=b.getAttribute('data-a'), box=root.querySelector('[data-box="'+i+'"]'); if(!r) return;
    if(a==='log'){ logs(r); return; }
    if(a==='ext'){
      box.innerHTML='<div class="s9a-edit"><div class="s9a-row"><div class="s9a-f" style="min-width:140px"><label>새 끝나는 날</label><input type="date" data-k="d" value="'+(r.expires_at?kst(r.expires_at):plus(12))+'"></div>'
        +'<div class="s9a-f" style="min-width:140px"><label>메모</label><input data-k="m"></div><button class="s9a-btn p s" data-go="ext">저장</button><button class="s9a-btn s" data-go="x">닫기</button></div><div class="s9a-msg"></div></div>'; return; }
    if(a==='pw'){
      box.innerHTML='<div class="s9a-edit"><div class="s9a-row"><button class="s9a-btn p s" data-go="pw">비밀번호를 1234로 되돌리기</button><button class="s9a-btn s" data-go="x">닫기</button></div><div class="s9a-hint">회원이 비밀번호를 잊었을 때만 쓰세요. 회원이 1234로 로그인해서 다시 바꾸기 전까지 구독 자료는 잠겨요.</div><div class="s9a-msg"></div></div>'; return; }
    if(a==='off'||a==='on'){
      box.innerHTML='<div class="s9a-edit"><div class="s9a-row"><div class="s9a-f" style="min-width:180px"><label>'+(a==='off'?'끄는 이유 (메모)':'켜는 이유 (메모)')+'</label><input data-k="m"></div>'
        +'<button class="s9a-btn s '+(a==='off'?'d':'p')+'" data-go="'+a+'">'+(a==='off'?'이용권 끄기':'이용권 켜기')+'</button><button class="s9a-btn s" data-go="x">닫기</button></div><div class="s9a-msg"></div></div>'; return; }
  });
  root.addEventListener('click', async function(e){
    var g=e.target.closest&&e.target.closest('[data-go]'); if(!g||!root.contains(g)) return;
    var box=g.closest('[data-box]'), i=+box.getAttribute('data-box'), r=ROWS[i], go=g.getAttribute('data-go'), m=box.querySelector('.s9a-msg');
    function v(k){ var el=box.querySelector('[data-k="'+k+'"]'); return el?el.value:''; }
    if(go==='x'){ box.innerHTML=''; return; }
    g.disabled=true;
    try{
      if(go==='ext'){ if(!v('d')) throw new Error('날짜를 골라 주세요.'); await call('grant',{email:r.email,name:r.name||'',tier:'basic',expires_at:endOf(v('d')),memo:v('m')||null}); }
      if(go==='off'||go==='on'){ await call('set_active',{member_id:r.id,active:go==='on',memo:v('m')||null}); }
      if(go==='pw'){ await call('reset_password',{member_id:r.id}); box.innerHTML='<div class="s9a-msg ok">비밀번호를 1234로 되돌렸어요. 회원에게 1234로 로그인해서 바꾸라고 알려 주세요.</div>'; list(); logs(); return; }
      list(); logs();
    }catch(err){ if(err.message!=='login'){ msg(m,err.message,false); g.disabled=false; } }
  });
  async function logs(r){
    var tb=root.querySelector('#s9a-lg'); if(!tb) return;
    root.querySelector('#s9a-logfor').textContent=r?('· '+(r.name||r.email)):'· 최근 100건';
    try{ var rows=(await call('log',r?{member_id:r.id}:{})).rows||[]; }catch(e){ return; }
    tb.innerHTML=rows.length?rows.map(function(x){
      var ex=(x.action==='grant'||x.action==='update')?(x.expires_before&&x.action==='update'?kst(x.expires_before)+' → ':'')+kst(x.expires_after):'';
      return '<tr><td style="white-space:nowrap">'+dt(x.at)+'</td><td>'+esc(x.email||'')+'</td><td>'+esc(ACT[x.action]||x.action)+(x.memo_after&&x.action!=='reset_password'?'<br><span style="color:#6b7280">'+esc(x.memo_after)+'</span>':'')+'</td><td>'+ex+'</td><td>'+esc(x.by_name||'')+'</td></tr>';
    }).join(''):'<tr><td colspan="6" style="color:#6b7280">기록이 없어요.</td></tr>';
  }

  if(load()) start(); else showLogin();
})();
