/* 수능 한국사 기억 원정대 — 게임 화면 */
{
const KICE='https://www.suneung.re.kr/boardCnts/list.do?boardID=1500234&m=0403&s=suneung';
const YEARS=Object.keys(EXAMS).map(Number);
const CHAPTERS=[
 {t:'1부 · 국사와 근현대사',ys:[2005,2013],d:'사회탐구의 국사, 한국 근·현대사로 나뉘어 있던 시기예요. 두 과목 범위를 10문항 안팎씩 섞었어요.',sky:'linear-gradient(#3a2a4a,#1f1a38)'},
 {t:'2부 · 사회탐구 한국사',ys:[2014,2016],d:'두 과목이 한국사로 합쳐진 선택 과목 시기예요. 근현대사 비중이 커졌어요.',sky:'linear-gradient(#22456a,#15284a)'},
 {t:'3부 · 필수 한국사',ys:[2017,2027],d:'모든 수험생이 보는 절대평가 시기예요. 핵심 개념을 정확히 아는지가 중요해요.',sky:'linear-gradient(#4a2d3a,#291a38)'}];
const chapterOf=y=>CHAPTERS.find(c=>y>=c.ys[0]&&y<=c.ys[1]);
const FOES=[['망각의 안개','ghost','#7fa2c9'],['함정 선지 슬라임','blob','#5fae8a'],['뒤섞인 연표','scroll','#d8b45c'],['헷갈림의 눈','eye','#c94f5a'],['잠긴 사료함','box','#a87848'],['오답의 철갑병','helmet','#7d8aa8']];
const CLASSES={sagwan:{name:'사관',desc:'최대 HP가 30 더 높아요',hair:'#2b1d14',coat:'#2f6b5a'},reporter:{name:'기자',desc:'선지 지우기를 2번 더 써요',hair:'#4a2a18',coat:'#7a3a3a'},detective:{name:'탐정',desc:'3연속 정답마다 HP 10 회복',hair:'#1b1b2b',coat:'#3a4a7a'}};
const CHEER=['정답! 역시 우리 원정대예요.','완벽해요! 핵심어를 잘 찾았어요.','좋아요, 그 기억 꼭 붙잡아 두세요!','바로 그거예요! 수능에서도 문제없어요.'];
const COMFORT=['괜찮아요, 지금 기억하면 돼요!','아쉬워요. 자료 속 핵심어를 다시 볼까요?','실수는 기억의 시작이에요.','오답 노트에 담아 둘게요. 다시 도전해요!'];
const NUM='①②③④⑤';

/* ---- 픽셀 캐릭터: 도윤쌤과 원정대 (한국사 기억 원정대 기말편과 같은 캐릭터) ---- */
const SPR={
teacher:['.......KKKKKK.......','.....KKHHHHHHKK.....','....KHHhhHHHHHHK....','...KHHhHHHHHHHHHKRR.','...KHHHHHHHHHHHHRRRR','...KHHSSSSSSSSHHKRR.','...KHSSSSSSSSSSHK...','...KHSSEWSSEWSSHK...','...KHSSEESSEESSHK...','...KHSPSSSSSSPSHK...','...KHHSSSLLSSSHHK...','..KHHHKSSSSSSKHHHK..','..KHHHHKSSSSKHHHHK..','..KHHHKDWWWWDKHHHK..','..KHHKDDDWWDDDKHHK..','..KHKSDDDDDDDDSKHK..','...KKSDDDRRDDDSKK...','....KSDDDDDDDDSK....','.....KDDDDDDDDK.....','....KDDDdDDdDDDK....','...KDDDdDDDDdDDDK...','..KDDDdDDDDDDdDDDK..','..KddddddddddddddK..','..KKKKKKKKKKKKKKKK..','......KSK..KSK......','......KSK..KSK......','.....KKKK..KKKK.....'],
hero:['.....KKKKK......','....KHHHHHK.....','...KHHHHHHHK....','...KHSSSSSHK....','...KSWKSWKSK....','...KSSSSSSSK....','....KSSRSSK.....','...KKBBBBBKK....','..KSKBWWWBKSK...','..KSKBBGBBKSK...','..KKKBBBBBKKK...','....KBBBBBK.....','....KNNKNNK.....','....KNNKNNK.....','....KKK.KKK.....'],
ghost:['.....XXXXXX.....','...XXXXXXXXXX...','..XXXXXXXXXXXX..','.XXXXXXXXXXXXXX.','.XXXWWXXXXWWXXX.','.XXXWKXXXXWKXXX.','XXXXWKXXXXWKXXXX','XXXXXXXXXXXXXXXX','XXXXXXXRRXXXXXXX','XXXXXXRDDRXXXXXX','XXXXXXXRRXXXXXXX','XXXXXXXXXXXXXXXX','XLXXXXXXXXXXXXLX','XXX.XXXX.XXXX.XX','XX...XX...XX...X'],
blob:['.......XX.......','......XXXX......','.....XXLLXX.....','....XXLXXXXX....','...XXWWXXWWXX...','..XXXWKXXWKXXX..','..XXXXXXXXXXXX..','.XXXXXKKKKXXXXX.','.XXXXXXRRXXXXXX.','XXXXXXXXXXXXXXXX','XXXXXXXXXXXXXXXX','.XXXXXXXXXXXXXX.','..DDDDDDDDDDDD..'],
box:['..KKKKKKKKKKKK..','..KXXXXXXXXXXK..','..KXXXKKKKXXXK..','..KKKKKKKKKKKK..','..KWKWKWKWKWKK..','..KDDDDDDDDDDK..','..KRRRRRRRRRRK..','..KWKWKWKWKWKK..','..KKKKKKKKKKKK..','..KXXXXXXXXXXK..','..KXXXLLLLXXXK..','..KXXXLXXLXXXK..','..KXXXXXXXXXXK..','..KKKKKKKKKKKK..'],
helmet:['.....KKKKKK.....','...KKXXXXXXKK...','..KXXLXXXXXXXK..','..KXXXXXXXXXXK..','.KKKKKKKKKKKKKK.','..KDDDDDDDDDDK..','..KDRRDDDDRRDK..','..KDDDDDDDDDDK..','...KDDDDDDDDK...','....KKKKKKKK....','...KXXXXXXXXK...','..KXXXGXXGXXXK..','..KXXXXXXXXXXK..','..KXXXXXXXXXXK..','...KK......KK...'],
eye:['......KKKK......','....KKWWWWKK....','...KWWWWWWWWK...','..KWWWXXXXWWWK..','.KWWWXXDDXXWWWK.','KWWWXXDDDDXXWWWK','KWWWXXDDDDXXWWWK','.KWWWXXDDXXWWWK.','..KWWWXXXXWWWK..','...KWWWWWWWWK...','....KKWWWWKK....','......KKKK......','.....R..R..R....'],
scroll:['..KKKKKKKKKKKK..','.KLLLLLLLLLLLLK.','..KXXXXXXXXXXK..','..KXKKKKKKKXXK..','..KXXXXXXXXXXK..','..KXKKKKKXXXXK..','..KXXWKXXWKXXK..','..KXKKKKKKKKXK..','..KXXXXRRXXXXK..','..KXKKKXXXXXXK..','..KXXXXXXXXX.K..','..KXKKKKKX......','..KXXXXX........','..KKKK..........'],
king:['...G..G..G..G...','...GG.GG.GG.GG..','...GGGGGGGGGGG..','..XXXXXXXXXXXXX.','.XXXXXXXXXXXXXXX','.XXXWWXXXXXWWXXX','XXXXWRXXXXXWRXXX','XXXXXXXXXXXXXXXX','XXXXXKKKKKKXXXXX','XXXXKWKWKWKKXXXX','XXXXXKKKKKKXXXXX','XXXXXXXXXXXXXXXX','XLXXXXXXXXXXXXLX','XXX.XXXX.XXXX.XX','XX...XX...XX...X']};
function shade(h,a){const n=parseInt(h.slice(1),16),c=v=>Math.max(0,Math.min(255,v+a));return'#'+((c(n>>16)<<16)|(c(n>>8&255)<<8)|c(n&255)).toString(16).padStart(6,'0')}
function sprite(name,color,scale,extra,label){
  const map=SPR[name],c=document.createElement('canvas');c.width=Math.max(...map.map(r=>r.length))*scale;c.height=map.length*scale;c.className='sprite';
  if(label){c.setAttribute('role','img');c.setAttribute('aria-label',label)}else c.setAttribute('aria-hidden','true');
  const x=c.getContext('2d'),pal={X:color,L:shade(color,50),D:shade(color,-70),K:'#0c0d1c',W:'#f6f2e6',R:'#e5585f',G:'#f3c34f',H:'#2b1d14',S:'#f1c9a0',B:'#2f6b5a',N:'#4a4e66',...extra};
  map.forEach((row,y)=>[...row].forEach((ch,i)=>{if(ch!=='.'){x.fillStyle=pal[ch]||color;x.fillRect(i*scale,y*scale,scale,scale)}}));return c;
}
const heroSprite=(k,s)=>sprite('hero','#000000',s,{H:CLASSES[k].hair,B:CLASSES[k].coat});
const teacher=s=>sprite('teacher','#000000',s,{H:'#4a2a1e',h:'#7a4a34',S:'#f8d9bf',E:'#2a1a22',P:'#f4a0ae',L:'#d9536b',D:'#ec8aa3',d:'#c9637f',R:'#fff1a8',W:'#fffaf0'},'도윤쌤');

/* ---- 저장 ---- */
const KEY='hk-suneung-rpg-v1';
let S={p:null,sound:true,all:false,cls:'sagwan'};
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&d.p&&CLASSES[d.p.cls])S={...S,...d}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const need=lv=>40+lv*30;
const maxHp=()=>100+(S.p.cls==='sagwan'?30:0)+(S.p.lv-1)*5;

