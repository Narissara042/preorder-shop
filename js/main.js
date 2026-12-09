const ROLE={owner:'เจ้าของร้าน',staff:'พนักงาน',customer:'สมาชิก'};
function nav(){const r=(location.hash||'#shop').slice(1),L=[['shop','ทั้งหมด'],['mascot','มาสคอต'],['artist','ศิลปิน'],['cart','ตะกร้า'+(cnt()?` (${cnt()})`:'')]];
 if(me)L.push(['my','ออเดอร์ของฉัน']);if(isAdm())L.push(['admin','หลังบ้าน']);
 const nm=me?(me.name||'').includes('@')?me.name.split('@')[0]:me.name:'';
 $('#nav').innerHTML=L.map(([k,t])=>`<a class="nv ${r==k?'on':''}" href="#${k}">${t}</a>`).join('')+(me?`<span class="usr"><i class="av">${esc([...(nm||'?')][0].toUpperCase())}</i><span class="un"><b>${esc(nm)}</b><small>${ROLE[me.role]||''}</small></span></span><button class="btn g" onclick="logout()">ออกจากระบบ</button>`:`<a class="nv ${r=='login'?'on':''}" href="#login">เข้าสู่ระบบ</a>`);
 $('#ttl').textContent=S.title;document.title=S.title;const b=$('#banner');b.hidden=!S.banner;b.style.backgroundImage=S.banner?`url("${S.banner}")`:'';
 $('#ft').textContent='© '+new Date().getFullYear()+' moreminn · สงวนลิขสิทธิ์'}
function doSearch(v){qs=v;(location.hash||'')=='#search'?render():go('search')}
function render(){let r=(location.hash||'#shop').slice(1);if(r=='admin'&&!isAdm())r=me?'shop':'login';if(r=='my'&&!me)r='login';
 if(r!=window._lr){who='';window._lr=r}
 nav();$('#app').innerHTML=({shop,cart,checkout,pay,done,admin,my,login,search:results,mascot:()=>shop('mascot'),artist:()=>shop('artist')}[r]||shop)();window.scrollTo(0,0)}
window.addEventListener('hashchange',render);render();
