function nav(){const r=(location.hash||'#shop').slice(1),L=[['shop','สินค้า'],['cart','ตะกร้า'+(cnt()?` (${cnt()})`:'')]];
 if(me)L.push(['my','ออเดอร์ของฉัน']);if(isAdm())L.push(['admin','หลังบ้าน']);
 $('#nav').innerHTML=L.map(([k,t])=>`<a class="nv ${r==k?'on':''}" href="#${k}">${t}</a>`).join('')+(me?` <span class="mu">${esc(me.name)}</span> <button class="btn g" onclick="logout()">ออกจากระบบ</button>`:`<a class="nv ${r=='login'?'on':''}" href="#login">เข้าสู่ระบบ</a>`);
 $('#ttl').textContent=S.title;document.title=S.title;const b=$('#banner');b.hidden=!S.banner;b.style.backgroundImage=S.banner?`url("${S.banner}")`:'';
 $('#ft').textContent='© '+new Date().getFullYear()+' moreminn · สงวนลิขสิทธิ์'}
function render(){let r=(location.hash||'#shop').slice(1);if(r=='admin'&&!isAdm())r=me?'shop':'login';if(r=='my'&&!me)r='login';
 nav();$('#app').innerHTML=({shop,cart,checkout,pay,done,admin,my,login}[r]||shop)();window.scrollTo(0,0)}
window.addEventListener('hashchange',render);render();
