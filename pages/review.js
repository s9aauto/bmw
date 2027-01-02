/* S9 데이터 검수함 — /s9team 페이지용 (2027-01-02 · 20270102a)
   아임웹 코드 위젯: <section id="s9-review"></section> + review-loader.js (버전표 key=review → 이 파일과 review.css 를 커밋 고정 주소로 받음)
   · 회원이 제안한 작업시간·AI 어시스턴트 질문 중 등록값이 없던 것을 카드로 보여 주고, 검수 직원이 [등록]/[불필요]/[보류]로 처리
   · 로그인: S9 회원 로그인(4series 페이지와 같은 계정·같은 저장 키) → 서버(review 함수)가 직원(role staff/admin)인지 확인
   · 등록을 누르면 그 자리에서 고장수리 작업시간 표에 들어가고, 회원 제안이면 제안자에게 열람권 1건이 지급됨(체크 해제 시 지급 안 함)
   · 바로가기: /s9review?review=<질문번호> (또는 #review-<번호>) → 그 카드로 이동·강조 · ?tab=changes → 변경요청 탭 · ?change=<번호> → 그 변경요청 카드
   · [20261228a] 작업시간 변경요청 승인(/worklog_admin, labor-request 함수)을 '변경요청' 탭으로 흡수 — 승인 즉시 적용 로직은 서버 그대로, 인증만 직원 로그인으로
   · [20261228b] 브라우저 탭 제목에 대기 건수 (n) 표시 · 알림 메일(review notify, 10분 묶음)의 [검수 →] 링크 = ?review=<번호> 로 카드 바로 열기
   · [20270102a] 로그인 유지 — 직원이 이 브라우저에서 한 번 로그인하면 서버(review v3 device_issue)가 기기 토큰을 주고(s9_staff_device_v1),
                 회원 세션(s9_member_session_v1 · 정비제원 페이지 로그인 카드와 같은 저장소)이 끊겨도 device_login 으로 서버가 새 세션을 만들어 같은 저장소에 다시 넣음.
                 아임웹 로그인 회원(MEMBER_UID)이 발급 때와 같을 때만 복원. [로그아웃]을 누를 때만 기기 토큰 폐기.
                 세션 갱신 실패가 네트워크·서버 오류면 세션을 지우지 않음(다른 탭이 먼저 갱신했으면 그 값을 씀).
                 차종 앞 브랜드 표기(BMW 고정 → 세대키 브랜드) · 작업시간 질문이 아닌 것(용량·규격·종류 등) 표시 */