const app=document.getElementById('app'),$=s=>app.querySelector(s),$$=s=>[...app.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.random()*a.length|0];
const grade=s=>s>=40?1:s<5?9:9-Math.floor(s/5);
function toast(m){document.querySelectorAll('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2400)}
let AC;function beep(k){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();let t=AC.currentTime;({ok:[[660,.07],[880,.1]],bad:[[220,.12],[160,.16]],win:[[392,.1],[523,.1],[659,.1],[784,.22]],tap:[[520,.03]]}[k]||[]).forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d);t+=d})}catch(e){}}
let tick=null,B=null,keyFn=null;
function screen(html){clearInterval(tick);keyFn=null;app.innerHTML=html;$$('[data-teacher]').forEach(e=>e.replaceWith(teacher(+e.dataset.teacher)));scrollTo(0,0)}
const on=(s,f)=>$$(s).forEach(e=>e.addEventListener('click',()=>f(e)));

/* ---- 처음 화면 ---- */
function title(){
  const p=S.p;
  screen(`<section class="win hero"><h1>수능 한국사 기억 원정대<small>2005~2027학년도</small></h1>
    <div class="cast" id="cast"></div>
    <p>망각의 군주가 23년 치 수능 한국사의 기억을 삼켰어요. <b class="gold">도윤쌤</b>과 함께 2005학년도부터 2027학년도까지 한 단계씩 되찾아 봐요. 단계마다 수능형 20문항, 50점 만점이에요.</p></section>
  ${p?`<section class="win"><h2>이어서 하기</h2><p class="muted">${esc(p.name)} · ${CLASSES[p.cls].name} · LV ${p.lv} · ${Object.keys(p.best).length}/23단계 완료</p><div class="row"><button class="btn primary" id="cont">원정 계속하기</button><button class="btn" id="fresh">새로 시작</button></div></section>`:''}
  <section class="win" id="reg" ${p?'hidden style="display:none"':''}><h2>원정대원 등록</h2>
    <div class="field"><label for="pname">이름</label><input id="pname" maxlength="12" autocomplete="off" placeholder="이름이나 별명"></div>
    <div class="field"><span>직업</span><div class="classes">${Object.entries(CLASSES).map(([k,c])=>`<button class="cls" data-k="${k}" aria-pressed="${S.cls===k}"><b>${c.name}</b><span>${c.desc}</span></button>`).join('')}</div></div>
    <label class="check"><input type="checkbox" id="all" ${S.all?'checked':''}> 모든 단계 열기 (원하는 학년도부터 풀기)</label>
    ${p?'<p class="small muted">새로 시작하면 지금까지의 기록이 지워져요.</p>':''}
    <div><button class="btn primary" id="start">원정 출발</button></div></section>
  <p class="small muted">이 게임의 자료와 선지는 도윤쌤 수업용으로 새로 쓴 문항이며, 평가원 기출 원문이 아닙니다. 원문은 <a href="${KICE}" target="_blank" rel="noopener">평가원 기출문제 게시판</a>에서 볼 수 있어요.</p>`);
  $('#cast').append(heroSprite(S.cls,5),teacher(5),sprite('scroll','#d8b45c',4),sprite('king','#6b3fa0',5));
  $$('.cls').forEach(b=>b.prepend(heroSprite(b.dataset.k,3)));
  on('.cls',b=>{S.cls=b.dataset.k;$$('.cls').forEach(x=>x.setAttribute('aria-pressed',x===b));beep('tap')});
  on('#cont',map);on('#fresh',()=>{const r=$('#reg');r.hidden=false;r.style.display='';$('#pname').focus()});
  on('#start',()=>{S.all=$('#all').checked;S.p={name:$('#pname').value.trim()||'원정대원',cls:S.cls,lv:1,exp:0,best:{},wrong:{},c:0,t:0,run:null,exam:null};save();beep('win');map()});
}
const hud=(hp)=>{const p=S.p,m=maxHp();return `<section class="win hud"><div class="who">${esc(p.name)}<small>${CLASSES[p.cls].name} · LV ${p.lv}</small></div>
  <div>${hp==null?'':`<div class="bar"><span class="pix">HP</span><span class="track"><i style="width:${hp/m*100}%;background:var(--hp)"></i></span><span class="pix">${hp}/${m}</span></div>`}<div class="bar"><span class="pix">EXP</span><span class="track"><i style="width:${p.exp/need(p.lv)*100}%;background:var(--exp)"></i></span><span class="pix">${p.exp}/${need(p.lv)}</span></div></div>
  <div class="row"><button class="item" id="snd">${S.sound?'소리 켬':'소리 끔'}</button></div></section>`};
