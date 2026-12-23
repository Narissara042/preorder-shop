// ตัวเล่นเพลงแถบล่าง: รองรับลิงก์ YouTube (วิดีโอ/playlist) และไฟล์เสียงตรง (.mp3 .m4a .ogg .wav ...) — ผู้ดูแลตั้งที่ ⚙ ตั้งค่า
(function(){
window.ytParse=u=>{try{const x=new URL(String(u||'').trim()),h=x.hostname.replace(/^www\.|^m\.|^music\./,'');if(!/^(youtube\.com|youtu\.be|youtube-nocookie\.com)$/.test(h))return null;
 let v='',l=x.searchParams.get('list')||'';if(h=='youtu.be')v=x.pathname.slice(1).split('/')[0];else if(x.pathname=='/watch')v=x.searchParams.get('v')||'';else{const m=x.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);if(m)v=m[1]}
 if(!/^[\w-]{11}$/.test(v))v='';if(!/^[\w-]{10,}$/.test(l))l='';return v||l?{v,l}:null}catch(e){return null}};
window.audParse=u=>{u=String(u||'').trim();return /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)(\?.*)?(#.*)?$/i.test(u)?{a:u}:null};
window.trkParse=u=>ytParse(u)||audParse(u);
const I=(d,x='')=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" ${x}>${d}</svg>`,
 IC={prev:I('<path d="M6 6h2.2v12H6zM19 6v12L9.5 12z"/>'),next:I('<path d="M15.8 6H18v12h-2.2zM5 6l9.5 6L5 18z"/>'),play:I('<path d="M8 5.5v13l10.5-6.5z"/>'),pause:I('<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/>'),
 up:I('<path d="M6.5 14.5 12 9l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),down:I('<path d="M6.5 9.5 12 15l5.5-5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
 note:I('<path d="M9 17.5V6.5l9-2v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.8" cy="17.5" r="2.3"/><circle cx="15.8" cy="15.5" r="2.3"/>','style="position:relative"')};
let ytp=null,ready=false,idx=0,playing=false,open=false,vol=+LS('mvol',60),sig='',au=null,errs=0;
const el=id=>document.getElementById(id),trk=()=>((S.music&&S.music.on&&S.music.tracks)||[]).map(t=>({...t,p:trkParse(t.u)})).filter(t=>t.p),cur=()=>{const L=trk();return L[idx]||L[0]};
function build(){el('mp').innerHTML=`<div class="mpp min" id="mpp"><div class="mpvid"><div id="ytc"></div></div></div><div class="mbar"><button class="vin" id="mpv" aria-label="เล่น / หยุดเพลง" title="เล่น / หยุด"><i class="disc"></i><span>${IC.note}</span></button><div class="mnow"><b id="mpt">${TT('เครื่องเล่นเพลง')}</b><small id="mps">${TT('กด ▶ เพื่อเริ่มเล่น')}</small></div><span class="eq" id="mpe"><i></i><i></i><i></i></span><div class="mpc"><button id="mpb" aria-label="เพลงก่อนหน้า">${IC.prev}</button><button id="mpa" class="big" aria-label="เล่น / หยุด">${IC.play}</button><button id="mpn" aria-label="เพลงถัดไป">${IC.next}</button><input id="mpl" type="range" min="0" max="100" value="${vol}" aria-label="ระดับเสียง"><button id="mpx" aria-label="แสดง / ซ่อนวิดีโอ" title="แสดง / ซ่อนวิดีโอ">${IC.up}</button></div></div>`;
 el('mpv').onclick=toggle;el('mpx').onclick=()=>{const t=cur();if(t&&t.p.a)return;open=!open;ui();if(open&&!ytp)init(false)};el('mpa').onclick=toggle;el('mpn').onclick=()=>step(1);el('mpb').onclick=()=>step(-1);
 el('mpl').oninput=e=>{vol=+e.target.value;sv('mvol',vol);if(ready)ytp.setVolume(vol);if(au)au.volume=vol/100};meta()}
const mc={};
function now(t,ti,si){if(!el('mpt'))return;el('mpt').textContent=(t&&t.t)||ti||'♪ Music is playing';el('mpt').title=el('mpt').textContent;el('mps').textContent=(t&&t.s)||si||''}
function fname(u){try{return decodeURIComponent(u.split('?')[0].split('/').pop().replace(/\.[a-z0-9]+$/i,'')).replace(/[_]+/g,' ')}catch(e){return ''}}
function meta(){const t=cur();if(!t||playing)return;if(t.p.a){cover(t.c||'');now(t,fname(t.p.a),'');return}
 if(t.p.v)cover(t.c||`https://i.ytimg.com/vi/${t.p.v}/hqdefault.jpg`);if(!t.p.v||t.t&&t.s)return;const k=t.p.v;if(mc[k]){now(t,mc[k].t,mc[k].a);return}
 try{fetch('https://noembed.com/json?url='+encodeURIComponent('https://www.youtube.com/watch?v='+k)).then(r=>r.json()).then(j=>{if(j&&j.title){mc[k]={t:j.title,a:(j.author_name||'').replace(/ - Topic$/,'')};if(!playing&&cur()===t)now(t,mc[k].t,mc[k].a)}}).catch(()=>{})}catch(e){}}
function cover(u){const dc=document.querySelector('#mpv .disc');if(!dc)return;const v=dc.parentNode;if(!u){dc.style.backgroundImage='';dc.classList.remove('cv');v.classList.remove('hascv');dc.innerHTML='';return}dc.style.backgroundImage=`url("${u}")`;dc.classList.add('cv');v.classList.add('hascv');dc.innerHTML='<i class="cvd"></i>'}
function loadApi(cb){if(window.YT&&YT.Player)return cb();const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();cb()};if(!el('ytapi')){const s=document.createElement('script');s.id='ytapi';s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)}}
function stopYT(){if(ytp&&ready)try{ytp.pauseVideo()}catch(e){}}
function stopAu(){if(au)try{au.pause()}catch(e){}}
function startAu(t,play){stopYT();open=false;if(!au){au=new Audio();au.preload='none';au.onplay=()=>{playing=true;errs=0;ui()};au.onpause=()=>{playing=false;ui()};au.onended=()=>{playing=false;step(1)};au.onerror=()=>{playing=false;if(++errs<trk().length)step(1);else ui()}}
 if(au.dataset.u!=t.p.a){au.src=t.p.a;au.dataset.u=t.p.a}au.volume=vol/100;now(t,fname(t.p.a),'');cover(t.c||'');if(play)au.play().catch(()=>{});ui()}
function init(play){const t=cur();if(!t)return;if(t.p.a){startAu(t,play);return}if(ytp)return;stopAu();
 loadApi(()=>{if(ytp)return;ytp=new YT.Player('ytc',{width:'100%',height:'100%',...(t.p.l?{}:{videoId:t.p.v}),playerVars:{playsinline:1,rel:0,modestbranding:1,...(t.p.l?{listType:'playlist',list:t.p.l}:{})},
  events:{onReady:e=>{ready=true;e.target.setVolume(vol);if(play)try{e.target.playVideo()}catch(x){}},onStateChange:onSt,onError:onErr}})})}
// ลิงก์ mix / playlist ที่ฝังไม่ได้ → ถอยไปเล่นวิดีโอเดี่ยวในลิงก์ (ถ้ามี v=)
function onErr(){const t=cur();if(t&&t.p.l&&t.p.v&&!t.fb){t.fb=1;try{ytp.loadVideoById(t.p.v)}catch(e){}return}if(trk().length>1)step(1)}
function title(){try{const t=cur(),d=ytp.getVideoData()||{};now(t,d.title,String(d.author||'').replace(/ - Topic$/,''));if(d.video_id&&!(t&&t.c))cover(`https://i.ytimg.com/vi/${d.video_id}/hqdefault.jpg`)}catch(e){}}
function onSt(e){const s=e.data;if(s==1){playing=true;title()}else if(s==2||s==5){playing=false}else if(s==0){playing=false;const pl=ytp.getPlaylist&&ytp.getPlaylist(),pi=ytp.getPlaylistIndex?ytp.getPlaylistIndex():0;if(pl&&pl.length&&pi<pl.length-1)return;step(1)}ui()}
function go(t){if(t.p.a){startAu(t,true);return}stopAu();if(!ytp){init(true);return}if(!ready)return;t.p.l&&!t.fb?(ytp.loadPlaylist({listType:'playlist',list:t.p.l}),ytp.setLoop&&ytp.setLoop(true)):ytp.loadVideoById(t.p.v)}
function step(d){const L=trk();if(!L.length)return;const c=L[idx];
 if(d>0&&ytp&&ready&&c&&c.p.l&&!c.fb&&!(au&&!au.paused)){const pl=ytp.getPlaylist&&ytp.getPlaylist(),pi=ytp.getPlaylistIndex?ytp.getPlaylistIndex():0;if(pl&&pl.length&&pi<pl.length-1){ytp.nextVideo();return}}
 const started=(ytp&&ready)||au;idx=(idx+d+L.length)%L.length;playing=false;meta();if(started)go(L[idx]);ui()}
function toggle(){const t=cur();if(!t)return;
 if(t.p.a){if(!au||au.dataset.u!=t.p.a){startAu(t,true);return}au.paused?au.play().catch(()=>{}):au.pause();return}
 stopAu();if(!ytp){init(true);ui();return}if(!ready)return;playing?ytp.pauseVideo():ytp.playVideo()}
function ui(){const v=el('mpv');if(!v)return;const t=cur(),a=t&&t.p.a;v.classList.toggle('spin',playing);el('mpp').classList.toggle('min',!open||a);el('mpx').innerHTML=open?IC.down:IC.up;el('mpx').style.visibility=a?'hidden':'';el('mpa').innerHTML=playing?IC.pause:IC.play;el('mpe').classList.toggle('on',playing)}
let armed=false;
function armAuto(){if(armed)return;armed=true;const go=e=>{if(e.target&&e.target.closest&&e.target.closest('#mp'))return rm();rm();if(S.music&&S.music.auto===false)return;if(!ytp&&!au&&trk().length)init(true)},rm=()=>{['pointerdown','keydown'].forEach(n=>document.removeEventListener(n,go,true))};['pointerdown','keydown'].forEach(n=>document.addEventListener(n,go,true))}
window.mpSync=()=>{const h=el('mp');if(!h)return;const L=trk(),s=JSON.stringify(L.map(t=>t.u));
 if(!L.length){h.hidden=true;document.body.classList.remove('hasmp');stopYT();stopAu();playing=false;return}
 h.hidden=false;document.body.classList.add('hasmp');if(!h.firstChild)build();armAuto();
 {const m=el('mps');if(m&&(m.textContent=='กด ▶ เพื่อเริ่มเล่น'||m.textContent=='Press ▶ to play'))m.textContent=TT('กด ▶ เพื่อเริ่มเล่น')}
 h.querySelectorAll('[title],[aria-label]').forEach(e=>{['title','aria-label'].forEach(a=>{const k='o'+a.replace('-','');if(e.hasAttribute(a)){if(!e.dataset[k])e.dataset[k]=e.getAttribute(a);e.setAttribute(a,TT(e.dataset[k]))}})});
 if(s!==sig){const first=sig==='';sig=s;if(!first){idx=0;playing=false;stopAu();if(ytp&&ready||au)go(L[0]);else meta()}}ui()};
})();
