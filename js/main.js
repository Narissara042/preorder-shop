const VER='2026.12.15-11',ROLE={owner:'เจ้าของร้าน',staff:'พนักงาน',customer:'สมาชิก'};
const CARTI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6"/></svg>';
function nav(){applyTheme();const r=(location.hash||'#shop').slice(1),L=[['shop','หน้าแรก'],['all','สินค้าทั้งหมด'],['cart',CARTI+(cnt()?`<b class="cb">${cnt()}</b>`:''),'ic']];
 if(me&&!isAdm())L.push(['my','ออเดอร์ของฉัน']);if(isAdm())L.push(['admin','หลังบ้าน']);
 const nm=me?(me.name||'').includes('@')?me.name.split('@')[0]:me.name:'';
 $('#nav').innerHTML=L.map(([k,t,c])=>`<a class="nv ${c||''} ${r==k?'on':''}" href="#${k}" ${k=='cart'?'aria-label="ตะกร้า" title="ตะกร้า"':''}>${t}</a>`).join('')+(isAdm()?bellBtn():'')+(me?`<span class="usr"><i class="av">${esc([...(nm||'?')][0].toUpperCase())}</i><span class="un"><b>${esc(nm)}</b><small>${ROLE[me.role]||''}</small></span></span><button class="btn g" onclick="logout()">ออกจากระบบ</button>`:`<a class="nv ${r=='login'?'on':''}" href="#login">เข้าสู่ระบบ</a>`)+`<span class="lng"><button class="${lang=='th'?'on':''}" onclick="setLang('th')">TH</button><button class="${lang=='en'?'on':''}" onclick="setLang('en')">EN</button></span>`;
 $('#sub').innerHTML=[['mascot','🐾','หลานๆ'],['artist','🎤','ศิลปิน']].map(([k,e,t])=>`<a class="pill ${r==k?'on':''}" href="#${k}"><span>${e}</span> ${t}</a>`).join('');
 $('#q').placeholder=TT('ค้นหาสินค้า / หลานๆ / ศิลปิน (ไทย-อังกฤษ)');
 $('#ttl').textContent=S.title;document.title=S.title;const b=$('#banner');b.hidden=!S.banner;b.style.backgroundImage=S.banner?`url("${S.banner}")`:'';
 $('#ft').textContent='© '+new Date().getFullYear()+' moreminn · สงวนลิขสิทธิ์ · v'+VER;tr($('header'));tr($('#ft'));if(!isAdm())$('#bp').hidden=true;else if(!$('#bp').hidden)bellRender();if(typeof mpSync=='function')mpSync()}
function doSearch(v){qs=v;(location.hash||'')=='#search'?render():go('search')}
function render(){let r=(location.hash||'#shop').slice(1);if(r=='admin'&&!isAdm())r=me?'shop':'login';if(r=='my'&&!me)r='login';
 const same=(r==window._lr&&tab==window._lt);window._lt=tab;if(r!=window._lr){who=pw;pw='';window._lr=r}
 if(r!='search'&&qs){qs='';$('#q').value=''}
 nav();$('#app').innerHTML=({shop:home,all:()=>shop(),cart,checkout,pay,done,admin,my,login,search:results,mascot:()=>shop('mascot'),artist:()=>shop('artist')}[r]||home)();if(r!='admin')tr($('#app'));respTables();if(!same)window.scrollTo(0,0)}
{const o=mdl;mdl=()=>{o();tr($('#md'))}}
window.addEventListener('hashchange',render);render();
if(window.LOCAL&&typeof ORDER_ROWS!='undefined'&&!localStorage.getItem('fs3:seed_orders')){try{localStorage.setItem('fs3:seed_orders','1');importSample(true)}catch(e){console.error(e)}}

function respTables(){document.querySelectorAll('#app table').forEach(t=>{t.classList.add('rt');let h=[];t.querySelectorAll('tr').forEach(tr=>{const th=tr.querySelectorAll('th');if(th.length){h=[...th].map(x=>x.textContent.trim());tr.classList.add('hrow');return}[...tr.children].forEach((td,i)=>{if(h[i])td.setAttribute('data-l',h[i])})})})}