function bindHud(){on('#snd',b=>{S.sound=!S.sound;save();b.textContent=S.sound?'소리 켬':'소리 끔';beep('tap')})}

/* ---- 연표 지도 ---- */
const isOpen=y=>S.all||CHAPTERS.some(c=>c.ys[0]===y)||!!S.p.best[y-1]||!!S.p.best[y];
function map(){
  const p=S.p,w=Object.keys(p.wrong).filter(i=>ALLQ[i]).length,done=Object.keys(p.best).length;
  screen(hud()+`<section class="win"><div class="row between"><h2>시간의 연표 지도</h2><span class="muted">${done}/23단계 완료 · 정답률 ${p.t?Math.round(p.c/p.t*100):0}%</span></div>
    ${p.run?`<button class="btn primary" id="resume">${p.run.y}학년도 원정 이어 하기 (${p.run.i+1}번부터)</button>`:''}${p.exam?`<button class="btn primary" id="rexam">${p.exam.y}학년도 실전 모드로 돌아가기</button>`:''}
    ${CHAPTERS.map(c=>`<div class="chapter"><h3 class="gold">${c.t}</h3><p class="small muted">${c.d}</p><div class="years">${YEARS.filter(y=>y>=c.ys[0]&&y<=c.ys[1]).map(y=>{const b=p.best[y],o=isOpen(y);return `<button class="node ${b?'done':''}" data-y="${y}" ${o?'':'disabled'}><b>${y}</b><span class="small ${b?'gold':'muted'}">${b?`최고 ${b.s}점 · ${grade(b.s)}등급`:o?'도전 가능':'앞 단계를 끝내면 열려요'}</span></button>`}).join('')}</div></div>`).join('')}
    <label class="check small"><input type="checkbox" id="all" ${S.all?'checked':''}> 모든 단계 열기</label></section>
  <section class="win"><div class="row"><button class="btn" id="notes">오답 노트 ${w}</button><button class="btn" id="prac" ${w?'':'disabled'}>오답 정복 전투</button>${done===23?'<button class="btn primary" id="end">도윤쌤의 편지</button>':''}<button class="btn" id="home">처음 화면</button></div></section>`);
  bindHud();on('.node',b=>brief(+b.dataset.y));on('#notes',notes);on('#prac',practice);on('#end',ending);on('#home',title);
  on('#resume',()=>{B={...p.run,qs:EXAMS[p.run.y].q};battle()});on('#rexam',exam);
  $('#all').addEventListener('change',e=>{S.all=e.target.checked;save();map()});
}
function brief(y){
  const c=chapterOf(y),qs=EXAMS[y].q,cnt={};qs.forEach(q=>cnt[q.era]=(cnt[q.era]||0)+1);
  screen(hud()+`<section class="win"><h2>${y}학년도 원정</h2><div class="coach"><span data-teacher="4"></span><div class="say"><b>도윤쌤</b><br>${c.d}${PIN[y]?' 이번 단계에는 실제 '+y+'학년도 시험에서 다룬 주제도 넣었어요.':' 이 단계는 그 시기 시험 범위의 빈출 주제로 구성했어요.'}</div></div>
    <p>${Object.entries(cnt).map(([e,n])=>`${ERA_NAME[e]} ${n}문항`).join(' · ')}</p>
    <div class="row"><button class="btn primary" id="go">원정 모드</button><button class="btn" id="ex">실전 모드 (30분)</button><button class="btn" id="back">지도로</button></div>
    <p class="small muted">원정 모드는 한 문제마다 해설을 보여 줘요. 실전 모드는 20문항을 한꺼번에 풀고 채점해요. 실제 ${y}학년도 문제지는 <a href="${KICE}" target="_blank" rel="noopener">평가원 게시판</a>에서 학년도와 영역(${y<2017?'사회탐구':'한국사'})을 골라 찾을 수 있어요.</p></section>`);
  bindHud();on('#back',map);
  on('#go',()=>{B={y,qs,i:0,hp:maxHp(),s:0,ans:[],st:0,pot:2,cut:3+(S.p.cls==='reporter'?2:0)};keep();battle()});
  on('#ex',()=>{S.p.exam={y,start:Date.now(),ans:Array(20).fill(-1)};save();exam()});
}
function keep(){if(B&&B.y){const {qs,done,...r}=B;S.p.run=r}save()}

