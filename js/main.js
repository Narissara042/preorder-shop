const VER='2026.12.09-3',ROLE={owner:'เจ้าของร้าน',staff:'พนักงาน',customer:'สมาชิก'};
const CARTI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6"/></svg>';
function nav(){const r=(location.hash||'#shop').slice(1),L=[['shop','หน้าแรก'],['all','สินค้าทั้งหมด'],['mascot','มาสคอต'],['artist','ศิลปิน'],['cart',CARTI+(cnt()?`<b class="cb">${cnt()}</b>`:''),'ic']];
 if(me)L.push(['my','ออเดอร์ของฉัน']);if(isAdm())L.push(['admin','หลังบ้าน']);
 const nm=me?(me.name||'').includes('@')?me.name.split('@')[0]:me.name:'';
 $('#nav').innerHTML=L.map(([k,t,c])=>`<a class="nv ${c||''} ${r==k?'on':''}" href="#${k}" ${k=='cart'?'aria-label="ตะกร้า" title="ตะกร้า"':''}>${t}</a>`).join('')+(me?`<span class="usr"><i class="av">${esc([...(nm||'?')][0].toUpperCase())}</i><span class="un"><b>${esc(nm)}</b><small>${ROLE[me.role]||''}</small></span></span><button class="btn g" onclick="logout()">ออกจากระบบ</button>`:`<a class="nv ${r=='login'?'on':''}" href="#login">เข้าสู่ระบบ</a>`);
 $('#ttl').textContent=S.title;document.title=S.title;const b=$('#banner');b.hidden=!S.banner;b.style.backgroundImage=S.banner?`url("${S.banner}")`:'';
 $('#ft').textContent='© '+new Date().getFullYear()+' moreminn · สงวนลิขสิทธิ์ · v'+VER}
function doSearch(v){qs=v;(location.hash||'')=='#search'?render():go('search')}
function render(){let r=(location.hash||'#shop').slice(1);if(r=='admin'&&!isAdm())r=me?'shop':'login';if(r=='my'&&!me)r='login';
 if(r!=window._lr){who=pw;pw='';window._lr=r}
 if(r!='search'&&qs){qs='';$('#q').value=''}
 nav();$('#app').innerHTML=({shop:home,all:()=>shop(),cart,checkout,pay,done,admin,my,login,search:results,mascot:()=>shop('mascot'),artist:()=>shop('artist')}[r]||home)();window.scrollTo(0,0)}
window.addEventListener('hashchange',render);render();
