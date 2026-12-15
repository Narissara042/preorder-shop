// ตัวเล่นเพลงน่ารักๆ (YouTube IFrame API) — ผู้ดูแลตั้งลิงก์ที่ ⚙ ตั้งค่า
(function(){
window.ytParse=u=>{try{const x=new URL(String(u||'').trim()),h=x.hostname.replace(/^www\.|^m\.|^music\./,'');if(!/^(youtube\.com|youtu\.be|youtube-nocookie\.com)$/.test(h))return null;
 let v='',l=x.searchParams.get('list')||'';if(h=='youtu.be')v=x.pathname.slice(1).split('/')[0];else if(x.pathname=='/watch')v=x.searchParams.get('v')||'';else{const m=x.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);if(m)v=m[1]}
 if(!/^[\w-]{11}$/.test(v))v='';if(!/^[\w-]{10,}$/.test(l))l='';return v||l?{v,l}:null}catch(e){return null}};
let ytp=null,ready=false,idx=0,playing=false,open=false,vol=+LS('mvol',60),sig='';
const el=id=>document.getElementById(id),trk=()=>((S.music&&S.music.on&&S.music.tracks)||[]).map(t=>({...t,p:ytParse(t.u)})).filter(t=>t.p);
function build(){el('mp').innerHTML=`<div class="mpp min" id="mpp"><div class="mpvid"><div id="ytc"></div></div></div><div class="mbar"><button class="vin" id="mpv" aria-label="เล่น / หยุดเพลง" title="เล่น / หยุด"><i class="disc"></i><span>🎵</span></button><div class="mnow"><b id="mpt">Music player</b><small id="mps">กด ▶ เพื่อเริ่มเล่น</small></div><span class="eq" id="mpe"><i></i><i></i><i></i></span><div class="mpc"><button id="mpb" aria-label="เพลงก่อนหน้า">⏮</button><button id="mpa" class="big" aria-label="เล่น / หยุด">▶</button><button id="mpn" aria-label="เพลงถัดไป">⏭</button><input id="mpl" type="range" min="0" max="100" value="${vol}" aria-label="ระดับเสียง"><button id="mpx" aria-label="แสดง / ซ่อนวิดีโอ" title="แสดง / ซ่อนวิดีโอ">▴</button></div></div>`;
 el('mpv').onclick=toggle;el('mpx').onclick=()=>{open=!open;ui();if(open&&!ytp)init(false)};el('mpa').onclick=toggle;el('mpn').onclick=()=>step(1);el('mpb').onclick=()=>step(-1);
 el('mpl').oninput=e=>{vol=+e.target.value;sv('mvol',vol);if(ready)ytp.setVolume(vol)};meta()}
const mc={};
function meta(){const t=trk()[idx];if(t&&t.p.v)cover(t.p.v);if(!t||!t.p.v||t.t&&t.s)return;const k=t.p.v;if(mc[k]){show(mc[k]);return}
 try{fetch('https://noembed.com/json?url='+encodeURIComponent('https://www.youtube.com/watch?v='+k)).then(r=>r.json()).then(j=>{if(j&&j.title){mc[k]={t:j.title,a:j.author_name||''};show(mc[k])}}).catch(()=>{})}catch(e){}}
function cover(v){const dc=document.querySelector('#mpv .disc');if(!dc||!v)return;dc.style.backgroundImage=`url(https://i.ytimg.com/vi/${v}/hqdefault.jpg)`;dc.classList.add('cv');dc.parentNode.classList.add('hascv');dc.innerHTML='<i class="cvd"></i>'}
function show(x){if(!x||playing)return;const t=trk()[idx];if(el('mpt')&&!(ytp&&ready&&playing)){el('mpt').textContent=(t&&t.t)||x.t;el('mps').textContent=x.a?'🎤 '+x.a:''}}
function loadApi(cb){if(window.YT&&YT.Player)return cb();const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();cb()};if(!el('ytapi')){const s=document.createElement('script');s.id='ytapi';s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)}}
function init(play){if(ytp)return;const L=trk();if(!L.length)return;const t=L[idx]||L[0];
 loadApi(()=>{if(ytp)return;ytp=new YT.Player('ytc',{width:'100%',height:'100%',...(t.p.l?{}:{videoId:t.p.v}),playerVars:{playsinline:1,rel:0,modestbranding:1,...(t.p.l?{listType:'playlist',list:t.p.l}:{})},
  events:{onReady:e=>{ready=true;e.target.setVolume(vol);if(play)try{e.target.playVideo()}catch(x){}},onStateChange:onSt,onError:()=>step(1)}})})}