/* ---- 원정(전투) ---- */
const optHTML=(q,sel)=>q.o.map((t,i)=>`<button class="opt" data-i="${i}" ${sel!=null?`aria-pressed="${sel===i}"`:''}><span>${NUM[i]}</span><span>${esc(t)}</span></button>`).join('');
function practice(){
  const ids=Object.keys(S.p.wrong).filter(i=>ALLQ[i]);if(!ids.length)return map();
  B={y:0,qs:ids.sort(()=>Math.random()-.5).slice(0,20).map(i=>ALLQ[i]),i:0,hp:maxHp(),s:0,ans:[],st:0,pot:2,cut:3};battle();
}
function foeInfo(){
  const n=B.qs.length,g=B.y?[0,7,14,20]:[0,n],k=g.findIndex((v,j)=>B.i>=v&&B.i<g[j+1]);
  const boss=B.y&&k===2,f=boss?[B.y===2027?'망각의 군주':B.y+'의 망각 기사',B.y===2027?'king':'helmet',B.y===2027?'#6b3fa0':'#a8803a']:B.y?FOES[(B.y*2+k)%6]:['오답의 메아리','ghost','#5bb6f2'];
  return {f,boss,from:g[k],to:g[k+1]};
}
function battle(){
  const q=B.qs[B.i],F=foeInfo();B.done=false;
  screen(hud(B.hp)+`<section class="arena" style="--sky:${B.y?chapterOf(B.y).sky:'linear-gradient(#24304f,#161d38)'}"><span class="tag" style="left:10px">${B.y?B.y+'학년도':'오답 정복'}</span><span class="tag" style="right:10px">${B.i+1}/${B.qs.length}${B.st>1?` · <b class="gold">${B.st}연속</b>`:''}</span>
    <div class="fighter me"></div><div class="fighter foe"><span class="foe-name ${F.boss?'gold':''}">${F.f[0]}</span><span class="pips">${Array.from({length:F.to-F.from},(_,k)=>`<i class="pip ${F.from+k<B.i?'off':''}"></i>`).join('')}</span></div></section>
  <section class="win"><div class="row between"><span class="muted">${ERA_NAME[q.era]}${B.y?'':` · ${q.y}학년도 단계`}</span><span class="row"><button class="item" id="pot" ${B.pot&&B.hp<maxHp()?'':'disabled'}>회복약 ${B.pot}</button><button class="item" id="cut" ${B.cut?'':'disabled'}>선지 지우기 ${B.cut}</button></span></div>
    <div class="qhead">${B.i+1}. ${esc(q.q)} <span class="pt">[${q.pt}점]</span></div><div class="paper">${esc(q.p)}</div><div class="opts">${optHTML(q)}</div><div id="fb" aria-live="polite"></div></section>
  <div class="row"><button class="btn" id="quit">지도로 (진행 상황 저장)</button></div>`);
  $('.me').append(heroSprite(S.p.cls,5));const fs=sprite(F.f[1],F.f[2],F.boss?6:5);fs.classList.add('bob');$('.foe').prepend(fs);
  bindHud();on('#quit',map);on('.opt',b=>answer(+b.dataset.i));
  on('#pot',b=>{if(B.done||!B.pot)return;B.pot--;B.hp=Math.min(maxHp(),B.hp+40);keep();toast('HP 40 회복!');battle()});
  on('#cut',b=>{if(B.done||!B.cut)return;B.cut--;keep();$$('.opt').filter(o=>+o.dataset.i!==q.a).sort(()=>Math.random()-.5).slice(0,2).forEach(o=>{o.classList.add('cut');o.disabled=true});b.disabled=true;b.textContent='선지 지우기 '+B.cut});
  keyFn=e=>{if(!B.done&&/^[1-5]$/.test(e.key)){const o=$$('.opt')[e.key-1];if(!o.disabled)answer(e.key-1)}};
}
function record(q,ok){const p=S.p;p.t++;if(ok){p.c++;p.exp+=q.pt*4;while(p.exp>=need(p.lv)){p.exp-=need(p.lv);p.lv++;toast('LEVEL UP! LV '+p.lv)}}else p.wrong[q.id]=(p.wrong[q.id]||0)+1}
function mark(box,q,sel){[...box.querySelectorAll('.opt')].forEach((o,i)=>{o.disabled=true;o.classList.remove('cut');if(i===q.a)o.classList.add('ok');else if(i===sel)o.classList.add('no');if(q.src[i])o.lastElementChild.insertAdjacentHTML('beforeend',`<small>${esc(q.src[i])}</small>`)})}
function answer(i){
  if(B.done)return;B.done=true;const q=B.qs[B.i],ok=i===q.a,F=foeInfo(),dmg=F.boss?15:12;
  record(q,ok);if(ok){B.s+=q.pt;B.st++;if(!B.y)delete S.p.wrong[q.id];if(S.p.cls==='detective'&&B.st%3===0)B.hp=Math.min(maxHp(),B.hp+10)}else{B.st=0;B.hp=Math.max(0,B.hp-dmg)}
  B.ans.push(i);const last=B.i===B.qs.length-1;
  mark($('.opts'),q,i);$('#pot').disabled=$('#cut').disabled=true;
  const me=$('.me'),foe=$('.foe');(ok?me:foe).style.setProperty('--dx',ok?'36px':'-36px');(ok?me:foe).classList.add('lunge');(ok?foe:me).querySelector('canvas').className='sprite hit';beep(ok?'ok':'bad');
  const h=$('.hud');h.outerHTML=hud(B.hp);bindHud();
  B.i++;const over=B.hp<=0&&!last;if(over)B.hp=Math.round(maxHp()/2);if(last){S.p.run=null;save()}else keep();
  $('#fb').innerHTML=`<div class="note"><div class="verdict ${ok?'ok':'no'}">${ok?`정답! +${q.pt}점`:`오답… 정답은 ${NUM[q.a]}번이에요 (HP -${dmg})`}</div><div class="coach"><span id="tc"></span><div class="say"><b>도윤쌤</b> · ${pick(ok?CHEER:COMFORT)}<br>${esc(q.ex)}</div></div>${over?'<p>쓰러졌지만 도윤쌤의 응원으로 다시 일어났어요. HP가 절반 회복됩니다.</p>':''}<div><button class="btn primary" id="next">${last?'결과 보기':'다음 문제'}</button></div></div>`;
  $('#tc').append(teacher(3));on('#next',()=>last?(beep('win'),result(B.y,B.qs,B.ans)):battle());
  $('#next').focus({preventScroll:true});$('#fb').scrollIntoView({block:'nearest'});
}

