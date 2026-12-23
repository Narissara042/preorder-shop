const VER='2026.12.23-25',ROLE={owner:'เจ้าของร้าน',staff:'พนักงาน',customer:'สมาชิก'};
const CARTI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6"/></svg>';
function nav(){applyTheme();const r=(location.hash||'#shop').slice(1),adm=isAdm();
 const L=[['shop','🏠','หน้าแรก'],['events','🗂️','อีเวนต์ / Collections'],['all','🛍️','สินค้าทั้งหมด'],['mascot','🐾','หลานๆ'],['artist','🎤','ศิลปิน']];
 if(me&&!adm)L.push(['my','📦','ออเดอร์ของฉัน']);if(adm)L.push(['admin','🛠️','หลังบ้าน']);if(!me)L.push(['login','🔑','เข้าสู่ระบบ']);
 $('#side').innerHTML=L.map(([k,e,t])=>`<a class="nv ${r==k||(k=='events'&&r.startsWith('ev-'))?'on':''}" href="#${k}"><span class="si">${e}</span><span>${t}</span></a>`).join('');
 const nm=me?(me.name||'').includes('@')?me.name.split('@')[0]:me.name:'';
 $('#nav').innerHTML=(adm?'':`<a class="nv ic ${r=='cart'?'on':''}" href="#cart" aria-label="ตะกร้า" title="ตะกร้า">${CARTI}${cnt()?`<b class="cb">${cnt()}</b>`:''}</a>`)+(adm?bellBtn():'')+(me?`<span class="usr"><i class="av">${esc([...(nm||'?')][0].toUpperCase())}</i><span class="un"><b>${esc(nm)}</b><small>${ROLE[me.role]||''}</small></span></span><button class="btn g" onclick="logout()">ออกจากระบบ</button>`:'')+`<span class="lng"><button class="${lang=='th'?'on':''}" onclick="setLang('th')">TH</button><button class="${lang=='en'?'on':''}" onclick="setLang('en')">EN</button></span>`;
 $('#q').placeholder=TT('ค้นหาสินค้า / หลานๆ / ศิลปิน (ไทย-อังกฤษ)');
 $('#ttl').textContent=S.title;$('#wk').textContent=S.tag===undefined?'(Juniii working on it นะคั้บบบ)':S.tag;document.title=S.title;const b=$('#banner');b.hidden=!S.banner;b.style.backgroundImage=S.banner?`url("${S.banner}")`:'';
 $('#ft').textContent='© '+new Date().getFullYear()+' moreminn · สงวนลิขสิทธิ์ · v'+VER;tr($('header'));tr($('#side'));tr($('#ft'));if(!adm)$('#bp').hidden=true;else if(!$('#bp').hidden){bellRender();tr($('#bp'))};if(typeof mpSync=='function')mpSync();
 document.documentElement.style.setProperty('--hh',$('header').offsetHeight+'px')}
window.addEventListener('resize',()=>{const h=$('header');if(h)document.documentElement.style.setProperty('--hh',h.offsetHeight+'px')});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.isComposing&&e.target&&e.target.id&&/^(lu|lp|lf)$/.test(e.target.id)){e.preventDefault();doLogin()}});
function doSearch(v){qs=v;(location.hash||'')=='#search'?render():go('search')}
function render(){let r=(location.hash||'#shop').slice(1);if(r=='admin'&&!isAdm())r=me?'shop':'login';if(r=='my'&&!me)r='login';if(isAdm()&&(r=='cart'||r=='checkout'||r=='pay')){location.hash='#admin';return}
 const same=(r==window._lr&&tab==window._lt);window._lt=tab;if(r!=window._lr){who=pw;pw='';window._lr=r}
 if(r!='search'&&qs){qs='';$('#q').value=''}
 nav();if(window._wl&&me){window._wl=0;welcome()}$('#app').innerHTML=({shop:home,all:()=>shop(),cart,checkout,pay,done,admin,my,login,search:results,events,mascot:()=>shop('mascot'),artist:()=>shop('artist')}[r]||(r.startsWith('ev-')?()=>evPage(r.slice(3)):home))();tr($('#app'));respTables();if(!same)window.scrollTo(0,0)}
{const o=mdl;mdl=()=>{o();tr($('#md'))}}
window.addEventListener('hashchange',render);render();
if(window.LOCAL&&typeof ORDER_ROWS!='undefined'&&!localStorage.getItem('fs3:seed_orders')){try{localStorage.setItem('fs3:seed_orders','1');importSample(true)}catch(e){console.error(e)}}

function respTables(){document.querySelectorAll('#app table').forEach(t=>{t.classList.add('rt');let h=[];t.querySelectorAll('tr').forEach(tr=>{const th=tr.querySelectorAll('th');if(th.length){h=[...th].map(x=>x.textContent.trim());tr.classList.add('hrow');return}[...tr.children].forEach((td,i)=>{if(h[i])td.setAttribute('data-l',h[i])})})})}