function title(){try{const t=trk()[idx],d=ytp.getVideoData()||{},a=String(d.author||'').replace(/ - Topic$/,'');el('mpt').textContent=(t&&t.t)||d.title||'♪ Music is playing';if(d.video_id)cover(d.video_id);el('mps').textContent=a?'🎤 '+a:'';el('mpt').title=el('mpt').textContent}catch(e){}}
function onSt(e){const s=e.data;if(s==1){playing=true;title()}else if(s==2||s==5){playing=false}else if(s==0){playing=false;const pl=ytp.getPlaylist&&ytp.getPlaylist(),pi=ytp.getPlaylistIndex?ytp.getPlaylistIndex():0;if(pl&&pl.length&&pi<pl.length-1)return;step(1)}ui()}
function go(t){t.p.l?ytp.loadPlaylist({listType:'playlist',list:t.p.l}):ytp.loadVideoById(t.p.v)}
function step(d){const L=trk();if(!L.length)return;
 if(d>0&&ytp&&ready&&L[idx]&&L[idx].p.l){const pl=ytp.getPlaylist&&ytp.getPlaylist(),pi=ytp.getPlaylistIndex?ytp.getPlaylistIndex():0;if(pl&&pl.length&&pi<pl.length-1){ytp.nextVideo();return}}
 idx=(idx+d+L.length)%L.length;meta();if(ytp&&ready)go(L[idx]);title();ui()}
function toggle(){if(!ytp){init(true);ui();return}if(!ready)return;playing?ytp.pauseVideo():ytp.playVideo()}
function ui(){const v=el('mpv');if(!v)return;v.classList.toggle('spin',playing);el('mpp').classList.toggle('min',!open);el('mpx').textContent=open?'▾':'▴';el('mpa').textContent=playing?'⏸':'▶';el('mpe').classList.toggle('on',playing)}
let armed=false,userOff=false;
function armAuto(){if(armed)return;armed=true;const go=e=>{if(e.target&&e.target.closest&&e.target.closest('#mp'))return rm();rm();if(S.music&&S.music.auto===false)return;if(!ytp&&trk().length)init(true)},rm=()=>{['pointerdown','keydown'].forEach(n=>document.removeEventListener(n,go,true))};['pointerdown','keydown'].forEach(n=>document.addEventListener(n,go,true))}
window.mpSync=()=>{const h=el('mp');if(!h)return;const L=trk(),s=JSON.stringify(L.map(t=>t.u));
 if(!L.length){h.hidden=true;document.body.classList.remove('hasmp');if(ytp&&ready)try{ytp.pauseVideo()}catch(e){}playing=false;return}
 h.hidden=false;document.body.classList.add('hasmp');{const s=el('mps');if(s&&(s.textContent=='กด ▶ เพื่อเริ่มเล่น'||s.textContent=='Press ▶ to play'))s.textContent=TT('กด ▶ เพื่อเริ่มเล่น')}h.querySelectorAll('[title],[aria-label]').forEach(e=>{['title','aria-label'].forEach(a=>{const k='o'+a.replace('-','');if(e.hasAttribute(a)){if(!e.dataset[k])e.dataset[k]=e.getAttribute(a);e.setAttribute(a,TT(e.dataset[k]))}})});if(!h.firstChild)build();armAuto();if(s!==sig){const first=sig==='';sig=s;if(!first){idx=0;if(ytp&&ready)go(L[0])}}ui()};
})();