/* ---- 실전 모드 ---- */
function exam(){
  const x=S.p.exam,qs=EXAMS[x.y].q;
  screen(`<section class="win timer"><span>${x.y}학년도 실전 · <span id="cnt"></span></span><span class="t" id="tm" role="timer"></span></section>
  <section class="win">${qs.map((q,n)=>`<div class="note" data-n="${n}" ${n?'':'style="border:0;padding:0"'}><div class="qhead">${n+1}. ${esc(q.q)} <span class="pt">[${q.pt}점]</span></div><div class="paper">${esc(q.p)}</div><div class="opts">${optHTML(q,x.ans[n])}</div></div>`).join('')}</section>
  <section class="win"><p id="warn">다 풀었으면 답안지를 제출하세요.</p><div class="row"><button class="btn primary" id="sub">답안지 제출</button><button class="btn" id="quit">그만두기</button></div></section>`);
  const cnt=()=>{$('#cnt').textContent=x.ans.filter(a=>a>=0).length+'/20 표시'};cnt();
  let sure=false,qsure=false;
  const submit=()=>{S.p.exam=null;qs.forEach((q,n)=>record(q,x.ans[n]===q.a));save();beep('win');result(x.y,qs,x.ans)};
  on('.opt',b=>{const box=b.closest('.note'),n=+box.dataset.n;x.ans[n]=x.ans[n]===+b.dataset.i?-1:+b.dataset.i;box.querySelectorAll('.opt').forEach((o,i)=>o.setAttribute('aria-pressed',x.ans[n]===i));save();cnt()});
  on('#sub',()=>{const un=x.ans.map((a,i)=>a<0?i+1:0).filter(Boolean);if(un.length&&!sure){sure=true;$('#warn').textContent=`아직 ${un.join(', ')}번을 풀지 않았어요. 그래도 제출하려면 한 번 더 누르세요.`;return}submit()});
  on('#quit',()=>{if(!qsure){qsure=true;$('#warn').textContent='그만두면 표시한 답이 사라져요. 정말 그만두려면 한 번 더 누르세요.';return}S.p.exam=null;save();map()});
  const step=()=>{const l=1800-Math.floor((Date.now()-x.start)/1000);if(l<=0){clearInterval(tick);toast('시험 시간이 끝났어요!');submit();return}$('#tm').textContent=`${l/60|0}:${String(l%60).padStart(2,'0')}`};
  tick=setInterval(step,1000);step();
}

