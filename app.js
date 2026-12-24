(function(){
'use strict';
var Q=window.QUIZ, CFG=window.DRILL_CONFIG||{videos:{}}, KEY='hikkiDrill.v1';
var PR={ans:true,off:{}};
var LET=['ア','イ','ウ','エ','オ'];
var app=document.getElementById('app');
var byId={}; Q.quiz.forEach(function(q){byId[q.id]=q;});
var unitIds=[];Q.exams.forEach(function(e){e.units.forEach(function(u){unitIds.push(u);});});
var examOf={};Q.exams.forEach(function(e){examOf[e.k]=e;});
function ulabel(u){var m=Q.units[u];return m.n+'　'+m.t;}
function theme(k){var e=examOf[k]||examOf.spi;var r=document.documentElement.style;r.setProperty('--g',e.c);r.setProperty('--g2',e.g2);var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',e.c);}
function qsOf(u){return Q.quiz.filter(function(q){return q.unit===String(u);});}
// ---- 保存（スマホの中だけに残る）----
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{r:{}};}catch(e){return {r:{}};}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
function rec(id,ok){var s=load();var r=s.r[id]||{n:0,c:0};r.n++;if(ok)r.c++;r.ok=ok;r.t=Date.now();s.r[id]=r;save(s);}
function wrongIds(){var s=load();return Q.quiz.filter(function(q){return s.r[q.id]&&s.r[q.id].ok===false;}).map(function(q){return q.id;});}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

var EXPL={};
function loadExpl(u){if(EXPL[u]!==undefined)return EXPL[u];EXPL[u]=fetch('expl/'+u+'.json').then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});return EXPL[u];}
var PDFX={cabgab:[['cabgab_gab_jissen','GAB実践編']],ouyou:[['ouyou_gengo','言語編'],['ouyou_higengo','非言語編'],['ouyou_tsuuka','通過算編']],jissen:[['jissen_hi1','非言語①（割合・損益算・仕事算・表）'],['jissen_hi2','非言語②（推論・場合の数・確率・集合）'],['jissen_hi3','非言語③（速さ・料金・資料）'],['jissen_gengo','言語編（長文読解の番外編つき）']]};
function expHtml(q,head){return '<div class="exp xp" data-u="'+esc(q.unit)+'" data-no="'+esc(q.no)+'"'+(head?' data-head="'+esc(head)+'"':'')+'>'+(head?'<b>'+esc(head)+'</b><br>':'<b>解説</b><br>')+esc(q.exp)+'</div>';}
function upgradeExp(root){var ps=[];Array.prototype.forEach.call((root||document).querySelectorAll('.xp'),function(el){var Pm=loadExpl(el.getAttribute('data-u'));if(!Pm||!Pm.then)return;ps.push(Pm.then(function(d){var e=d&&d[el.getAttribute('data-no')];if(!e)return;var hd=el.getAttribute('data-head')||'解説';var h='<b>'+esc(hd)+'</b>';if(e.img)h+='<img class="xfig" alt="図で整理" src="'+e.img+'">';if(e.steps&&e.steps.length){h+='<div class="xh">解き方</div><ol class="xs">'+e.steps.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol>';}if(e.ans)h+='<div class="xa">答え　'+esc(e.ans)+'</div>';if(e.check)h+='<div class="xc">検算　'+esc(e.check)+'</div>';if(e.alt&&e.alt.steps){h+='<div class="xalt"><div class="xalth">'+esc(e.alt.title||'別解')+'</div><ol class="xs">'+e.alt.steps.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol>'+(e.alt.check?'<div class="xc">検算　'+esc(e.alt.check)+'</div>':'')+'</div>';}if(e.point)h+='<div class="xp2"><b>ポイント</b>　'+esc(e.point)+'</div>';el.innerHTML=h;}));});return Promise.all(ps);}
function unitStat(u){var s=load();var a=qsOf(u),d=0,ok=0;a.forEach(function(q){var r=s.r[q.id];if(r){d++;if(r.ok)ok++;}});return {total:a.length,done:d,ok:ok};}
// ---- 画面 ----
var session=null; // {ids:[], i:0, mode:'unit'|'wrong', unit, results:{}}
function sameTab(){
  var sa=false;try{sa=window.navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);}catch(e){}
  if(sa)return;
  var a=document.querySelectorAll('a[target="_blank"][href*=".pdf"],a[target="_blank"][href*="print.html"]');
  for(var i=0;i<a.length;i++){a[i].removeAttribute('target');}
}
function route(){
  route0();
  if(window.TANKI) tfix();
  sameTab();
}
function tfix(){
  var a=document.querySelectorAll('a[href="#/"]');
  for(var i=0;i<a.length;i++){a[i].setAttribute('href','#/short');
    if(a[i].classList.contains('back')) a[i].textContent='← 短期集中コースへ戻る';
    else if(a[i].classList.contains('btn')) a[i].textContent='短期集中コースへ';}
  var hh=location.hash.replace(/^#\/?/,'');
  var fb=document.getElementById('tkhome'),top=(hh===''||hh==='short'||hh==='home');
  if(!fb){fb=document.createElement('a');fb.id='tkhome';fb.href='#/short';fb.textContent='🏠 最初の画面へ戻る';
    fb.style.cssText='position:sticky;top:0;z-index:50;display:block;text-align:center;background:#e8590c;color:#fff;padding:14px 10px;font-weight:700;font-size:18px;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,.3)';
    var ap=document.getElementById('app');ap.parentNode.insertBefore(fb,ap);}
  fb.style.display=top?'none':'block';
  if(hh===''||hh==='short'||hh==='home'){var b=document.querySelector('#app a.back[href="#/short"]');if(b)b.remove();}
}
function route0(){
  clearT();
  var h=location.hash.replace(/^#\/?/,'').split('/');
  window.scrollTo(0,0);
  if(h[0]==='short') return shortPage(h[1]);
  if(window.TANKI&&(h[0]===''||h[0]==='home')) return shortPage();
  if(h[0]==='mock') return mockHome();
  if(h[0]==='mockrun'&&session&&session.mode==='mock'&&!session.done) return mockQ();
  if(h[0]==='mockresult'&&session&&session.mode==='mock'&&session.done) return mockResult();
  if(h[0]==='e'&&examOf[h[1]]) return examPage(h[1]);
  if(h[0]==='u'&&Q.units[h[1]]) return unitIntro(h[1]);
  if(h[0]==='start'&&Q.units[h[1]]) return startUnit(h[1]);
  if(h[0]==='quiz'&&session) return showQ();
  if(h[0]==='wrong') return startWrong();
  if(h[0]==='result'&&session) return showResult();
  if(h[0]==='kita-sensei-2026'){try{localStorage.setItem('hd_teacher','1');}catch(e){}return teacherMsg(true);}
  if(h[0]==='sensei-off'){try{localStorage.removeItem('hd_teacher');}catch(e){}return teacherMsg(false);}
  if(h[0]==='qrb'){if(!isTeacher()){location.hash='#/';return;}return qrBlocks();}
  if(h[0]==='qrs'&&(h[1]==='all'||examOf[h[1]])){if(!isTeacher()){location.hash='#/';return;}return h[1]==='all'?qrsAll():qrsPage(h[1]);}
  if(h[0]==='qr'&&examOf[h[1]]){if(!isTeacher()){location.hash='#/e/'+h[1];return;}return qrExam(h[1]);}
  if(h[0]==='qr'&&Q.units[h[1]]){if(!isTeacher()){location.hash='#/u/'+h[1];return;}return qrPage(h[1]);}
  if(h[0]==='print'&&examOf[h[1]]) return printPage(h[1]);
  if(h[0]==='guide') return guide();
  home();
}
var EI={spi:'🧮',jissen:'🔥',ouyou:'🚀',tama:'🎁',cabgab:'🔐',tg:'🧩',scoa:'📚'};
var EF={spi:'基本の計算・推論・言語。まずはここから',jissen:'本番に近い難しさ。入門編の考え方で解く（追加partつき）',ouyou:'言語・非言語の応用問題と、特別編「通過算」',tama:'四則逆算・図表・長文。時間との勝負',cabgab:'暗算・法則性・暗号。GABの実践問題（長文・図表）もあります',tg:'数列・図形・パズル。独特な出題',scoa:'数理・論理・言語・常識・英語まで幅広い'};
var UI=[['勝敗','🏆'],['比の','⚖️'],['整数','🔢'],['通過','🚆'],['非言語','🧮'],['割合','％'],['損益','💴'],['仕事算','🛠️'],['表','📊'],['図表','📊'],['資料','📊'],['推論','🧠'],['論理','🧠'],['場合の数','🎲'],['確率','🎰'],['集合','⭕'],['速さ','🏃'],['料金','🏷️'],['二語','🔗'],['熟語','🈴'],['語句','📖'],['語彙','📖'],['並べ替え','🔀'],['空欄補充','✏️'],['長文','📄'],['読解','📄'],['趣旨','🎯'],['総合','🏁'],['四則','➕'],['暗算','⚡'],['法則','🔢'],['数列','🔢'],['命令','📋'],['暗号','🔐'],['図形','📐'],['パズル','🧩'],['数理','🧮'],['常識','🌏'],['英語','🔤'],['言語','💬']];
function uicon(u){var t=Q.units[u].n+Q.units[u].t;for(var i=0;i<UI.length;i++)if(t.indexOf(UI[i][0])>=0)return UI[i][1];return '📝';}
function examStat(e){var t={total:0,done:0,ok:0};e.units.forEach(function(u){var x=unitStat(u);t.total+=x.total;t.done+=x.done;t.ok+=x.ok;});return t;}
function introCards(k){var it=((CFG.intro||{})[k])||[],h='';if(!it.length)return '';h+='<div class="card"><b>はじめに（動画・スライド）</b><br><span class="note">問題を解く前に、まず見ておくと全体がつかめます。</span>';it.forEach(function(x,i){h+='<div style="margin-top:8px"><b>第'+i+'回　'+esc(x.t)+'</b><br><a class="btn ghost" href="'+esc(x.v)+'" target="_blank" rel="noopener">▶ 動画</a> <a class="btn ghost" href="'+esc(x.s)+'" target="_blank" rel="noopener">📄 スライド</a></div>';});h+='</div>';if(isTeacher())h+='<a class="btn o" href="qr-spi.html" target="_blank" rel="noopener">📱 動画・スライドのQRコード表（入門編・印刷）</a>';return h;}
function examPage(k){var e=examOf[k];theme(k);
  var h='<a class="back" href="#/">← 試験の一覧へ</a><h1>'+EI[k]+' '+esc(e.name)+'</h1><div class="note">'+esc(EF[k])+'</div>'+(isTeacher()?'<a class="btn o" href="#/qrs/'+k+'">📱 この試験の全単元QRコード（一覧・印刷）</a>':'')+(k==='spi'?introCards(k):'')+(k==='cabgab'&&isTeacher()?'<a class="btn o" href="qr-cabgab.html" target="_blank" rel="noopener">📱 動画・スライドのQRコード表（CAB・GAB・印刷）</a>':'')+(k==='scoa'&&isTeacher()?'<a class="btn o" href="qr-scoa.html" target="_blank" rel="noopener">📱 動画・スライドのQRコード表（SCOA・印刷）</a>':'')+(k==='tg'&&isTeacher()?'<a class="btn o" href="qr-tg.html" target="_blank" rel="noopener">📱 動画・スライドのQRコード表（TG-WEB・印刷）</a>':'')+(k==='tama'&&isTeacher()?'<a class="btn o" href="qr-tama.html" target="_blank" rel="noopener">📱 動画・スライドのQRコード表（玉手箱・印刷）</a>':'')+(k==='jissen'&&isTeacher()?'<a class="btn o" href="qr-jissen.html" target="_blank" rel="noopener">📱 動画・スライドのQRコード表（実践レベル編・印刷）</a>':'')+'<div class="panels u">';
  e.units.forEach(function(u,ui){var st=unitStat(u),m=Q.units[u];if(k==='cabgab'&&ui===0)h+='<h2 style="grid-column:1/-1;margin:6px 0 0">基本編（CAB①〜⑤・GAB①〜③）</h2>';if(u==='gab4')h+='<h2 style="grid-column:1/-1;margin:14px 0 0">GAB 実践編（本番に近い長文・図表）</h2>';var tag=st.done===0?'未挑戦':(st.ok===st.total?'全問正解':st.ok+'/'+st.total+'正解');
    h+='<a class="panel" href="#/u/'+u+'" style="--pc:'+e.c+';--pg:'+e.g2+'"><div class="ic">'+uicon(u)+'</div><div class="pn">'+esc(m.n)+'</div><div class="pf">'+esc(m.t)+'</div><div class="pb"><i style="width:'+(st.total?Math.round(st.done*100/st.total):0)+'%"></i></div><div class="ps">'+st.total+'問・'+tag+'</div></a>';});
  h+='</div><a class="panel prt" href="#/print/'+k+'" style="--pc:'+e.c+';--pg:'+e.g2+'"><div class="ic">🖨️</div><div class="pn">印刷する</div><div class="pf">この問題集を紙で解く（問題編・解答解説編）</div></a>';app.innerHTML=h;}
function home(){
  theme('spi');
  var s=load(),tot=Q.quiz.length,done=0,ok=0;
  Q.quiz.forEach(function(q){var r=s.r[q.id];if(r){done++;if(r.ok)ok++;}});
  var w=wrongIds().length;
  var h='<h1>筆記ドリル</h1><div class="note">動画で見た問題を、自分で解いてみよう。試験ごとに色が違います。（'+esc(CFG.version||'')+'）</div>';
  h+='<div class="stats"><div class="card"><b>'+done+'/'+tot+'</b><span>解いた問題</span></div><div class="card"><b>'+(done?Math.round(ok*100/done)+'%':'－')+'</b><span>今の正解率</span></div><div class="card"><b>'+w+'</b><span>間違えた問題</span></div></div>';
  if(w) h+='<a class="btn o" href="#/wrong">間違えた問題だけ、やり直す（'+w+'問）</a>';
  h+='<a class="mockbtn" href="#/short" style="background:linear-gradient(135deg,#2a9d8f,#1b6f66)"><span class="ic">⚡</span><span><b>短期集中コース</b><br><small>苦手でも大丈夫。1週間・2週間の日割り</small></span></a>';
  h+='<a class="mockbtn" href="#/mock"><span class="ic">⏱</span><span><b>力試し（模擬試験）</b><br><small>本番の制限時間で、ランダムに出題</small></span></a>';
  h+='<h2>試験をえらぶ</h2><div class="panels">';
  Q.exams.forEach(function(e){var t=examStat(e);
    h+='<a class="panel" href="#/e/'+e.k+'" style="--pc:'+e.c+';--pg:'+e.g2+'"><div class="ic">'+EI[e.k]+'</div><div class="pn">'+esc(e.name)+'</div><div class="pf">'+esc(EF[e.k])+'</div><div class="pb"><i style="width:'+(t.total?Math.round(t.done*100/t.total):0)+'%"></i></div><div class="ps">'+t.done+' / '+t.total+'問</div></a>';});
  h+='</div>';
  h+='<a class="btn ghost" href="#/guide">ホーム画面にアイコンを置く方法</a>';
  if(isTeacher()) h+='<a class="btn o" href="#/qrb">📱 試験ブロックのQRコード（1ページ）</a><a class="btn o" style="margin-top:8px" href="#/qrs/all">📱 全単元のQRコード一覧（印刷）</a>';
  h+='<div class="note" style="margin-top:14px">成績は、このスマホの中だけに残ります。ほかの人には見えません。</div>';
  h+='<button class="btn gray" id="reset" style="margin-top:18px;font-size:14px;padding:10px">成績をリセットする</button>';
  app.innerHTML=h;
  document.getElementById('reset').onclick=function(){if(confirm('今までの成績を、すべて消します。よろしいですか？')){save({r:{}});home();}};
}
function shortPage(w){
  theme('spi');
  var SHORT_DATA={"1w": {"n": "1週間コース", "d": "毎日30分。割合・図表・推論を中心に、最低限の土台を作ります。", "days": [{"t": "割合と損益", "u": ["2", "3"], "p": "割合は、すべての計算の土台です。式を書いてから解きます。"}, {"t": "料金・割引", "u": ["11"], "p": "割引・分割払いは、「もとの値段を1」と置くと楽になります。"}, {"t": "図表の読み取り", "u": ["5", "12"], "p": "どの数字を拾うかを、先に決めます。"}, {"t": "推論", "u": ["6"], "p": "条件を、表や図に書き出します。頭の中だけで解かない。"}, {"t": "言語（語彙・長文）", "u": ["13", "14", "16"], "p": "語彙は暗記で点になります。長文は、設問を先に読みます。"}, {"t": "計算スピード", "u": ["tama1", "tama2"], "p": "計算は、速さが勝負です。時間を測って解きます。"}, {"t": "模擬・時間配分", "u": ["wrong", "mock"], "p": "間違えた問題をやり直し、最後に力試しで時間配分をつかみます。"}]}, "2w": {"n": "2週間コース", "d": "毎日30分。復習日つき。場合の数・速さ・数列・長文も入ります。", "days": [{"t": "割合", "u": ["2"], "p": "割合は、すべての計算の土台です。"}, {"t": "損益", "u": ["3"], "p": "原価・定価・売価の順に、式を書きます。"}, {"t": "料金・割引", "u": ["11"], "p": "もとの値段を1と置きます。"}, {"t": "計算スピード①", "u": ["tama1"], "p": "時間を測って解きます。"}, {"t": "表の読み取り", "u": ["5"], "p": "どの数字を拾うかを、先に決めます。"}, {"t": "資料の読み取り", "u": ["12"], "p": "設問を先に読んでから、資料を見ます。"}, {"t": "復習日", "u": ["wrong"], "p": "今週間違えた問題だけを、やり直します。"}, {"t": "推論", "u": ["6"], "p": "条件を、表や図に書き出します。"}, {"t": "計算スピード②", "u": ["tama2"], "p": "1問ごとの時間を意識します。"}, {"t": "語彙", "u": ["13", "14"], "p": "暗記で点になります。すき間時間にも。"}, {"t": "長文", "u": ["16", "gab1"], "p": "設問を先に読みます。GAB形式は、本文に書いてあるかで決めます。"}, {"t": "場合の数・速さ", "u": ["7", "10"], "p": "式の立て方の型を覚えます。"}, {"t": "数列＋復習", "u": ["tg1", "wrong"], "p": "規則を見つける練習です。そのあと、間違いをやり直します。"}, {"t": "総合模擬", "u": ["mock"], "p": "本番と同じ時間で、力試しをします。"}]}};
  var K='hd_short_';
  function ld(k){try{return JSON.parse(localStorage.getItem(K+k)||'[]');}catch(e){return [];}}
  function sv(k,a){try{localStorage.setItem(K+k,JSON.stringify(a));}catch(e){}}
  var h='';
  if(!SHORT_DATA[w]){
    h='<a class="back" href="#/">← 最初の画面へ</a><h1>⚡ 短期集中コース</h1><div class="note">筆記試験が苦手でも、短い期間で、土台を作るコースです。毎日30分、日割りの順に進めるだけです。SPIの入門編を中心に、優先順位の高い単元から並べています。</div>';
    var sc=CFG.short||{};if(sc.v||sc.s){h+='<div class="card"><b>まず、使い方を見る</b><br><span class="note">コースの進め方を、動画とスライドで説明しています。</span>'+(sc.v?'<a class="btn ghost" style="margin-top:8px" href="'+esc(sc.v)+'" target="_blank" rel="noopener">▶ 使い方の動画を見る</a>':'')+(sc.s?'<a class="btn ghost" style="margin-top:8px" href="'+esc(sc.s)+'" target="_blank" rel="noopener">📄 使い方のスライド（PDF）を開く</a>':'')+'</div>';}
    ['1w','2w'].forEach(function(k){var p=SHORT_DATA[k],n=ld(k).length;
      h+='<a class="panel" href="#/short/'+k+'" style="--pc:#c85f00;--pg:#fdebd6;display:block;margin:12px 0"><div class="ic">'+(k==='1w'?'🚀':'📅')+'</div><div class="pn">'+esc(p.n)+'</div><div class="pf">'+esc(p.d)+'</div><div class="pb"><i style="width:'+Math.round(n*100/p.days.length)+'%"></i></div><div class="ps">'+n+' / '+p.days.length+'日 完了</div></a>';});
    h+='<h2>ロードマップ</h2><div class="note">全体の流れが、1枚で見られます。画像をタップすると、大きく見られます。</div>';
    [['roadmap_simple.webp','簡易版','まず全体をつかむ'],['roadmap_detail.webp','詳細版','日割りまで、全部入り']].forEach(function(r){h+='<div class="card"><b>'+r[1]+'</b>　<span class="note">'+r[2]+'</span><a href="'+r[0]+'" target="_blank" rel="noopener"><img src="'+r[0]+'" alt="ロードマップ '+r[1]+'" loading="lazy" style="width:100%;border-radius:8px;margin-top:8px;border:1px solid #ddd"></a><a class="btn ghost" style="margin-top:8px" href="roadmap-print.html?i='+r[0]+'" target="_blank" rel="noopener">🖨️ 印刷する（A4横）</a></div>';});
    h+='<a class="btn" href="print/tanki_slides_1w.pdf" target="_blank" rel="noopener">📑 1週間コースのスライド集を印刷（PDF・4面）</a> <a class="btn" href="print/tanki_slides_2w.pdf" target="_blank" rel="noopener">📑 2週間コースのスライド集を印刷（PDF・4面）</a> <a class="btn" href="print/tanki_1w.pdf" target="_blank" rel="noopener">🖨️ 1週間コースの問題集を印刷（PDF）</a> <a class="btn" href="print/tanki_2w.pdf" target="_blank" rel="noopener">🖨️ 2週間コースの問題集を印刷（PDF）</a> <a class="btn ghost" href="print/tanki_qr_1w.pdf" target="_blank" rel="noopener">🖨️ 1週間コースのQR一覧を印刷</a> <a class="btn ghost" href="print/tanki_qr_2w.pdf" target="_blank" rel="noopener">🖨️ 2週間コースのQR一覧を印刷</a> <a class="btn ghost" href="short-print.html" target="_blank" rel="noopener">🖨️ 日割り表を印刷する（1枚）</a><div class="note" style="margin-top:12px">※ 出題される内容は、企業・年度・受検方式で変わります。志望企業の試験名を、先に確かめてください。</div>';
    h+='<button class="btn gray" id="rsall" style="margin-top:18px;font-size:14px;padding:10px">すべてのコースを、はじめからやり直す（リセット）</button>';
    app.innerHTML=h;
    document.getElementById('rsall').onclick=function(){if(!confirm('1週間・2週間コースの「終わった」の印と、今までの問題の成績を、すべて消します。よろしいですか？'))return;
      sv('1w',[]);sv('2w',[]);save({r:{}});shortPage();};
    return;}
  var p=SHORT_DATA[w],dn=ld(w);
  h='<a class="back" href="#/short">← コースの選択へ</a><h1>'+esc(p.n)+'</h1><div class="note">'+esc(p.d)+'<br>終わった日は、「終わった」を押します。</div>';
  h+='<div class="card"><b>'+dn.length+' / '+p.days.length+'日 完了</b></div>';
  p.days.forEach(function(d,i){var fin=dn.indexOf(i)>=0;
    h+='<div class="card" style="'+(fin?'opacity:.6;':'')+'"><b>'+(i+1)+'日目　'+esc(d.t)+(fin?'　✅':'')+'</b><br><span class="note">'+esc(d.p)+'</span>';
    d.u.forEach(function(u){
      if(u==='wrong'){var wn=wrongIds().length;h+='<a class="btn ghost" style="margin-top:8px" href="#/wrong">🔁 間違えた問題をやり直す（'+wn+'問）</a>';}
      else if(u==='mock'){h+='<a class="btn o" style="margin-top:8px" href="#/mock">⏱ 力試し（模擬試験）</a>';}
      else if(Q.units[u]){var st=unitStat(u);h+='<a class="btn ghost" style="margin-top:8px" href="#/u/'+u+'">'+esc(ulabel(u))+'（'+st.ok+'/'+st.total+'正解）</a>';}
    });
    h+='<button class="btn gray" data-d="'+i+'" style="margin-top:8px;font-size:14px;padding:10px">'+(fin?'もどす':'終わった')+'</button></div>';});
  h+='<a class="btn" href="print/tanki_slides_'+w+'.pdf" target="_blank" rel="noopener">📑 このコースのスライド集を印刷（PDF・4面）</a> <a class="btn" href="print/tanki_'+w+'.pdf" target="_blank" rel="noopener">🖨️ このコースの問題集を印刷（PDF）</a> <a class="btn ghost" href="print/tanki_qr_'+w+'.pdf" target="_blank" rel="noopener">🖨️ このコースのQR一覧を印刷</a> <a class="btn ghost" href="short-print.html" target="_blank" rel="noopener">🖨️ 日割り表を印刷する（1枚）</a>';
  h+='<button class="btn gray" id="rs" style="margin-top:18px;font-size:14px;padding:10px">このコースを、はじめからやり直す（リセット）</button>';
  app.innerHTML=h;
  document.getElementById('rs').onclick=function(){if(!confirm('「'+p.n+'」の、「終わった」の印と、このコースの問題の成績を、すべて消します。よろしいですか？'))return;
    sv(w,[]);var s0=load();p.days.forEach(function(d){d.u.forEach(function(u){if(Q.units[u])qsOf(u).forEach(function(q){delete s0.r[q.id];});});});save(s0);shortPage(w);};
  Array.prototype.forEach.call(app.querySelectorAll('button[data-d]'),function(b){b.onclick=function(){var i=+b.getAttribute('data-d'),a=ld(w),x=a.indexOf(i);if(x>=0)a.splice(x,1);else a.push(i);sv(w,a);shortPage(w);};});
}
function unitIntro(u){
  var st=unitStat(u),v=(CFG.videos||{})[u],ex=examOf[Q.units[u].x];theme(ex.k);
  var h='<h1>'+esc(ulabel(u))+'</h1><div class="note">'+esc(ex.name)+'　'+st.total+'問（動画で一緒に解いた問題と同じです）</div>';
  if(isTeacher()) h+='<a class="btn o" href="#/qr/'+u+'">📱 この単元のQRコード（印刷・投影）</a>';
  h+='<div class="card"><b>① 動画を見る</b><br>';
  h+=v?'<a class="btn ghost" href="'+esc(v)+'" target="_blank" rel="noopener">▶ この回の動画を見る</a>':'<span class="note">この回の動画は、準備中です。</span>';
  var sd=(CFG.slides||{})[u];if(sd)h+='<a class="btn ghost" style="margin-top:8px" href="'+esc(sd)+'" target="_blank" rel="noopener">📄 この回のスライド（PDF）を開く</a>';
  h+='</div><div class="card"><b>② 自分で解く</b><br><span class="note">1問ごとに、正解・不正解と解説が出ます。</span></div>';
  h+='<a class="btn" href="#/start/'+u+'">問題を始める</a><a class="btn ghost" href="#/e/'+ex.k+'">回の一覧へ</a>';
  app.innerHTML=h;
}
function startUnit(u){theme(Q.units[u].x);session={ids:qsOf(u).map(function(q){return q.id;}),i:0,mode:'unit',unit:u,results:{}};location.hash='#/quiz';}
function startWrong(){theme('spi');var ids=wrongIds();if(!ids.length){location.hash='#/';return;}session={ids:ids,i:0,mode:'wrong',results:{}};location.hash='#/quiz';}
function showQ(){
  var id=session.ids[session.i];var q=byId[id];var answered=session.results[id]!==undefined;
  theme(session.mode==='wrong'?'spi':q.x);var LB=q.lb||LET;
  var title=session.mode==='wrong'?'間違えた問題のやり直し':(q.x==='spi'?examOf[q.x].name+'　':'')+ulabel(q.unit);
  var h='<div class="qhead"><span>'+esc(title)+'</span><span>'+(session.i+1)+' / '+session.ids.length+'</span></div><div class="bar"><i style="width:'+Math.round((session.i+(answered?1:0))*100/session.ids.length)+'%"></i></div>';
  if(session.mode==='wrong') h+='<div class="note" style="color:'+examOf[q.x].c+'">（'+esc(ulabel(q.unit))+'　問'+q.no+'）</div>';
  if(q.ctx){h+='<div class="ctx">'+(q.isCtxHtml?q.ctx:'<p>'+esc(q.ctx)+'</p>')+'</div>';}
  if(q.h){h+='<div class="qb">'+q.h+'</div>';}else h+='<div class="q">'+esc(q.q)+'</div>';
  if(q.stmts){h+='<ul class="stmts">'+q.stmts.map(function(s,i){return '<li>'+LET[i]+'　'+esc(s)+'</li>';}).join('')+'</ul>';}
  q.opts.forEach(function(o,i){
    var cls='opt',dis='';
    if(answered){dis=' disabled';var pick=session.results[id].pick;if(i===q.ans)cls+=' ok';else if(i===pick)cls+=' ng';}
    h+='<button class="'+cls+'" data-i="'+i+'"'+dis+'><span class="k">'+LB[i]+'</span><span>'+esc(o)+'</span></button>';
  });
  if(answered){var r=session.results[id];
    h+='<div class="res '+(r.ok?'ok':'ng')+'">'+(r.ok?'⭕ 正解！':'❌ ざんねん。正解は「'+LB[q.ans]+'」です。')+'</div>';
    h+=expHtml(q,'解説');
    var last=session.i===session.ids.length-1;
    h+='<div class="dock"><div class="in"><button class="btn o" id="next">'+(last?'結果を見る':'次の問題へ')+'</button></div></div>';
  }
  app.innerHTML=h;upgradeExp(app);
  if(!answered){Array.prototype.forEach.call(app.querySelectorAll('.opt'),function(b){b.onclick=function(){
    var i=+b.getAttribute('data-i');var ok=i===q.ans;session.results[id]={pick:i,ok:ok};rec(id,ok);showQ();
    var res=app.querySelector('.res');if(res)res.scrollIntoView({behavior:'smooth',block:'center'});};});}
  else{document.getElementById('next').onclick=function(){if(session.i<session.ids.length-1){session.i++;showQ();window.scrollTo(0,0);}else{location.hash='#/result';}};}
}
function showResult(){
  if(session.mode==='unit')theme(Q.units[session.unit].x);
  var ids=session.ids,ok=0;ids.forEach(function(id){if(session.results[id]&&session.results[id].ok)ok++;});
  var h='<h1>結果</h1><div class="score"><b>'+ok+'</b><span> / '+ids.length+'問 正解</span></div>';
  h+='<div class="rl">'+ids.map(function(id){var q=byId[id],r=session.results[id];return '<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #eee;font-size:15px"><span class="m '+(r&&r.ok?'ok':'ng')+'" style="width:24px;font-weight:700">'+(r&&r.ok?'⭕':'❌')+'</span><span>'+esc(Q.units[q.unit].n)+' 問'+q.no+'　'+esc((q.q||'並べ替え').slice(0,30))+'</span></div>';}).join('')+'</div>';
  var w=wrongIds().length;
  if(w) h+='<a class="btn o" href="#/wrong">間違えた問題だけ、やり直す（'+w+'問）</a>';
  if(session.mode==='unit'){var nx=unitIds[unitIds.indexOf(session.unit)+1];
    h+='<a class="btn ghost" href="#/start/'+session.unit+'">この回を、もう一度</a>';
    if(nx&&Q.units[nx].x===Q.units[session.unit].x) h+='<a class="btn ghost" href="#/u/'+nx+'">次へ（'+esc(Q.units[nx].n)+'）</a>';}
  h+='<a class="btn ghost" href="#/">ホームへ</a>';
  app.innerHTML=h;
}
function guide(){
  app.innerHTML='<h1>ホーム画面にアイコンを置く</h1><div class="note">一度やっておくと、アプリのように、すぐ開けます。</div>'+
  '<h2>iPhone（Safari）</h2><ol class="guide"><li>Safariで、このページを開く（ほかのアプリの中ではなく、Safariで）。</li><li>画面の下の「共有」ボタン（四角から矢印が出ている印）を押す。</li><li>「ホーム画面に追加」を選ぶ。</li><li>「追加」を押す。</li></ol>'+
  '<h2>Android（Chrome）</h2><ol class="guide"><li>Chromeで、このページを開く。</li><li>右上の「︙」（3つの点）を押す。</li><li>「ホーム画面に追加」（または「アプリをインストール」）を選ぶ。</li><li>「追加」を押す。</li></ol>'+
  '<div class="card note">ホーム画面のアイコンから開くと、全画面で使えます。成績は、このスマホの中に残ります。</div><a class="btn ghost" href="#/">ホームへ</a>';
}
// ================= 力試し（模擬試験） =================
var MKEY='hikkiDrill.mock.v1', mockTimer=null, mockSel={x:'spi',n:15};
var MOCKEX=[{k:'spi',name:'SPI（実践レベル以上）',th:'jissen',ic:'🧮'},{k:'tama',name:'玉手箱',th:'tama',ic:'🎁'},{k:'cabgab',name:'CAB・GAB',th:'cabgab',ic:'🔐'},{k:'tg',name:'TG-WEB',th:'tg',ic:'🧩'},{k:'scoa',name:'SCOA',th:'scoa',ic:'📚'}];
function mockEx(k){for(var i=0;i<MOCKEX.length;i++)if(MOCKEX[i].k===k)return MOCKEX[i];return MOCKEX[0];}
function clearT(){if(mockTimer){clearInterval(mockTimer);mockTimer=null;}}
function mpool(k){return Q.quiz.filter(function(q){if(k==='spi')return q.x==='jissen'||q.x==='ouyou';return q.x===k&&Q.units[q.unit].t.indexOf('基本')<0;});}
function qsec(q){var m=(CFG.mockSec||{})[q.unit];return m||45;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function mmss(s){s=Math.max(0,Math.round(s));var m=Math.floor(s/60),r=s%60;return m+':'+(r<10?'0':'')+r;}
function mhist(){try{return JSON.parse(localStorage.getItem(MKEY))||[];}catch(e){return [];}}
function mockHome(){
  theme(mockEx(mockSel.x).th);
  var pool=mpool(mockSel.x),n=Math.min(mockSel.n,pool.length);
  var est=shuffle(pool).slice(0,n).reduce(function(a,q){return a+qsec(q);},0);
  var h='<a class="back" href="#/">← トップへ</a><h1>⏱ 力試し（模擬試験）</h1><div class="note">本番に近い制限時間で、ランダムに出題します。解いている間は、正解は表示されません。終わってから、まとめて結果と解説が出ます。</div>';
  h+='<h2>試験をえらぶ</h2><div class="tog">';
  MOCKEX.forEach(function(e){h+='<button data-x="'+e.k+'" class="'+(e.k===mockSel.x?'on':'')+'">'+e.ic+' '+esc(e.name)+'</button>';});
  h+='</div><h2>問題数</h2><div class="tog">';
  [15,30].forEach(function(c){h+='<button data-n="'+c+'" class="'+(c===mockSel.n?'on':'')+'">'+c+'問</button>';});
  h+='</div><div class="card" style="margin-top:16px"><b>制限時間のめやす：約'+Math.round(est/60)+'分</b><br><span class="note">（各試験の「1問あたりの本番の目安」の合計です。問題によって前後します）'+(mockSel.x==='spi'?'<br>出題範囲：実践レベル編・応用編（入門編は入りません）':'<br>出題範囲：基本編をのぞく問題')+'</span></div>';
  h+='<button class="btn o" id="mstart">試験を始める</button>';
  var hs=mhist();
  if(hs.length){h+='<h2>最近の結果</h2>';hs.forEach(function(r){var d=new Date(r.t);h+='<div class="card" style="display:flex;justify-content:space-between"><span>'+(d.getMonth()+1)+'/'+d.getDate()+'　'+esc(r.name)+'　'+r.total+'問</span><b>'+r.ok+'/'+r.total+'（'+Math.round(r.ok*100/r.total)+'%）</b></div>';});}
  app.innerHTML=h;
  Array.prototype.forEach.call(app.querySelectorAll('.tog button'),function(b){b.onclick=function(){if(b.getAttribute('data-x'))mockSel.x=b.getAttribute('data-x');if(b.getAttribute('data-n'))mockSel.n=+b.getAttribute('data-n');mockHome();};});
  document.getElementById('mstart').onclick=startMock;
}
function startMock(){
  var pool=mpool(mockSel.x),n=Math.min(mockSel.n,pool.length),ids=shuffle(pool).slice(0,n).map(function(q){return q.id;});
  var tot=ids.reduce(function(a,id){return a+qsec(byId[id]);},0);
  session={mode:'mock',ids:ids,i:0,ans:{},t0:Date.now(),limit:tot*1000,x:mockSel.x,done:false};
  location.hash='#/mockrun';
}
function qBodyHtml(q,LB){
  var h='';
  if(q.ctx){h+='<div class="ctx">'+(q.isCtxHtml?q.ctx:'<p>'+esc(q.ctx)+'</p>')+'</div>';}
  if(q.h){h+='<div class="qb">'+q.h+'</div>';}else h+='<div class="q">'+esc(q.q)+'</div>';
  if(q.stmts){h+='<ul class="stmts">'+q.stmts.map(function(s,i){return '<li>'+LET[i]+'　'+esc(s)+'</li>';}).join('')+'</ul>';}
  return h;
}
function mockQ(){
  clearT();
  var id=session.ids[session.i],q=byId[id],LB=q.lb||LET,ex=mockEx(session.x);theme(ex.th);
  var h='<div class="qhead"><span>力試し　'+esc(ex.name)+'</span><span>'+(session.i+1)+' / '+session.ids.length+'</span></div><div class="mtimer" id="tm">--:--</div><div class="bar"><i style="width:'+Math.round((session.i+1)*100/session.ids.length)+'%"></i></div>';
  h+=qBodyHtml(q,LB);
  q.opts.forEach(function(o,i){h+='<button class="opt'+(session.ans[id]===i?' sel':'')+'" data-i="'+i+'"><span class="k">'+LB[i]+'</span><span>'+esc(o)+'</span></button>';});
  var last=session.i===session.ids.length-1;
  h+='<div class="dock"><div class="in" style="display:flex;gap:8px">'+(session.i>0?'<button class="btn ghost" id="mprev" style="flex:1">前へ</button>':'')+'<button class="btn o" id="mnext" style="flex:2">'+(last?'終了して結果を見る':'次へ')+'</button></div></div>';
  h+='<button class="btn gray" id="mquit" style="font-size:14px;padding:10px;margin-bottom:90px">途中で終わって結果を見る</button>';
  app.innerHTML=h;
  Array.prototype.forEach.call(app.querySelectorAll('.opt'),function(b){b.onclick=function(){session.ans[id]=+b.getAttribute('data-i');Array.prototype.forEach.call(app.querySelectorAll('.opt'),function(x){x.classList.remove('sel');});b.classList.add('sel');};});
  document.getElementById('mnext').onclick=function(){if(last){finishMock(false);}else{session.i++;mockQ();window.scrollTo(0,0);}};
  var pv=document.getElementById('mprev');if(pv)pv.onclick=function(){session.i--;mockQ();window.scrollTo(0,0);};
  document.getElementById('mquit').onclick=function(){if(confirm('ここで終わって、結果を見ますか？（答えていない問題は、不正解になります）'))finishMock(false);};
  function tick(){var rem=session.limit-(Date.now()-session.t0),el=document.getElementById('tm');if(!el)return;el.textContent='残り '+mmss(rem/1000);el.className='mtimer'+(rem<60000?' low':'');if(rem<=0){finishMock(true);}}
  tick();mockTimer=setInterval(tick,1000);
}
function finishMock(timeup){
  if(session.done)return;clearT();session.done=true;session.timeup=timeup;
  session.elapsed=Math.min(Date.now()-session.t0,session.limit);
  var ok=0;session.ids.forEach(function(id){var q=byId[id],a=session.ans[id],g=(a!==undefined&&a===q.ans);if(g)ok++;rec(id,g);});
  session.ok=ok;
  var hs=mhist();hs.unshift({t:Date.now(),name:mockEx(session.x).name,ok:ok,total:session.ids.length,sec:Math.round(session.elapsed/1000)});
  try{localStorage.setItem(MKEY,JSON.stringify(hs.slice(0,5)));}catch(e){}
  location.hash='#/mockresult';
}
function mockResult(){
  clearT();var ex=mockEx(session.x);theme(ex.th);
  var N=session.ids.length,ok=session.ok,un=session.ids.filter(function(id){return session.ans[id]===undefined;}).length;
  var h='<h1>力試しの結果</h1><div class="note">'+esc(ex.name)+'　'+N+'問'+(session.timeup?'　<b style="color:#c0392b">⏰ 時間切れでした</b>':'')+'</div>';
  h+='<div class="score"><b>'+ok+'</b><span> / '+N+'問 正解（'+Math.round(ok*100/N)+'%）</span></div>';
  h+='<div class="stats"><div class="card"><b>'+mmss(session.elapsed/1000)+'</b><span>かかった時間</span></div><div class="card"><b>'+mmss(session.limit/1000)+'</b><span>制限時間</span></div><div class="card"><b>'+un+'</b><span>答えていない問題</span></div></div>';
  var g={},ord=[];session.ids.forEach(function(id){var q=byId[id];if(!g[q.unit]){g[q.unit]={n:0,ok:0};ord.push(q.unit);}g[q.unit].n++;if(session.ans[id]!==undefined&&session.ans[id]===q.ans)g[q.unit].ok++;});
  h+='<h2>単元ごと</h2>';
  ord.forEach(function(u){var x=g[u];h+='<div class="card" style="display:flex;justify-content:space-between;gap:8px"><span>'+esc(ulabel(u))+'</span><b style="white-space:nowrap">'+x.ok+' / '+x.n+(x.ok===x.n?' ⭕':'')+'</b></div>';});
  h+='<h2>1問ずつ見直す</h2>';
  session.ids.forEach(function(id,k){var q=byId[id],LB=q.lb||LET,a=session.ans[id],g2=(a!==undefined&&a===q.ans);
    h+='<details class="rv"><summary>'+(g2?'⭕':(a===undefined?'⏳':'❌'))+' '+(k+1)+'. '+esc(ulabel(q.unit))+'　問'+q.no+'</summary>'+qBodyHtml(q,LB);
    q.opts.forEach(function(o,i){var c='opt';if(i===q.ans)c+=' ok';else if(i===a)c+=' ng';h+='<div class="'+c+'" style="cursor:default"><span class="k">'+LB[i]+'</span><span>'+esc(o)+'</span></div>';});
    h+=expHtml(q,(g2?'正解です':(a===undefined?'答えていません':'あなたの答え：'+LB[a]))+'　正解：'+LB[q.ans])+'</details>';});
  var w=wrongIds().length;
  if(w)h+='<a class="btn o" href="#/wrong">間違えた問題だけ、やり直す（'+w+'問）</a>';
  h+='<button class="btn" id="again">同じ設定で、もう一度</button><a class="btn ghost" href="#/mock">力試しの設定へ</a><a class="btn ghost" href="#/">トップへ</a>';
  app.innerHTML=h;upgradeExp(app);
  document.getElementById('again').onclick=startMock;
}

window.addEventListener('hashchange',route);
route();
if('serviceWorker' in navigator && location.protocol.indexOf('http')===0){navigator.serviceWorker.register('./sw.js').catch(function(){});}
// ---- 印刷 ----
function printBody(k){var e=examOf[k];var h='<div class="pcover"><h1>'+esc(e.name)+'　問題集</h1><div>就活の木　筆記ドリル</div></div>';
  var us=e.units.filter(function(u){return !PR.off[u];});
  us.forEach(function(u,ui){var qs=qsOf(u);h+='<h3 class="pu'+(ui>0?' brk':'')+'">'+esc(ulabel(u))+'（'+qs.length+'問）　問題</h3>';
    qs.forEach(function(q){var LB=q.lb||LET;
      h+='<div class="pq"><div class="pno">問'+esc(q.no)+'</div>'+qBodyHtml(q,LB)+'<ol class="po">'+q.opts.map(function(o,i){return '<li><span class="k">'+LB[i]+'</span>'+esc(o)+'</li>';}).join('')+'</ol></div>';});
    if(PR.ans){h+='<h3 class="pu brk">'+esc(ulabel(u))+'　解説</h3>';
      qs.forEach(function(q){var LB=q.lb||LET;h+='<div class="pa">'+expHtml(q,'問'+q.no+'　答え：'+LB[q.ans])+'</div>';});}});
  return h;}
function printReady(){var b=document.getElementById('pbody');return upgradeExp(b).then(function(){var im=Array.prototype.slice.call(b.querySelectorAll('img'));return Promise.all(im.map(function(i){return i.complete?1:new Promise(function(r){i.onload=i.onerror=r;});}));});}
function isTeacher(){try{return localStorage.getItem('hd_teacher')==='1';}catch(e){return false;}}
function teacherMsg(on){app.innerHTML='<h1>'+(on?'先生モードを、入れました':'先生モードを、切りました')+'</h1><div class="note">'+(on?'この端末では、各単元の画面に、QRコードのボタンが出ます。':'この端末では、QRコードのボタンは出ません。')+'</div><a class="btn" href="#/">トップへ</a>';}
function qrCell(e,big){var q=qrcode(0,'M');q.addData(location.href.split('#')[0]+'#/e/'+e.k);q.make();
  return '<div class="qcell qall"><div class="qn2">'+esc(e.name)+'（全体）</div><div class="qimg2">'+q.createSvgTag({cellSize:10,margin:2,scalable:true})+'</div><div class="qa">読み取ると、この問題集の一覧が開きます'+(big?'　<a href="#/qr/'+e.k+'">大きく表示</a>':'')+'</div></div>';}
function qrExam(k){var e=examOf[k];theme(k);var q=qrcode(0,'M');q.addData(location.href.split('#')[0]+'#/e/'+k);q.make();
  app.innerHTML='<div class="noprint"><a class="back" href="#/qrs/'+k+'">← QR一覧へ戻る</a></div><div class="qrsheet"><div class="qx">就活の木　筆記ドリル</div><div class="qn">'+esc(e.name)+'（全体）</div><div class="qimg">'+q.createSvgTag({cellSize:10,margin:2,scalable:true})+'</div><div class="qm">スマホのカメラで読み取ると、'+esc(e.name)+'の一覧が開きます</div><div class="qc">© 就活の木　北山 四郎　無断転載・再配布を禁じます</div></div><div class="noprint"><button class="btn o" id="qrp">このQRコードを印刷する</button></div>';
  document.getElementById('qrp').onclick=function(){window.print();};}
function qrBlocks(){theme('spi');var base=location.href.split('#')[0];
  var h='<div class="noprint"><a class="back" href="#/">← トップへ戻る</a><h1>📱 試験ブロックのQRコード</h1><div class="note">スマホで読み取ると、その試験の回の一覧が開きます。A4の1ページに、すべてのブロックが入ります。</div><button class="btn o" id="qrp">印刷する</button></div><div class="qgrid qblk">';
  Q.exams.forEach(function(e){var q=qrcode(0,'M');q.addData(base+'#/e/'+e.k);q.make();
    h+='<div class="qcell qb" style="--pc:'+e.c+'"><div class="qn2">'+EI[e.k]+' '+esc(e.name)+'</div><div class="qimg2">'+q.createSvgTag({cellSize:10,margin:2,scalable:true})+'</div><div class="qa">'+esc(EF[e.k])+'</div></div>';});
  h+='</div><div class="qc">© 就活の木　北山 四郎　無断転載・再配布を禁じます</div>';
  app.innerHTML=h;document.getElementById('qrp').onclick=function(){window.print();};}
function qrsAll(){theme('spi');var base=location.href.split('#')[0];
  var h='<div class="noprint"><a class="back" href="#/">← トップへ戻る</a><h1>📱 全単元のQRコード一覧</h1><div class="note">スマホで読み取ると、その単元の画面が開きます。試験ごとに、1ページ6つずつ印刷されます。</div><button class="btn o" id="qrp">印刷する</button></div>';
  Q.exams.forEach(function(e){h+='<h2 class="qexh">'+esc(e.name)+'</h2><div class="qgrid">'+qrCell(e,false);
    e.units.forEach(function(u){var q=qrcode(0,'M');q.addData(base+'#/u/'+u);q.make();
      h+='<div class="qcell"><div class="qn2">'+esc(ulabel(u))+'</div><div class="qimg2">'+q.createSvgTag({cellSize:10,margin:2,scalable:true})+'</div></div>';});h+='</div>';});
  h+='<div class="qc">© 就活の木　北山 四郎　無断転載・再配布を禁じます</div>';
  app.innerHTML=h;document.getElementById('qrp').onclick=function(){window.print();};}
function qrsPage(k){var e=examOf[k];theme(k);var base=location.href.split('#')[0];
  var h='<div class="noprint"><a class="back" href="#/e/'+k+'">← '+esc(e.name)+'へ戻る</a><h1>📱 '+esc(e.name)+'　QRコード一覧</h1><div class="note">一番目が「全体」のQRです（読み取ると回の一覧が開く）。そのあとが各回のQRです。1ページに6つずつ印刷されます。</div><button class="btn o" id="qrp">印刷する</button></div><div class="qgrid">'+qrCell(e,true);
  e.units.forEach(function(u){var q=qrcode(0,'M');q.addData(base+'#/u/'+u);q.make();
    h+='<div class="qcell"><div class="qn2">'+esc(ulabel(u))+'</div><div class="qimg2">'+q.createSvgTag({cellSize:10,margin:2,scalable:true})+'</div><div class="qa"><a href="#/qr/'+u+'">大きく表示</a></div></div>';});
  h+='</div><div class="qc">© 就活の木　北山 四郎　無断転載・再配布を禁じます</div>';
  app.innerHTML=h;document.getElementById('qrp').onclick=function(){window.print();};}
function qrPage(u){var ex=examOf[Q.units[u].x];theme(ex.k);
  var url=location.href.split('#')[0]+'#/u/'+u,q=qrcode(0,'M');q.addData(url);q.make();
  var svg=q.createSvgTag({cellSize:10,margin:2,scalable:true});
  app.innerHTML='<div class="noprint"><a class="back" href="#/u/'+u+'">← 単元の画面へ戻る</a></div>'
   +'<div class="qrsheet"><div class="qx">'+esc(ex.name)+'</div><div class="qn">'+esc(ulabel(u))+'</div><div class="qimg">'+svg+'</div>'
   +'<div class="qm">スマホのカメラで読み取ると、この単元の問題が開きます</div><div class="qc">© 就活の木　北山 四郎　無断転載・再配布を禁じます</div></div>'
   +'<div class="noprint"><button class="btn o" id="qrp">このQRコードを印刷する</button><div class="note">プロジェクターに映すときは、この画面をそのまま使えます（画面を全画面にすると見やすくなります）。</div></div>';
  document.getElementById('qrp').onclick=function(){window.print();};}
function printPage(k){var e=examOf[k];theme(k);
  var h='<div class="noprint"><a class="back" href="#/e/'+k+'">← '+esc(e.name)+'へ戻る</a><h1>🖨️ 印刷する</h1><a class="btn o" href="print/'+k+'.pdf" target="_blank" rel="noopener">📘 目次・ページ番号つきの問題集（PDF）を開く</a>'+((PDFX[k]||[]).map(function(x){return '<a class="btn o" style="margin-top:8px" href="print/'+x[0]+'.pdf" target="_blank" rel="noopener">📗 '+x[1]+'だけの小冊子（PDF）を開く</a>';}).join(''))+(({jissen:1,ouyou:1,tg:1})[k]?'<a class="btn o" style="margin-top:8px" href="print/betsukai.pdf" target="_blank" rel="noopener">📘 別解：連立方程式の小冊子（全13問・PDF）を開く</a>':'')+'<div class="note">おすすめ。開いたPDFを、そのまま印刷（または保存）できます。表紙・もくじ・ページ番号つきで、各単元ごとに、問題のあとに図つきの解説が続きます。</div><h2 style="margin-top:24px">単元を選んで印刷（かんたん版）</h2><div class="note">印刷したい単元を選び、「印刷する」を押します。各単元は「問題→図つきの解説」の順に並びます。各ページの下にページ番号が入りますが、もくじはありません（Chrome・Edge）。スマホでは「PDFで保存」も選べます。</div>';
  h+='<label class="pck"><input type="checkbox" id="pans"'+(PR.ans?' checked':'')+'> 図つきの解説もつける（各単元の問題のあと）</label>';
  e.units.forEach(function(u){h+='<label class="pck"><input type="checkbox" class="pu-c" data-u="'+u+'"'+(PR.off[u]?'':' checked')+'> '+esc(ulabel(u))+'（'+qsOf(u).length+'問）</label>';});
  h+='<button class="btn o" id="doprint">印刷する</button></div><div id="pbody">'+printBody(k)+'</div>';
  app.innerHTML=h;
  var ps=document.getElementById('pgstyle');if(!ps){ps=document.createElement('style');ps.id='pgstyle';document.head.appendChild(ps);}
  ps.textContent='@media print{@page{@bottom-center{content:"筆記ドリル　'+e.name.replace(/["\\]/g,'')+'　　" counter(page) " / " counter(pages);font-size:10pt;color:#444;font-family:sans-serif}}}';
  function re(){document.getElementById('pbody').innerHTML=printBody(k);upgradeExp(document.getElementById('pbody'));}
  re();
  document.getElementById('pans').onchange=function(){PR.ans=this.checked;re();};
  Array.prototype.forEach.call(app.querySelectorAll('.pu-c'),function(c){c.onchange=function(){PR.off[c.getAttribute('data-u')]=!c.checked;re();};});
  var pb=document.getElementById('doprint');pb.onclick=function(){pb.disabled=true;pb.textContent='準備中…';printReady().then(function(){pb.disabled=false;pb.textContent='印刷する';window.print();});};}

})();


(function(){var f=document.getElementById('cp'),n=0,t=0;if(!f)return;f.addEventListener('click',function(){var now=Date.now();if(now-t>2000)n=0;t=now;n++;if(n>=5){n=0;try{localStorage.setItem('hd_teacher','1');}catch(e){}location.hash='#/kita-sensei-2026';}});})();