(function(){
  'use strict';
  var ID='s9-review';
  var root=document.getElementById(ID);
  if(!root){ root=document.createElement('section'); root.id=ID; var cs0=document.currentScript; (cs0&&cs0.parentNode?cs0.parentNode:document.body).insertBefore(root, cs0||null); }
  root.classList.add('s9-rv');
  var API='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/review';
  var LR='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-request';   // 작업시간 변경요청(정비사·회원 제출) — list/approve/reject 를 직원 세션으로
  var BMW_PAGE='/bmw_select';

  // ── S9 회원 로그인 (4series 페이지의 S9Member 와 같은 계정·저장 키 — 둘 중 먼저 뜬 쪽을 씀) ──
  (function(){
    if(window.S9Member) return;
    var SB='https://sdzcpjogqvhqkrbvzoxx.supabase.co', KEY='sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78', LS='s9_member_session_v1';
    function load(){ try{ return JSON.parse(localStorage.getItem(LS)||'null'); }catch(e){ return null; } }
    function save(x){ try{ if(x) localStorage.setItem(LS, JSON.stringify(x)); else localStorage.removeItem(LS); }catch(e){} }
    function keep(j){ if(!j||!j.access_token) return null; var x={a:j.access_token, r:j.refresh_token, e:Math.floor(Date.now()/1000)+(j.expires_in||3600), m:(j.user&&j.user.email)||''}; save(x); return x; }
    async function auth(path, body){
      var res=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{'Content-Type':'application/json','apikey':KEY},body:JSON.stringify(body)});
      var j={}; try{ j=await res.json(); }catch(e){}
      return {ok:res.ok, j:j, st:res.status};
    }
    var busy=null;
    async function token(){
      var x=load(); if(!x||!x.a) return '';
      if(x.e-60 > Date.now()/1000) return x.a;
      if(!busy) busy=(async function(){
        try{
          var x2=load(); if(x2&&x2.a&&x2.e-60 > Date.now()/1000) return x2.a;   // 다른 탭이 먼저 갱신했으면 그 값을 씀
          var r=await auth('token?grant_type=refresh_token',{refresh_token:(x2||x).r});
          if(r.ok){ var y=keep(r.j); if(y&&!y.m){ y.m=x.m; save(y); } return y?y.a:''; }
          var x3=load(); if(x3&&x3.a&&x3.r!==(x2||x).r&&x3.e-60 > Date.now()/1000) return x3.a;   // 갱신 경쟁에서 진 쪽: 이긴 탭의 토큰 사용
          if(r.st>=400&&r.st<500) save(null);   // 토큰이 정말 무효(400/401/403)일 때만 지움. 네트워크·서버 오류면 보존
          return '';
        }catch(e){ return ''; } finally{ busy=null; }
      })();
      return busy;
    }
    window.S9Member={
      token: token,
      adopt: function(j){ return !!keep(j); },   // 서버가 만들어 준 세션(device_login)을 같은 저장소에 넣음
      email: function(){ var x=load(); return x&&x.m||''; },
      signedIn: function(){ var x=load(); return !!(x&&x.a); },
      mustChange: function(){ try{ return !!load()&&localStorage.getItem('s9_member_mustpw')==='1'; }catch(e){ return false; } },
      login: async function(email,pw){ var r=await auth('token?grant_type=password',{email:String(email||'').trim().toLowerCase(), password:String(pw||'')}); if(r.ok&&keep(r.j)){ try{ if(String(pw)==='1234') localStorage.setItem('s9_member_mustpw','1'); else localStorage.removeItem('s9_member_mustpw'); }catch(e){} return {ok:true}; } return {ok:false, msg:(r.j&&(r.j.error_code==='email_not_confirmed'))?'메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.':'아이디(이메일) 또는 비밀번호가 맞지 않아요.'}; },
      setPassword: async function(pw){ var t=await token(); if(!t) return {ok:false,msg:'로그인이 만료됐어요. 다시 로그인해 주세요.'}; var res=await fetch(SB+'/auth/v1/user',{method:'PUT',headers:{'Content-Type':'application/json','apikey':KEY,'Authorization':'Bearer '+t},body:JSON.stringify({password:String(pw||'')})}); var j={}; try{ j=await res.json(); }catch(e){} if(res.ok){ try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} return {ok:true}; } return {ok:false,msg:(j&&j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(j&&j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 후 다시 해 주세요.'}; },
      recover: async function(email){ var r=await auth('recover',{email:String(email||'').trim().toLowerCase()}); if(r.ok) return {ok:true}; var c=String((r.j&&(r.j.error_code||r.j.code))||''); return {ok:false, code:c, msg:(c==='email_address_not_authorized')?'지금은 이 주소로 메일을 보낼 수 없어요.':(r.st===429||/rate_limit/.test(c))?'메일을 너무 자주 요청했어요. 잠시 후 다시 해 주세요.':'메일을 보내지 못했어요. 잠시 후 다시 해 주세요.'}; },
      verifyCode: async function(email,code){ var r=await auth('verify',{type:'recovery', email:String(email||'').trim().toLowerCase(), token:String(code||'').replace(/\D/g,'')}); if(r.ok&&keep(r.j)) return {ok:true}; return {ok:false, msg:'인증번호가 맞지 않거나 시간이 지났어요. 다시 받아 주세요.'}; },
      logout: async function(){ var x=load(); save(null); try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} if(x&&x.a){ try{ await fetch(SB+'/auth/v1/logout',{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+x.a}}); }catch(e){} } }
    };
  })();
  var M=window.S9Member;

  // ── 상태 ──
  var S={ view:'loading', staff:null, data:null, tab:'pending', filter:'all', done:null, msg:'', busy:{}, results:{}, open:{}, focus:0,
          changes:null, cresults:{}, changesDone:null, focusChange:0 };
  (function(){ try{ var q=new URLSearchParams(location.search); var v=q.get('review')||(location.hash.match(/^#review-(\d+)/)||[])[1]; S.focus=parseInt(v,10)||0;
    var c=q.get('change')||(location.hash.match(/^#change-(\d+)/)||[])[1]; S.focusChange=parseInt(c,10)||0; if(S.focusChange||q.get('tab')==='changes') S.tab='changes'; if(q.get('tab')==='done') S.tab='done'; }catch(e){} })();

  var CATS=['11 엔진','12 엔진 일렉트릭','13 연료공급 및 제어','16 연료공급','17 냉각','18 배기시스템','21 클러치','23 수동변속기','24 자동변속기','26 추진축','31 앞차축','32 조향장치','33 뒤차축','34 브레이크','36 휠/타이어','37 서스펜션','41 차체','51 차체 장비','52 시트','54 슬라이딩 루프','61 자동차 전기','63 라이트','64 히터/에어컨','65 오디오·내비게이션','66 운전자보조','67 전기식 구동장치','84 통신 시스템','99 회원문의 등록'];
  var GRADES=['표준(공식)','실측','견적 경험','회원 제안','기타'];

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function h1(v){ v=Number(v); return (isFinite(v)&&v>0)?(Math.round(v*10)/10).toString():''; }   // 0·빈값은 표시하지 않음
  function hRange(a,b){ var x=h1(a), y=h1(b); if(!x&&!y) return ''; if(!y||x===y) return (x||y)+'h'; return x+'~'+y+'h'; }

  async function api(action, payload){
    var t=await M.token();
    if(!t) return {ok:false, status:401, data:{error:'no_session'}};
    var body=Object.assign({action:action, session:t}, payload||{});
    try{
      var res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      var d=null; try{ d=await res.json(); }catch(e){}
      return {ok:res.ok, status:res.status, data:d||{}};
    }catch(e){ return {ok:false, status:0, data:{error:'network', message:'서버에 연결하지 못했어요.'}}; }
  }

  async function apiLR(action, payload){
    var t=await M.token();
    if(!t) return {ok:false, status:401, data:{error:'no_session'}};
    try{
      var res=await fetch(LR,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({action:action, session:t}, payload||{}))});
      var d=null; try{ d=await res.json(); }catch(e){}
      return {ok:res.ok, status:res.status, data:d||{}};
    }catch(e){ return {ok:false, status:0, data:{error:'network', message:'서버에 연결하지 못했어요.'}}; }
  }

  // ── 기기 기억(로그인 유지) ──
  // 한 번 로그인한 브라우저에 서버가 준 기기 토큰을 두고, 회원 세션이 끊기면 서버에서 새 세션을 받아 같은 저장소(s9_member_session_v1)에 넣는다
  var DEV='s9_staff_device_v1';
  function imwebUid(){ try{ return String(window.MEMBER_UID||'').slice(0,64); }catch(e){ return ''; } }
  function devLoad(){ try{ return JSON.parse(localStorage.getItem(DEV)||'null'); }catch(e){ return null; } }
  function devSave(x){ try{ if(x) localStorage.setItem(DEV, JSON.stringify(x)); else localStorage.removeItem(DEV); }catch(e){} }
  function adopt(sess){   // 서버가 준 세션을 회원 로그인 저장소에 넣음 (정비제원 페이지 로그인 카드와 공유)
    if(!sess||!sess.access_token) return false;
    if(M.adopt) return M.adopt(sess);
    try{ localStorage.setItem('s9_member_session_v1', JSON.stringify({a:sess.access_token, r:sess.refresh_token, e:Math.floor(Date.now()/1000)+(sess.expires_in||3600), m:sess.email||''})); return true; }catch(e){ return false; }
  }
  async function postRaw(body){
    try{ var res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}); var d=null; try{ d=await res.json(); }catch(e){} return {ok:res.ok, status:res.status, data:d||{}}; }
    catch(e){ return {ok:false, status:0, data:{error:'network'}}; }
  }
  var restoring=null;
  async function deviceRestore(){   // 기기 토큰으로 새 세션 받기. 성공하면 true
    if(restoring) return restoring;
    restoring=(async function(){
      var d=devLoad(); if(!d||!d.t) return false;
      var uid=imwebUid(); if(d.uid&&uid&&d.uid!==uid){ devSave(null); return false; }   // 아임웹에 다른 계정으로 로그인한 브라우저
      var r=await postRaw({action:'device_login', device:d.t, imweb_uid:uid});
      if(r.ok&&r.data&&r.data.session&&adopt(r.data.session)){ try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} return true; }
      if(r.status===401||r.status===403) devSave(null);   // 폐기·만료·직원 아님 → 다음부터는 로그인 화면
      return false;
    })();
    try{ return await restoring; } finally{ restoring=null; }
  }
  async function deviceIssue(){   // 로그인·직원 확인이 끝난 뒤, 이 브라우저에 기기 토큰이 없으면 발급
    var d=devLoad(); var uid=imwebUid();
    if(d&&d.t&&(!uid||!d.uid||d.uid===uid)) return;
    var r=await api('device_issue',{imweb_uid:uid});
    if(r.ok&&r.data&&r.data.device) devSave({t:r.data.device, uid:uid, m:M.email()||'', at:Date.now()});
  }
  async function deviceRevoke(){
    var d=devLoad(); devSave(null);
    try{ var t=await M.token(); await postRaw({action:'device_revoke', session:t||'', device:d&&d.t||''}); }catch(e){}
  }

  // ── 시작: 로그인 상태(없으면 기기 토큰으로 복원) → 직원 확인 → 목록 ──
  async function boot(fresh){
    if(!M.signedIn()){ S.view='loading'; render(); if(!(await deviceRestore())){ S.view='login'; render(); return; } }
    S.view='loading'; render();
    var r=await api('me', fresh?{fresh:true}:{});
    if((r.status===401||r.data.error==='no_session')&&await deviceRestore()) r=await api('me',{fresh:true});   // 세션이 끊겼으면 기기 토큰으로 되살린 뒤 한 번 더
    if(r.status===401||r.data.error==='no_session'){ S.view='login'; render(); return; }
    if(r.status===403&&r.data.error==='staff_only'){ S.view='notstaff'; render(); return; }
    if(!r.ok){ S.view='error'; S.msg=(r.data&&(r.data.message||r.data.error))||'확인하지 못했어요.'; render(); return; }
    S.staff=r.data.staff||null;
    if(S.staff&&S.staff.must_change_pw){ S.view='mustpw'; render(); return; }
    deviceIssue();
    await loadList();
  }

  async function loadList(){
    S.view='main'; S.loading=true; render();
    var r=await api('list');
    S.loading=false;
    if(r.status===403&&r.data.error==='must_change_pw'){ S.view='mustpw'; render(); return; }
    if(r.status===403){ S.view='notstaff'; render(); return; }
    if(!r.ok){ S.msg=(r.data&&(r.data.message||r.data.error))||'목록을 불러오지 못했어요.'; render(); return; }
    S.msg=''; S.data=r.data; S.staff=r.data.staff||S.staff; render(); focusCard();
    loadChanges();
  }
  async function loadChanges(){
    var r=await apiLR('list',{status:'pending'});
    S.changes=r.ok?(r.data.items||[]):[]; if(!r.ok&&r.status!==401) S.cmsg='변경요청 목록을 불러오지 못했어요.'; else S.cmsg='';
    render(); focusChangeCard();
  }
  function focusChangeCard(){
    if(!S.focusChange) return; var id=S.focusChange; S.focusChange=0;
    setTimeout(function(){ var el=root.querySelector('.s9-rv-card[data-cid="'+id+'"]'); if(!el) return; el.classList.add('s9-rv-focus'); try{ el.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){ el.scrollIntoView(); } }, 50);
  }
  async function loadDone(){
    S.doneLoading=true; render();
    var rs=await Promise.all([api('done'), apiLR('list',{status:'done', limit:100})]); S.doneLoading=false;
    S.done=rs[0].ok?(rs[0].data.done||[]):[]; S.changesDone=rs[1].ok?(rs[1].data.items||[]):[];
    if(!rs[0].ok) S.msg='처리 기록을 불러오지 못했어요.'; render();
  }
  function focusCard(){
    if(!S.focus) return; var id=S.focus; S.focus=0;
    setTimeout(function(){ var el=root.querySelector('.s9-rv-card[data-ids~="'+id+'"]'); if(!el) return; el.classList.add('s9-rv-focus'); S.open[el.getAttribute('data-key')]=true; try{ el.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){ el.scrollIntoView(); } }, 50);
  }

  // ── 화면 ──
  function render(){
    var v=S.view, html='';
    if(v==='loading') html=shell('<div class="s9-rv-empty">확인 중...</div>');
    else if(v==='login') html=shell(loginHTML());
    else if(v==='notstaff') html=shell('<div class="s9-rv-box"><b class="s9-rv-h">검수 직원 계정이 아니에요</b><p class="s9-rv-p">지금 로그인한 계정: <b>'+esc(M.email()||'-')+'</b><br>검수함은 지정된 직원 계정으로만 열립니다. 다른 계정으로 로그인해 주세요.</p><div class="s9-rv-btns"><button type="button" class="s9-rv-btn" data-act="logout">다른 계정으로 로그인</button><a class="s9-rv-btn s9-rv-ghost" href="'+BMW_PAGE+'">정비제원 페이지로</a></div></div>');
    else if(v==='mustpw') html=shell(pwHTML());
    else if(v==='error') html=shell('<div class="s9-rv-box"><b class="s9-rv-h">잠깐 문제가 있어요</b><p class="s9-rv-p">'+esc(S.msg)+'</p><div class="s9-rv-btns"><button type="button" class="s9-rv-btn" data-act="retry">다시 시도</button><button type="button" class="s9-rv-btn s9-rv-ghost" data-act="logout">로그아웃</button></div></div>');
    else html=mainHTML();
    root.innerHTML=html;
    try{ var c=(v==='main'&&S.data&&S.data.counts)||null, n=c?((c.pending|0)+((S.changes||[]).length|0)):0;   // 브라우저 탭 제목에 대기 건수
      if(!render.t0) render.t0=document.title.replace(/^\(\d+\)\s*/,''); document.title=(n?'('+n+') ':'')+render.t0; }catch(e){}
  }
  function shell(inner){ return '<div class="s9-rv-wrap"><header class="s9-rv-top"><div class="s9-rv-brand"><span class="s9-rv-logo">S9</span><b>데이터 검수함</b><span class="s9-rv-sub">회원 제안·AI 질문 → 작업시간 등록</span></div></header>'+inner+'</div>'; }

  function loginHTML(){
    return '<form class="s9-rv-box s9-rv-login" novalidate data-form="login"><b class="s9-rv-h">검수 직원 로그인</b>'
      +'<p class="s9-rv-p">S9 회원 로그인과 같은 계정이에요(사이트 비밀번호와는 따로). 처음이면 비밀번호는 <b>1234</b>이고, 로그인하면 바로 새 비밀번호를 정하게 됩니다.</p>'
      +'<label>아이디(이메일)<input type="email" name="e" autocomplete="username" required></label>'
      +'<label>비밀번호<input type="password" name="p" autocomplete="current-password" required></label>'
      +'<div class="s9-rv-err" role="alert"></div>'
      +'<div class="s9-rv-btns"><button type="submit" class="s9-rv-btn s9-rv-pri">로그인</button><button type="button" class="s9-rv-btn s9-rv-ghost" data-act="forgot">비밀번호 다시 정하기</button></div></form>';
  }
  function pwHTML(){
    return '<form class="s9-rv-box" novalidate data-form="pw"><b class="s9-rv-h">비밀번호를 먼저 바꿔 주세요</b>'
      +'<p class="s9-rv-p">'+esc(M.email()||'')+' 계정이 임시 비밀번호(1234) 상태예요. 검수함은 새 비밀번호를 정한 뒤 열립니다(6자 이상).</p>'
      +'<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
      +'<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label>'
      +'<div class="s9-rv-err" role="alert"></div>'
      +'<div class="s9-rv-btns"><button type="submit" class="s9-rv-btn s9-rv-pri">비밀번호 바꾸기</button><button type="button" class="s9-rv-btn s9-rv-ghost" data-act="logout">다른 계정으로</button></div></form>';
  }
  function resetHTML(step, email){
    if(step===1) return '<form class="s9-rv-box" novalidate data-form="reset1"><b class="s9-rv-h">비밀번호 다시 정하기</b><p class="s9-rv-p">가입 이메일로 <b>인증번호</b>를 보내 드려요. 그 번호를 넣으면 새 비밀번호를 정할 수 있어요.</p>'
      +'<label>아이디(이메일)<input type="email" name="e" value="'+esc(email||'')+'" autocomplete="username" required></label><div class="s9-rv-err" role="alert"></div>'
      +'<div class="s9-rv-btns"><button type="submit" class="s9-rv-btn s9-rv-pri">인증번호 메일 받기</button><button type="button" class="s9-rv-btn s9-rv-ghost" data-act="havecode">번호를 이미 받았어요</button><button type="button" class="s9-rv-btn s9-rv-ghost" data-act="tologin">로그인으로</button></div></form>';
    return '<form class="s9-rv-box" novalidate data-form="reset2" data-email="'+esc(email||'')+'"><b class="s9-rv-h">인증번호와 새 비밀번호</b><p class="s9-rv-p"><b>'+esc(email||'')+'</b> 으로 보낸 메일의 숫자 인증번호를 넣고 새 비밀번호를 정해 주세요. 메일이 안 보이면 스팸함도 봐 주세요.</p>'
      +'<label>인증번호<input type="text" name="c" inputmode="numeric" autocomplete="one-time-code" required></label>'
      +'<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
      +'<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label><div class="s9-rv-err" role="alert"></div>'
      +'<div class="s9-rv-btns"><button type="submit" class="s9-rv-btn s9-rv-pri">새 비밀번호로 정하기</button><button type="button" class="s9-rv-btn s9-rv-ghost" data-act="tologin">로그인으로</button></div></form>';
  }

  function mainHTML(){
    var d=S.data||{}, c=d.counts||{}, st=S.staff||{};
    var who=esc(st.name||'')+(st.name?' · ':'')+esc(st.email||M.email()||'');
    var h='<div class="s9-rv-wrap">'
      +'<header class="s9-rv-top"><div class="s9-rv-brand"><span class="s9-rv-logo">S9</span><b>데이터 검수함</b><span class="s9-rv-sub">회원 제안·AI 질문 → 작업시간 등록</span></div>'
      +'<div class="s9-rv-me"><span class="s9-rv-who">'+who+'</span><button type="button" class="s9-rv-ib" data-act="reload" title="새로고침">↻</button><button type="button" class="s9-rv-ib" data-act="logout" title="로그아웃">⎋</button></div></header>'
      +'<div class="s9-rv-counts">'
      +tile(c.pending||0,'요청 대기','all')+tile(c.member||0,'회원 제안','member')
      +'<button type="button" class="s9-rv-tile'+(S.tab==='changes'?' on':'')+'" data-act="tab" data-tab="changes"><b>'+(S.changes?S.changes.length:'·')+'</b><span>변경요청</span></button>'
      +'<button type="button" class="s9-rv-tile'+(S.tab==='done'?' on':'')+'" data-act="tab" data-tab="done"><b>'+(c.done30||0)+'</b><span>30일 처리</span></button>'
      +'</div>'
      +(S.msg?'<div class="s9-rv-msg">'+esc(S.msg)+'</div>':'');
    if(S.tab==='done') h+=doneHTML();
    else if(S.tab==='changes') h+=changesHTML();
    else h+=pendingHTML();
    h+='<footer class="s9-rv-foot">'+(d.at?'기준 '+esc(d.at)+' · ':'')+'등록·승인하면 즉시 정비제원 페이지에 반영됩니다. 회원 제안은 제안자에게 열람권 1건이 지급되고(같은 차량·작업은 한 번만 · 30일 30건), 틀린 제안은 <b>불필요</b>로. 변경요청은 정비사가 작업시간 기록 화면에서 보낸 "현재 → 제안" 값이며 <b>승인</b>하면 해당 차종 행에 바로 적용됩니다.</footer></div>';
    return h;
  }
  function tile(n,label,filter){ var on=S.tab==='pending'&&S.filter===filter; return '<button type="button" class="s9-rv-tile'+(on?' on':'')+'" data-act="filter" data-filter="'+filter+'"><b>'+n+'</b><span>'+label+'</span></button>'; }

  function pendingHTML(){
    if(S.loading&&!S.data) return '<div class="s9-rv-empty">불러오는 중...</div>';
    var list=(S.data&&S.data.pending)||[];
    var f=S.filter;
    var shown=list.filter(function(x){ var held=!!x.hold; if(f==='member') return (x.n_member|0)>0; if(f==='held') return held; if(f==='ai') return !((x.n_member|0)>0); return true; });
    // 보류는 뒤로
    shown=shown.slice().sort(function(a,b){ return (a.hold?1:0)-(b.hold?1:0); });
    var held=list.filter(function(x){ return !!x.hold; }).length;
    var chips='<div class="s9-rv-chips">'+[['all','전체 '+list.length],['member','회원 제안'],['ai','AI 질문'],['held','보류 '+held]].map(function(x){ return '<button type="button" class="s9-rv-chip'+(f===x[0]?' on':'')+'" data-act="filter" data-filter="'+x[0]+'">'+x[1]+'</button>'; }).join('')+'</div>';
    if(!shown.length) return chips+'<div class="s9-rv-empty">'+(f==='all'?'대기 중인 요청이 없어요. 👍':'이 조건에 맞는 요청이 없어요.')+'</div>';
    return chips+'<div class="s9-rv-list">'+shown.map(cardHTML).join('')+'</div>';
  }

  var BRANDS={bmw:'BMW',mini:'MINI',mb:'벤츠',benz:'벤츠',audi:'아우디',vw:'폭스바겐',porsche:'포르쉐',landrover:'랜드로버',hyundai:'현대',kia:'기아',ford:'포드',gm:'GM'};
  function brandOf(k){ var p=String(k||'').toLowerCase().split('_')[0]; return BRANDS[p]||''; }
  // 작업시간이 아닌 제원 질문(오일 용량·규격·종류 등) 표시용 — 작업시간 표에 넣을 값이 아니므로 [불필요] 처리 권장
  var NOT_LABOR=/(용량|규격|종류|점도|토크|간격|주기|사양|부품\s*번호|품번|가격|비용|몇\s*리터|리터|스펙)/;
  var IS_LABOR=/(시간|공임|탈부착|탈거|장착|교환|교체|분해|조립|수리)/;
  function notLaborQ(c){ var t=String(c.work_name||'')+' '+((c.questions||[]).map(function(q){ return q.question||''; }).join(' ')); return NOT_LABOR.test(t)&&!IS_LABOR.test(String(c.work_name||'')); }
  function vehicleLine(c){
    var v=c.vehicle||{}; var parts=[];
    var model=(c.model_label||'').replace(/\s*\(.*\)\s*$/,'');   // 'BMW 4 420d (G22 · B47D20B)' → 'BMW 4 420d'
    var brand=brandOf(c.generation_key||c.series||'');
    if(!model) model=String(v.model_type||c.generation_key||'');
    if(brand&&!/^(BMW|MINI|벤츠|Mercedes|아우디|Audi|폭스바겐|VW|Volkswagen|포르쉐|Porsche|랜드로버|Land ?Rover|현대|Hyundai|기아|Kia)/i.test(model)) model=brand+' '+model;
    var gen=v.gen_codes||c.gen_codes||''; var yrs=v.model_year||v.gen_years||c.gen_years||'';
    var eng=[v.engine_code||c.engine_code||'', v.capacity_cc?(Math.round(v.capacity_cc/100)/10)+'L':'', v.fuel?({Diesel:'디젤',Petrol:'가솔린',Gasoline:'가솔린',Hybrid:'하이브리드',Electric:'전기','PHEV':'PHEV'}[v.fuel]||v.fuel):'', v.power?String(v.power).split('/')[0].trim():''].filter(Boolean).join(' ');
    return {model:model, gen:gen, yrs:yrs, eng:eng, trans:v.transmission||'', body:v.body_type||''};
  }
  function cardHTML(c){
    var key=String(c.key), ids=String(c.ids||'').split(',').map(function(s){ return s.trim(); }).filter(Boolean);
    var res=S.results[key]; if(res) return resultHTML(c,res);
    var nm=c.n_member|0, isMem=nm>0, held=!!c.hold, open=S.open[key]!==false;
    var V=vehicleLine(c);
    var qs=c.questions||[]; var est=hRange(c.est_min,c.est_max);
    var sim=c.similar||[];
    // 기본값
    var regName=cleanName(c.work_name||'');
    var hours=h1(c.est_min)||(sim[0]?h1(sim[0].hours):'');
    var grade=isMem?(/현장 실측/.test(c.basis||'')?'실측':/공식 매뉴얼/.test(c.basis||'')?'표준(공식)':/공임 가이드|견적/.test(c.basis||'')?'견적 경험':'회원 제안'):'표준(공식)';
    var cat=c.ref_category||(sim[0]&&sim[0].category)||'';
    var fam=(c.engine_family||'').toUpperCase();
    var badge=isMem?'<span class="s9-rv-b mem">회원 제안 '+nm+'건</span>':'<span class="s9-rv-b ai">AI 질문 '+(c.n|0)+'건</span>';
    if(held) badge+='<span class="s9-rv-b hold">보류</span>';
    var notLabor=!isMem&&notLaborQ(c);
    if(notLabor) badge+='<span class="s9-rv-b skip" title="오일 용량·규격 같은 제원 질문은 작업시간 표에 넣을 값이 아니에요. [불필요]로 정리하세요">작업시간 질문 아님</span>';
    var h='<article class="s9-rv-card'+(isMem?' is-mem':'')+(held?' is-held':'')+'" data-key="'+esc(key)+'" data-ids="'+esc(ids.join(' '))+'" id="review-'+esc(ids[0]||key)+'">'
      +'<div class="s9-rv-ch">'+badge+'<span class="s9-rv-ids">#'+esc(ids.join(', #'))+'</span><span class="s9-rv-when">'+esc(c.last_at||'')+'</span></div>'
      +'<div class="s9-rv-car"><b>'+esc(V.model)+'</b>'+(V.gen?' <span class="s9-rv-gen">'+esc(V.gen)+'</span>':'')+(V.yrs?' <span class="s9-rv-yrs">'+esc(V.yrs)+'</span>':'')+'</div>'
      +'<div class="s9-rv-car2">'+(V.eng?'<span>'+esc(V.eng)+'</span>':'')+(V.trans?'<span>변속기 '+esc(V.trans)+'</span>':'')+(fam?'<span>엔진계열 '+esc(fam)+'</span>':'')+'</div>'
      +'<div class="s9-rv-work"><span class="s9-rv-work-t">'+esc(c.work_name||'')+'</span>'+(est?'<span class="s9-rv-est">'+(isMem?'제안 ':'AI 참고 ')+esc(est)+'</span>':'')+'</div>'
      +(held?'<div class="s9-rv-holdmemo">'+esc(c.hold)+'</div>':'');
    // 요청 내용
    h+='<section class="s9-rv-sec"><h4>요청 내용</h4><ul class="s9-rv-qs">'+qs.slice(0,6).map(function(q){
        var tag=q.kind==='member'?'<i class="s9-rv-q-tag mem">회원 제안</i>':(q.is_member?'<i class="s9-rv-q-tag">회원 질문</i>':'<i class="s9-rv-q-tag">질문</i>');
        var e=hRange(q.est_min,q.est_max);
        return '<li>'+tag+'<span class="s9-rv-q-at">'+esc(q.at||'')+'</span><div class="s9-rv-q-t">'+esc(q.question||'')+'</div>'+(q.basis?'<div class="s9-rv-q-b">근거: '+esc(q.basis)+'</div>':'')+(q.answer&&q.kind!=='member'?'<div class="s9-rv-q-b">AI 답변: '+esc(q.answer)+'</div>':'')+(e&&q.kind!=='member'?'<div class="s9-rv-q-b">AI 참고 범위 '+esc(e)+'</div>':'')+'</li>';
      }).join('')+(qs.length>6?'<li class="s9-rv-more">외 '+(qs.length-6)+'건</li>':'')+'</ul></section>';
    // 참고 등록값
    h+='<section class="s9-rv-sec"><h4>참고 등록값 <small>같은 작업이 다른 차종에 어떻게 등록돼 있는지</small></h4>';
    if(sim.length){
      h+='<table class="s9-rv-sim"><tbody>'+sim.map(function(x){ return '<tr data-sim-h="'+esc(h1(x.hours))+'" data-sim-cat="'+esc(x.category||'')+'"><td><span class="s9-rv-rel '+relCls(x.rel)+'">'+esc(x.rel)+'</span></td><td class="s9-rv-sim-g">'+esc(x.gen||'')+(x.engine?' <em>'+esc(x.engine)+'</em>':'')+'</td><td class="s9-rv-sim-n">'+esc(x.name)+'</td><td class="s9-rv-sim-h"><button type="button" class="s9-rv-use" data-act="use" title="이 값을 표준시간에 넣기">'+esc(h1(x.hours))+'h</button></td></tr>'; }).join('')+'</tbody></table>';
    } else h+='<div class="s9-rv-none">비슷한 이름의 등록값을 찾지 못했어요. 아래 등록 작업명을 고치고 <b>다시 찾기</b>를 눌러 보세요.</div>';
    if(c.refs) h+='<div class="s9-rv-refs"><b>AI가 참고한 값</b><pre>'+esc(c.refs)+'</pre></div>';
    h+='</section>';
    // 등록 내용
    h+='<form class="s9-rv-form" novalidate data-form="apply">'
      +'<h4>등록 내용</h4>'
      +'<div class="s9-rv-row"><label class="grow">등록 작업명<input type="text" name="reg_name" value="'+esc(regName)+'" maxlength="120" required></label><button type="button" class="s9-rv-btn s9-rv-ghost s9-rv-sm" data-act="similar">다시 찾기</button></div>'
      +'<div class="s9-rv-row three"><label>표준시간(h)<input type="number" name="hours" step="0.1" min="0.1" max="60" value="'+esc(hours)+'" inputmode="decimal" required></label>'
      +'<label>S9 실측(h) <small>선택</small><input type="number" name="s9_hours" step="0.1" min="0.1" max="60" inputmode="decimal"></label>'
      +'<label>적용 범위<select name="scope"><option value="공통">이 세대 공통</option>'+(fam?'<option value="엔진 '+esc(fam)+'">엔진 '+esc(fam)+' 전용</option>':'')+'</select></label></div>'
      +'<div class="s9-rv-row two"><label>카테고리<input type="text" name="category" list="s9-rv-cats" value="'+esc(cat)+'" placeholder="예: 11 엔진"></label>'
      +'<label>출처<select name="grade">'+GRADES.map(function(g){ return '<option'+(g===grade?' selected':'')+'>'+esc(g)+'</option>'; }).join('')+'</select></label></div>'
      +'<label>메모 <small>조건·근거(선택)</small><input type="text" name="memo" maxlength="300" placeholder="예: 하부 커버 탈거 포함"></label>'
      +'<label class="s9-rv-chk"><input type="checkbox" name="alias" checked> 요청 표현을 등록 작업명의 동의어로 연결 <small>(표현이 다를 때만)</small></label>'
      +(isMem?'<label class="s9-rv-chk s9-rv-chk-rw"><input type="checkbox" name="reward" checked> 제안한 회원에게 <b>열람권 1건</b> 지급 <small>(값이 틀려 담당자가 다른 값으로 등록할 때는 끄세요)</small></label>':'')
      +'<div class="s9-rv-err" role="alert"></div>'
      +'<div class="s9-rv-acts"><button type="button" class="s9-rv-btn s9-rv-pri" data-act="apply" data-decision="등록">등록</button>'
      +'<button type="button" class="s9-rv-btn s9-rv-warn" data-act="apply" data-decision="불필요">불필요</button>'
      +'<button type="button" class="s9-rv-btn s9-rv-ghost" data-act="holdopen">'+(held?'보류 메모 고치기':'보류')+'</button></div>'
      +'<div class="s9-rv-holdbox" hidden><input type="text" name="hold_memo" maxlength="200" placeholder="보류 이유 (예: 실측 후 등록)" value="'+esc(held?String(c.hold).replace(/^보류:\s*/,'').replace(/\s*\([^)]*\)\s*$/,''):'')+'"><button type="button" class="s9-rv-btn s9-rv-sm" data-act="hold">보류로 두기</button></div>'
      +'<input type="hidden" name="work_name" value="'+esc(c.work_name||'')+'">'
      +'</form></article>';
    return h;
  }
  function relCls(r){ return r==='이 세대'?'r0':r==='형제 차종'?'r1':r==='같은 엔진'?'r2':'r3'; }
  // 질문 문장이 그대로 작업명으로 온 경우 군더더기를 걷어 등록 작업명 초안으로 ('"실린더 헤드" 작업의 표준 작업시간 알려줘' → '실린더 헤드')
  function cleanName(s){
    var t=String(s||'').replace(/["“”'‘’?？!]/g,' ');
    t=t.replace(/(작업의|작업시간은|작업시간|표준시간|표준|알려줘요|알려줘|알려주세요|얼마나|얼마야|얼마|걸려요|걸리나요|걸려|시간은|시간|공임|정도|몇|해줘|좀)(?=\s|$)/g,' ');
    t=t.replace(/\s+/g,' ').trim();
    return t.length>=2?t:String(s||'').trim();
  }
  function resultHTML(c,res){
    var ids=String(c.ids||'').split(',').map(function(s){ return s.trim(); }).filter(Boolean);
    var V=vehicleLine(c);
    return '<article class="s9-rv-card s9-rv-done '+(res.kind||'')+'" data-key="'+esc(String(c.key))+'" data-ids="'+esc(ids.join(' '))+'"><div class="s9-rv-ch"><span class="s9-rv-b '+(res.kind==='ok'?'ok':res.kind==='skip'?'skip':'hold')+'">'+esc(res.label)+'</span><span class="s9-rv-ids">#'+esc(ids.join(', #'))+'</span></div>'
      +'<div class="s9-rv-car"><b>'+esc(V.model)+'</b> <span class="s9-rv-gen">'+esc(V.gen)+'</span> · '+esc(c.work_name||'')+'</div>'
      +'<div class="s9-rv-res">'+esc(res.text)+'</div></article>';
  }
  // ── 변경요청(labor_change_requests) 카드 ──
  function evCls(e){ return e==='너무 김'?'long':e==='너무 짧음'?'short':'ok'; }
  function dstr(iso){ if(!iso) return ''; var d=new Date(iso); if(isNaN(d)) return String(iso).slice(0,16); return (d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
  function fmtH(v){ if(v==null||v==='') return '-'; var n=Number(v); if(!isFinite(n)) return String(v); return (Math.round(n*10)/10).toString()+'h'; }
  function changesHTML(){
    if(S.changes==null) return '<div class="s9-rv-empty">불러오는 중...</div>';
    var L=S.changes; var h=S.cmsg?'<div class="s9-rv-msg">'+esc(S.cmsg)+'</div>':'';
    if(!L.length) return h+'<div class="s9-rv-empty">대기 중인 작업시간 변경요청이 없어요. 👍</div>';
    return h+'<div class="s9-rv-list">'+L.map(changeCardHTML).join('')+'</div>';
  }
  function changeCardHTML(r){
    var res=S.cresults[r.id];
    var head='<div class="s9-rv-ch"><span class="s9-rv-b chg">변경요청</span>'+(r.evaluation?'<span class="s9-rv-ev '+evCls(r.evaluation)+'">'+esc(r.evaluation)+'</span>':'')+'<span class="s9-rv-ids">#'+esc(r.id)+'</span><span class="s9-rv-when">'+esc(dstr(r.created_at))+'</span></div>'
      +'<div class="s9-rv-car"><b>'+esc(r.model||'-')+'</b>'+(r.generation_key?' <span class="s9-rv-yrs">'+esc(r.generation_key)+'</span>':'')+'</div>'
      +'<div class="s9-rv-car2">'+(r.category?'<span>구분 '+esc(r.category)+'</span>':'')+(r.series?'<span>'+esc(r.series)+'</span>':'')+'</div>'
      +'<div class="s9-rv-work"><span class="s9-rv-work-t">'+esc(r.work_name||'')+'</span><span class="s9-rv-time">'+(r.proposed_hours!=null?'<s>'+esc(fmtH(r.current_hours))+'</s> → <b>'+esc(fmtH(r.proposed_hours))+'</b>':'현재 '+esc(fmtH(r.current_hours))+' <small>(제안 시간 없음)</small>')+'</span></div>'
      +(r.comment?'<div class="s9-rv-cmt">'+esc(r.comment)+'</div>':'');
    if(res) return '<article class="s9-rv-card s9-rv-done '+res.kind+'" data-cid="'+esc(r.id)+'">'+head+'<div class="s9-rv-res">'+esc(res.text)+'</div></article>';
    var canApprove=r.proposed_hours!=null;
    return '<article class="s9-rv-card is-chg" data-cid="'+esc(r.id)+'" id="change-'+esc(r.id)+'">'+head
      +'<div class="s9-rv-form"><div class="s9-rv-err" role="alert"></div>'
      +'<div class="s9-rv-acts"><button type="button" class="s9-rv-btn s9-rv-pri" data-act="capprove"'+(canApprove?'':' disabled title="제안 시간이 없어 자동 적용할 수 없어요 — 거절하거나 요청 탭에서 직접 등록"')+'>승인 — 즉시 적용</button>'
      +'<button type="button" class="s9-rv-btn s9-rv-warn" data-act="crejectopen">거절</button></div>'
      +'<div class="s9-rv-holdbox" hidden><input type="text" name="reject_memo" maxlength="200" placeholder="거절 이유 (선택)"><button type="button" class="s9-rv-btn s9-rv-sm s9-rv-warn" data-act="creject">거절 확정</button></div>'
      +'<div class="s9-rv-q-b" style="margin-top:8px">승인하면 요청 차종의 같은 작업명·같은 현재시간 행만 제안 시간으로 바뀝니다(클리닝 → 고장수리 → 매뉴얼 → 소모품 순으로 찾음). 맞는 행이 없으면 적용되지 않고 알려 드려요.</div>'
      +'</div></article>';
  }
  async function doChange(cardEl, act, btn){
    var id=cardEl.getAttribute('data-cid'); var fm=cardEl.querySelector('.s9-rv-form'); var er=fm&&fm.querySelector('.s9-rv-err'); if(er) er.textContent='';
    if(act==='approve' && btn.getAttribute('data-armed')!=='1'){
      btn.setAttribute('data-armed','1'); var old=btn.textContent; btn.textContent='확인: 승인하고 바로 적용'; btn.classList.add('s9-rv-armed');
      setTimeout(function(){ if(root.contains(btn)){ btn.removeAttribute('data-armed'); btn.textContent=old; btn.classList.remove('s9-rv-armed'); } }, 5000); return;
    }
    var memo=''; if(act==='reject'){ var mi=cardEl.querySelector('[name=reject_memo]'); memo=mi?mi.value.trim():''; }
    fm.querySelectorAll('button').forEach(function(b){ b.disabled=true; });
    var r=await apiLR(act, {id:Number(id), memo:memo});
    if(!r.ok){ fm.querySelectorAll('button').forEach(function(b){ b.disabled=false; }); if(er) er.textContent=(r.data&&(r.data.error||r.data.message))||'처리하지 못했어요.'; if(btn){ btn.removeAttribute('data-armed'); btn.classList.remove('s9-rv-armed'); btn.textContent=act==='approve'?'승인 — 즉시 적용':'거절'; } return; }
    S.cresults[id]={kind:act==='approve'?'ok':'skip', text:act==='approve'?('승인 완료 · '+(r.data.note||((r.data.applied||0)+'행 적용'))+' · 정비제원 페이지에 바로 반영됐어요.'):('거절 처리했어요'+(memo?' — '+memo:'')+'.')};
    render();   // 처리한 항목은 결과 카드로 남고, 새로고침하면 목록에서 빠짐
  }
  function changesDoneHTML(){
    var L=S.changesDone||[]; if(!L.length) return '';
    return '<h4 class="s9-rv-h4">변경요청 처리 기록</h4><table class="s9-rv-tbl"><thead><tr><th>처리</th><th>차종 · 작업</th><th>결과</th><th>처리자</th></tr></thead><tbody>'+L.map(function(x){
      var st=x.status==='approved'?'<span class="s9-rv-b ok">승인</span>':'<span class="s9-rv-b skip">거절</span>';
      return '<tr><td><div>'+esc(dstr(x.decided_at||x.created_at))+'</div></td><td><div><b>'+esc(x.model||'-')+'</b> · '+esc(x.work_name||'')+'</div><div class="s9-rv-q-b">'+esc(fmtH(x.current_hours))+' → '+esc(fmtH(x.proposed_hours))+(x.evaluation?' · '+esc(x.evaluation):'')+'</div></td><td>'+st+'<div class="s9-rv-q-b">'+esc(x.apply_note||'')+'</div></td><td class="s9-rv-by">'+esc(String(x.decided_by||'').split('@')[0])+'</td></tr>';
    }).join('')+'</tbody></table>';
  }
  function doneHTML(){
    if(S.doneLoading) return '<div class="s9-rv-empty">불러오는 중...</div>';
    var L=S.done||[]; if(!L.length) return changesDoneHTML()+'<div class="s9-rv-empty">최근 90일 요청 처리 기록이 없어요.</div>';
    return '<h4 class="s9-rv-h4">요청 처리 기록</h4><table class="s9-rv-tbl"><thead><tr><th>처리</th><th>차종 · 작업</th><th>결과</th><th>처리자</th></tr></thead><tbody>'+L.map(function(x){
      var st=x.status==='registered'?'<span class="s9-rv-b ok">등록</span>':'<span class="s9-rv-b skip">불필요</span>';
      var rw=x.kind==='member'?(x.rewarded?'<span class="s9-rv-b rew">열람권 +1</span>':'<span class="s9-rv-b mem">회원 제안</span>'):'';
      return '<tr><td><div>'+esc(x.at||'')+'</div></td><td><div><b>'+esc((x.model_label||'').replace(/\s*\(.*\)\s*$/,''))+'</b> · '+esc(x.work_name||x.question||'')+'</div><div class="s9-rv-q-b">'+esc(x.question||'')+'</div></td><td>'+st+' '+rw+'<div class="s9-rv-q-b">'+esc(x.note||'')+'</div></td><td class="s9-rv-by">'+esc((x.by||'').split('@')[0])+'</td></tr>';
    }).join('')+'</tbody></table>'+changesDoneHTML();
  }

  // ── 동작 ──
  function card(el){ return el.closest('.s9-rv-card'); }
  function F(fm,name){ return fm&&fm.elements?fm.elements.namedItem(name):null; }
  function FV(fm,name){ var el=F(fm,name); return el?String(el.value||''):''; }
  function item(key){ var L=(S.data&&S.data.pending)||[]; for(var i=0;i<L.length;i++) if(String(L[i].key)===String(key)) return L[i]; return null; }
  function setErr(form,msg){ var e=form&&form.querySelector('.s9-rv-err'); if(e) e.textContent=msg||''; }
  function lock(form,on,label){ if(!form) return; form.querySelectorAll('button').forEach(function(b){ b.disabled=!!on; }); if(label){ var b=form.querySelector('[data-act=apply][data-decision="등록"]'); if(b) b.textContent=label; } }

  root.addEventListener('click', async function(e){
    var t=e.target.closest('[data-act]'); if(!t||!root.contains(t)) return;
    var act=t.getAttribute('data-act');
    if(act==='logout'){ e.preventDefault(); await deviceRevoke(); await M.logout(); S.staff=null; S.data=null; S.results={}; S.view='login'; render(); return; }
    if(act==='retry'){ boot(true); return; }
    if(act==='reload'){ S.results={}; S.cresults={}; S.changes=null; loadList(); return; }
    if(act==='tab'){ S.tab=t.getAttribute('data-tab'); render(); if(S.tab==='done') loadDone(); if(S.tab==='changes'&&S.changes==null) loadChanges(); return; }
    if(act==='capprove'){ await doChange(card(t),'approve',t); return; }
    if(act==='crejectopen'){ var rb=card(t).querySelector('.s9-rv-holdbox'); if(rb){ rb.hidden=!rb.hidden; if(!rb.hidden) rb.querySelector('input').focus(); } return; }
    if(act==='creject'){ await doChange(card(t),'reject',t); return; }
    if(act==='filter'){ S.tab='pending'; S.filter=t.getAttribute('data-filter')||'all'; render(); return; }
    if(act==='forgot'){ var f0=root.querySelector('form[data-form=login]'); var em=FV(f0,'e'); root.innerHTML=shell(resetHTML(1,em)); return; }
    if(act==='havecode'){ var f1=root.querySelector('form[data-form=reset1]'); var em1=FV(f1,'e').trim().toLowerCase(); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em1)){ setErr(f1,'이메일 주소를 먼저 넣어 주세요.'); return; } root.innerHTML=shell(resetHTML(2,em1)); return; }
    if(act==='tologin'){ S.view='login'; render(); return; }
    if(act==='use'){ var fm=card(t).querySelector('form[data-form=apply]'); var tr=t.closest('tr'); if(fm&&tr){ F(fm,'hours').value=tr.getAttribute('data-sim-h')||''; if(!FV(fm,'category')) F(fm,'category').value=tr.getAttribute('data-sim-cat')||''; F(fm,'hours').focus(); } return; }
    if(act==='holdopen'){ var hb=card(t).querySelector('.s9-rv-holdbox'); if(hb){ hb.hidden=!hb.hidden; if(!hb.hidden) hb.querySelector('input').focus(); } return; }
    if(act==='similar'){ await reSimilar(card(t)); return; }
    if(act==='hold'){ await doHold(card(t)); return; }
    if(act==='apply'){ await doApply(card(t), t.getAttribute('data-decision'), t); return; }
  });

  root.addEventListener('submit', async function(e){
    var f=e.target; if(!f||!f.getAttribute) return; var kind=f.getAttribute('data-form'); if(!kind||kind==='apply'){ e.preventDefault(); return; }
    e.preventDefault(); setErr(f,'');
    var b=f.querySelector('[type=submit]'); var old=b.textContent; b.disabled=true; b.textContent='확인 중...';
    try{
      if(kind==='login'){
        var r=await M.login(FV(f,'e'), FV(f,'p'));
        if(!r.ok){ setErr(f, r.msg+' 사이트 비밀번호와는 다른 비밀번호예요(처음은 1234).'); return; }
        await boot(true); return;
      }
      if(kind==='pw'){
        var p=FV(f,'p'); if(p.length<6){ setErr(f,'6자 이상으로 정해 주세요.'); return; } if(p==='1234'){ setErr(f,'임시 비밀번호와 다른 비밀번호로 정해 주세요.'); return; } if(p!==FV(f,'q')){ setErr(f,'두 번 넣은 비밀번호가 달라요.'); return; }
        var r2=await M.setPassword(p); if(!r2.ok){ setErr(f, r2.msg); return; }
        await new Promise(function(res){ setTimeout(res, 600); });   // 서버가 임시 비밀번호 표시를 지울 시간
        await boot(true); return;
      }
      if(kind==='reset1'){
        var em=FV(f,'e').trim().toLowerCase(); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ setErr(f,'이메일 주소를 확인해 주세요.'); return; }
        var r3=await M.recover(em); if(!r3.ok){ setErr(f, r3.msg); return; }
        root.innerHTML=shell(resetHTML(2,em)); return;
      }
      if(kind==='reset2'){
        var em2=f.getAttribute('data-email'); var p2=FV(f,'p');
        if(p2.length<6){ setErr(f,'6자 이상으로 정해 주세요.'); return; } if(p2!==FV(f,'q')){ setErr(f,'두 번 넣은 비밀번호가 달라요.'); return; }
        var r4=await M.verifyCode(em2, FV(f,'c')); if(!r4.ok){ setErr(f, r4.msg); return; }
        var r5=await M.setPassword(p2); if(!r5.ok){ setErr(f, r5.msg); return; }
        await new Promise(function(res){ setTimeout(res, 600); });
        await boot(true); return;
      }
    } finally { if(b&&root.contains(b)){ b.disabled=false; b.textContent=old; } }
  });

  async function reSimilar(cardEl){
    var c=item(cardEl.getAttribute('data-key')); var fm=cardEl.querySelector('form[data-form=apply]'); if(!c||!fm) return;
    var name=FV(fm,'reg_name').trim(); if(name.length<2){ setErr(fm,'작업명을 2자 이상 넣어 주세요.'); return; }
    var btn=fm.querySelector('[data-act=similar]'); btn.disabled=true; btn.textContent='찾는 중...';
    var r=await api('similar',{generation_key:c.generation_key, engine_family:c.engine_family||'', name:name});
    btn.disabled=false; btn.textContent='다시 찾기';
    if(!r.ok){ setErr(fm,'참고값을 찾지 못했어요.'); return; }
    c.similar=r.data.similar||[]; S.open[c.key]=true;
    var html=cardHTML(c); var tmp=document.createElement('div'); tmp.innerHTML=html; var fresh=tmp.firstElementChild;
    // 입력 중이던 값 유지
    var keep={}; ['reg_name','hours','s9_hours','scope','category','grade','memo'].forEach(function(n){ if(F(fm,n)) keep[n]=FV(fm,n); });
    cardEl.replaceWith(fresh); var f2=fresh.querySelector('form[data-form=apply]'); Object.keys(keep).forEach(function(n){ if(F(f2,n)) F(f2,n).value=keep[n]; });
    if(!c.similar.length) setErr(f2,'"'+name+'" 과 비슷한 등록값이 없어요. 다른 표현으로 다시 찾아보세요.');
  }

  async function doHold(cardEl){
    var c=item(cardEl.getAttribute('data-key')); var fm=cardEl.querySelector('form[data-form=apply]'); if(!c||!fm) return;
    var memo=FV(fm,'hold_memo').trim();
    lock(fm,true);
    var r=await api('hold',{ids:c.ids, memo:memo});
    lock(fm,false);
    if(!r.ok){ setErr(fm,(r.data&&(r.data.message||r.data.error))||'보류 처리에 실패했어요.'); return; }
    S.results[c.key]={kind:'hold', label:'보류', text:'보류로 두었어요'+(memo?' — '+memo:'')+'. 대기 목록 맨 아래에 남고, 새로고침하면 메모가 보여요.'};
    render();
  }

  async function doApply(cardEl, decision, btn){
    var c=item(cardEl.getAttribute('data-key')); var fm=cardEl.querySelector('form[data-form=apply]'); if(!c||!fm) return;
    setErr(fm,'');
    var reg=FV(fm,'reg_name').trim(), hours=parseFloat(FV(fm,'hours')), s9h=FV(fm,'s9_hours')?parseFloat(FV(fm,'s9_hours')):null;
    if(decision==='등록'){
      if(reg.length<2){ setErr(fm,'등록 작업명을 넣어 주세요.'); F(fm,'reg_name').focus(); return; }
      if(!(hours>=0.1&&hours<=60)){ setErr(fm,'표준시간은 0.1~60 사이의 숫자(h)로 넣어 주세요.'); F(fm,'hours').focus(); return; }
      if(s9h!=null&&!(s9h>=0.1&&s9h<=60)){ setErr(fm,'S9 실측은 0.1~60 사이로 넣어 주세요.'); F(fm,'s9_hours').focus(); return; }
    }
    // 두 번 눌러 확정 (잘못 누름 방지)
    if(btn.getAttribute('data-armed')!=='1'){
      btn.setAttribute('data-armed','1'); var old=btn.textContent;
      btn.textContent=decision==='등록'?('확인: '+reg+' '+h1(hours)+'h 등록'):'확인: 불필요로 처리';
      btn.classList.add('s9-rv-armed');
      setTimeout(function(){ if(root.contains(btn)){ btn.removeAttribute('data-armed'); btn.textContent=old; btn.classList.remove('s9-rv-armed'); } }, 5000);
      return;
    }
    var isMem=(c.n_member|0)>0; var reward=isMem?!!(F(fm,'reward')&&F(fm,'reward').checked):true;
    var alias=F(fm,'alias')&&F(fm,'alias').checked&&reg&&c.work_name&&reg.replace(/\s+/g,'').toLowerCase()!==String(c.work_name).replace(/\s+/g,'').toLowerCase();
    var payload={ ids:c.ids, decision:decision, series:c.series, generation_key:c.generation_key, engine_family:c.engine_family||'',
      work_name:c.work_name||'', reg_name:reg, category:FV(fm,'category').trim(), scope:FV(fm,'scope'), hours:decision==='등록'?h1(hours):'', s9_hours:s9h!=null?h1(s9h):'',
      grade:FV(fm,'grade'), memo:FV(fm,'memo').trim(), alias_from:alias?c.work_name:'', alias_to:alias?reg:'', reward:reward };
    lock(fm,true, decision==='등록'?'등록 중...':null);
    var r=await api('apply', payload);
    lock(fm,false);
    if(!r.ok){ setErr(fm,(r.data&&(r.data.message||r.data.error))||'처리하지 못했어요. 잠시 후 다시 시도해 주세요.'); btn.removeAttribute('data-armed'); btn.classList.remove('s9-rv-armed'); btn.textContent=decision; return; }
    var res=r.data.result||{}; var errs=res.errors||[];
    if(errs.length){ setErr(fm,'처리되지 않았어요: '+(errs[0].error||'')); btn.removeAttribute('data-armed'); btn.classList.remove('s9-rv-armed'); btn.textContent=decision; return; }
    var line=(res.results&&res.results[0]&&res.results[0].result)||'';
    if(decision==='등록'){
      S.results[c.key]={kind:'ok', label:'등록 완료', text:line+(isMem?(reward?' · 제안 회원에게 열람권 1건 지급(조건 충족 시)':' · 보상 없음(검수자 선택)'):'')+' · 정비제원 페이지에 바로 반영됐어요.'};
    } else {
      S.results[c.key]={kind:'skip', label:'불필요 처리', text:'등록 대상이 아닌 것으로 정리했어요'+(FV(fm,'memo').trim()?' — '+FV(fm,'memo').trim():'')+'. 회원 화면에는 "등록 대상 아님"으로 보여요.'};
    }
    if(S.data&&S.data.counts){ var cc=S.data.counts; cc.pending=Math.max(0,(cc.pending|0)-1); if(isMem) cc.member=Math.max(0,(cc.member|0)-1); if(c.hold) cc.held=Math.max(0,(cc.held|0)-1); cc.done30=(cc.done30|0)+1; }
    render();
  }

  // 카테고리 목록(datalist)
  (function(){ if(document.getElementById('s9-rv-cats')) return; var dl=document.createElement('datalist'); dl.id='s9-rv-cats'; dl.innerHTML=CATS.map(function(x){ return '<option value="'+esc(x)+'">'; }).join(''); document.body.appendChild(dl); })();

  boot(false);
})();