/* ---- 결과 ---- */
const review=(q,sel)=>`<div class="note"><span class="muted">${q.y}학년도 단계 ${q.n}번 · ${ERA_NAME[q.era]} · ${esc(q.name)}</span><div class="qhead">${esc(q.q)}</div><div class="paper">${esc(q.p)}</div><div class="opts">${q.o.map((t,i)=>`<div class="opt ${i===q.a?'ok':i===sel?'no':''}"><span>${NUM[i]}</span><span>${esc(t)}${q.src[i]?`<small>${esc(q.src[i])}</small>`:''}</span></div>`).join('')}</div><p>${esc(q.ex)}</p></div>`;
function result(y,qs,ans){
  const s=qs.reduce((t,q,i)=>t+(ans[i]===q.a?q.pt:0),0),c=qs.filter((q,i)=>ans[i]===q.a).length,p=S.p,era={};
  qs.forEach((q,i)=>{const e=era[q.era]=era[q.era]||[0,0];e[1]++;if(ans[i]===q.a)e[0]++});
  if(y&&(!p.best[y]||p.best[y].s<s))p.best[y]={s};save();
  const g=grade(s),miss=qs.map((q,i)=>[q,ans[i]]).filter(([q,a])=>a!==q.a);
  screen(hud()+`<section class="win"><h2>${y?`${y}학년도 원정 완료!`:'오답 정복 전투 완료!'}</h2><div class="coach"><span data-teacher="4"></span><div class="say"><b>도윤쌤</b><br>${y?(g===1?'1등급이에요! 정말 자랑스러워요.':g<=3?'잘했어요! 틀린 개념만 다시 보면 금방 1등급이에요.':'끝까지 풀어낸 것이 가장 중요해요. 아래 해설을 읽고 다시 도전해 봐요.'):'맞힌 문제는 오답 노트에서 지웠어요. 수고했어요!'}</div></div>
    <div class="stats">${y?`<div class="stat">점수<b>${s}/50</b></div><div class="stat">절대평가 기준<b>${g}등급</b></div>`:''}<div class="stat">맞힌 문항<b>${c}/${qs.length}</b></div></div>
    <h3>시대별 결과</h3>${Object.entries(era).map(([e,v])=>`<div class="era"><span>${ERA_NAME[e]}</span><span class="track"><i style="width:${v[0]/v[1]*100}%;background:var(--ok)"></i></span><span>${v[0]}/${v[1]}</span></div>`).join('')}
    ${y&&y<2017?'<p class="small muted">2016학년도까지는 실제로 상대평가였어요. 등급은 현재 한국사 절대평가 기준(40점 이상 1등급)으로 계산했어요.</p>':''}
    <div class="row">${y&&y<2027?`<button class="btn primary" id="nx">${y+1}학년도로</button>`:''}${y?'<button class="btn" id="again">다시 도전</button>':''}<button class="btn" id="map">연표 지도로</button></div></section>
  <section class="win"><h3>틀린 문항 ${miss.length}개</h3>${miss.length?miss.map(([q,a])=>review(q,a)).join(''):'<p>모두 맞혔어요!</p>'}</section>`);
  bindHud();on('#nx',()=>brief(y+1));on('#again',()=>brief(y));on('#map',map);
  if(y&&Object.keys(p.best).length===23&&!p.ended){p.ended=true;save();ending()}
}
function notes(){
  const p=S.p,ids=Object.keys(p.wrong).filter(i=>ALLQ[i]).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
  screen(hud()+`<section class="win"><h2>오답 노트</h2><p class="muted">${ids.length?`${ids.length}문항이 있어요. 오답 정복 전투에서 맞히면 지워져요.`:'아직 틀린 문항이 없어요. 원정을 떠나 볼까요?'}</p><div class="row"><button class="btn primary" id="prac" ${ids.length?'':'disabled'}>오답 정복 전투</button><button class="btn" id="map">연표 지도로</button></div>${ids.map(i=>review(ALLQ[i],-1)).join('')}</section>`);
  bindHud();on('#prac',practice);on('#map',map);
}
function ending(){
  const n=esc(S.p.name);
  screen(`<section class="win hero"><h1>망각의 군주 격파!<small>23개년 기억 회복</small></h1><div class="cast" id="cast"></div></section>
  <article class="letter"><h2>${n}에게</h2><p>2005학년도부터 2027학년도까지, 스물세 번의 원정을 모두 마쳤네요. 정말 수고 많았어요.</p><p>수없이 많은 선지 속에서 핵심어를 찾아낸 힘은 시험이 끝난 뒤에도 남아요. 문제 속 사건 하나하나에는 그 시대를 살아 낸 사람들이 있었다는 것도 기억해 주세요.</p><p>시험장에서도 지금처럼 차분하게, 아는 것부터 하나씩 풀어 가면 돼요. 언제나 응원할게요.</p><p style="text-align:right"><b>도윤쌤이</b></p></article>
  <div class="row"><button class="btn primary" id="map">연표 지도로</button></div>`);
  $('#cast').append(heroSprite(S.p.cls,6),teacher(6));on('#map',map);
}
document.addEventListener('keydown',e=>{if(keyFn&&!e.ctrlKey&&!e.metaKey&&!e.altKey)keyFn(e)});
title();
}
