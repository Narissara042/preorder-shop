const hay=p=>{const m=mas(p.mid)||{};const ev=evOf(evId(p))||{};return [ev.name,ev.en,ev.code,p.name,p.en,skuOf(p),m.th,m.en,m.aTh,m.aEn,((optList(p)||{items:[]}).items.map(x=>x.n).join(' ')),p.type=='pre'?'พรีออเดอร์ preorder pre-order':'พร้อมส่ง ready in stock'].join(' ').toLowerCase()};
const pair=m=>m?`<div class="pair"><span>🐾 ${esc(mN(m))}</span><span>🎤 ${esc(aN(m))}</span></div>`:'';
function card(p){const out=p.stock<=0;return `<div class="card"><img class="p" src="${img(p)}" alt="${esc(pN(p))}" loading="lazy">
 <div style="margin:8px 0 2px"><span class="bd ${p.type=='pre'?'pre':''}">${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</span> ${out?'<span class="bd out">หมด</span>':''}</div>
 <div><b>${esc(pN(p))}</b></div>${pair(mas(p.mid))}${p.opt=='mascot'?'<div class="hint2">🐾 เลือกหลานๆ ได้</div>':p.opt=='artist'||p.opt=='artist2'?'<div class="hint2">🎤 เลือกศิลปิน ได้</div>':p.opt=='text'?'<div class="hint2">✍️ ระบุตัวเลือก ได้</div>':''}${EV.length>1?`<div class="evl"><a href="#ev-${esc(evId(p))}">🗂 ${esc(pEvN(p))}</a></div>`:''}<div class="pr">${fmt(p.price)}</div>
 <div class="mu">${p.type=='pre'?'โควตาคงเหลือ':'คงเหลือ'} ${p.stock} ชิ้น${p.type=='pre'&&p.eta?' · ได้รับของ '+esc(p.eta):''}</div>
 <button class="btn w" ${out?'disabled':''} onclick="add(${p.id})">${out?'สินค้าหมด':p.type=='pre'?'พรีออเดอร์':'ใส่ตะกร้า'}</button></div>`}
const grid=L=>`<div class="grid">${L.map(card).join('')||'<p class="mu">ไม่พบสินค้า</p>'}</div>`;
const CHL='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',CHR='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
function strip(c){if(!M.length)return '';const mc=c=='mascot';
 return `<div class="sh"><h3>${mc?'เลือกตามหลานๆ':'เลือกตามศิลปิน'}</h3></div><div class="strip"><button class="ar" onclick="sc(this,-1)" aria-label="ก่อนหน้า">${CHL}</button><div class="sc">${az(M,m=>mc?mN(m):aN(m)).map(m=>`<button class="av2 ${who==m.id&&(location.hash||'')=='#'+c?'on':''}" onclick="selW(${m.id},'${c}')"><img src="${esc(mc?mAv(m):aAv(m))}" alt=""><b>${esc(mc?mN(m):aN(m))}</b><small>${esc(mc?aN(m):mN(m))}</small></button>`).join('')}</div><button class="ar" onclick="sc(this,1)" aria-label="ถัดไป">${CHR}</button></div>`}
function sc(b,d){const e=b.parentNode.querySelector('.sc');e.scrollBy({left:d*e.clientWidth*.8,behavior:'smooth'})}
function selW(id,c){if((location.hash||'#shop')=='#'+c){who=who==id?'':id;render()}else{pw=id;go(c)}}
function sect(t,L,f){return L.length?`<div class="sh"><h2 class="ph">${t}</h2><a class="vm" href="#all" onclick="flt='${f}'">ดูทั้งหมด ›</a></div>${grid(L.slice(0,8))}`:''}
function home(){const V=EV.filter(e=>!e.hide);return (V.length>1?`<div class="sh"><h2 class="ph">อีเวนต์ / Collections</h2><a class="vm" href="#events">ดูทั้งหมด ›</a></div><div class="evg sm">${V.slice(0,4).map(evCard).join('')}</div>`:'')+strip('mascot')+sect('พรีออเดอร์',VP().filter(p=>p.type=='pre'),'pre')+sect('พร้อมส่ง',VP().filter(p=>p.type=='ready'),'ready')}
let evf='';
function evChips(){const V=EV.filter(e=>!e.hide);if(V.length<2)return '';return `<div class="tabs evc"><button class="btn ${evf?'g':''}" onclick="evf='';render()">ทุกอีเวนต์</button>${V.map(e=>`<button class="btn ${evf==e.id?'':'g'}" onclick="evf='${esc(e.id)}';render()">${esc(evN(e))}</button>`).join('')}</div>`}
function evCard(e){const n=VP().filter(p=>evId(p)==e.id).length;return `<a class="evcard" href="#ev-${esc(e.id)}">${e.img?`<img src="${esc(e.img)}" alt="${esc(evN(e))}" loading="lazy">`:`<div class="evph"><b>${esc(evN(e))}</b></div>`}<div class="evm"><b>${esc(evN(e))}</b><span>${n} ${lang=='en'?'items':'สินค้า'}</span></div></a>`}
function events(){const V=EV.filter(e=>!e.hide);return `<div class="crumb"><a href="#shop">HOME</a> | <b>COLLECTIONS</b></div><h2 class="ph">อีเวนต์ / Collections</h2>${V.length?`<div class="evg">${V.map(evCard).join('')}</div>`:'<p class="mu">ยังไม่มีอีเวนต์</p>'}`}
function evPage(id){const e=evOf(id);if(!e||e.hide)return events();const B=VP().filter(p=>evId(p)==id),cT=k=>B.filter(p=>k=='all'||p.type==k).length,L=B.filter(p=>flt=='all'||p.type==flt);
 return `<div class="crumb"><a href="#shop">HOME</a> | <a href="#events">COLLECTIONS</a> | <b>${esc(evN(e))}</b></div>${e.poster||e.img?`<img class="evhero${e.poster?' pst':''}" src="${esc(e.poster||e.img)}" alt="">`:''}<h2 class="ph">${esc(evN(e))}</h2><div class="tabs">${[['all','ทั้งหมด'],['ready','พร้อมส่ง'],['pre','พรีออเดอร์']].map(([k,t])=>`<button class="btn ${flt==k?'':'g'}" onclick="flt='${k}';render()">${t} (${cT(k)})</button>`).join('')}</div>${grid(L)}`}
function shop(cat){const B=VP().filter(p=>(!who||inPair(p,who))&&(!evf||evId(p)==evf)),cT=k=>B.filter(p=>k=='all'||p.type==k).length,L=B.filter(p=>flt=='all'||p.type==flt),m=who&&mas(who);
 return `<h2 class="ph">${cat=='mascot'?'หลานๆ':cat=='artist'?'ศิลปิน':'สินค้าทั้งหมด'}</h2>${cat?strip(cat):''}${evChips()}${m?`<div class="pair big"><span>🐾 ${esc(mN(m))}</span><span>🎤 ${esc(aN(m))}</span></div>`:''}<div class="tabs">${[['all','ทั้งหมด'],['ready','พร้อมส่ง'],['pre','พรีออเดอร์']].map(([k,t])=>`<button class="btn ${flt==k?'':'g'}" onclick="flt='${k}';render()">${t} (${cT(k)})</button>`).join('')}</div>${grid(L)}`}
function results(){const t=qs.trim().toLowerCase().split(/\s+/).filter(Boolean),L=t.length?VP().filter(p=>{const h=hay(p);return t.every(x=>h.includes(x))}):[];
 return `<h2 class="ph">ผลการค้นหา${qs.trim()?` “${esc(qs.trim())}”`:''} <span class="mu">(${L.length} รายการ)</span></h2>${t.length?grid(L):'<p class="mu">พิมพ์ชื่อสินค้า ชื่อหลานๆ หรือชื่อศิลปิน (ไทยหรืออังกฤษ)</p>'}`}
const inCart=id=>C.filter(x=>x.id==id).reduce((a,l)=>a+l.qty,0);
const pOpts=p=>{const l=optList(p);return p.opt=='text'?{k:'text'}:(l&&l.items.length&&['artist','mascot','artist2'].includes(p.opt)?{k:'list',l}:null)};
function add(id){const p=prod(id),max=p.stock-inCart(id);if(max<=0)return toast('ในตะกร้าครบตามสต็อกแล้ว');qm={id,q:1,max,opt:''};const o=pOpts(p);if(who&&o&&o.k=='list'){const f=o.l.items.filter(x=>x.mid==who);if(f.length){qm.opt=f[0].n;qm.fl=f}}mdl()}
let qm;
function mdl(){const p=prod(qm.id),m=$('#md'),o=pOpts(p);m.hidden=false;
 m.innerHTML=`<div class="mb"><div class="card" style="max-width:360px;margin:auto;width:100%"><b>${esc(pN(p))}</b><div class="mu">${fmt(p.price)} · เลือกได้สูงสุด ${qm.max} ชิ้น</div>
 ${o?`<label>${p.opt=='mascot'?'เลือกหลานๆ':o.k=='text'?'ระบุตัวเลือก (เช่น ชื่อเมม)':'เลือกศิลปิน'}</label>${o.k=='text'?`<input placeholder="ระบุ" value="${esc(qm.opt)}" oninput="qm.opt=this.value">`:`<select onchange="qm.opt=this.value">${qm.fl?'':'<option value="">— เลือก —</option>'}${(qm.fl||o.l.items).map(x=>`<option ${x.n==qm.opt?'selected':''}>${esc(x.n)}</option>`).join('')}</select>`}`:''}
 <div class="stp lg" style="margin:14px auto"><button onclick="qc(-1)" aria-label="ลดจำนวน">−</button><span>${qm.q}</span><button onclick="qc(1)" aria-label="เพิ่มจำนวน">+</button></div><div class="tot" style="padding:0;text-align:center">${fmt(p.price*qm.q)}</div><button class="btn w" onclick="qok()">ใส่ตะกร้า ${qm.q} ชิ้น</button><button class="btn g w" onclick="$('#md').hidden=true">ปิด</button></div></div>`}
function qc(d){qm.q=Math.min(qm.max,Math.max(1,qm.q+d));mdl()}
function qok(){const p=prod(qm.id),o=pOpts(p),opt=(qm.opt||'').trim();if(o&&!opt)return toast(o.k=='text'?'กรุณาระบุตัวเลือก':'กรุณาเลือกตัวเลือก');
 const l=C.find(x=>x.id==qm.id&&(x.opt||'')==opt);l?l.qty+=qm.q:C.push({id:qm.id,qty:qm.q,opt});sv('c',C);$('#md').hidden=true;toast('เพิ่มลงตะกร้าแล้ว');nav()}
function chg(i,d){const l=C[i],p=prod(l.id),oth=inCart(l.id)-l.qty;l.qty+=d;if(l.qty+oth>p.stock){l.qty=p.stock-oth;toast('เกินสต็อก')}if(l.qty<=0)C.splice(i,1);sv('c',C);render()}
function rmL(i){C.splice(i,1);sv('c',C);render()}
function lines(){return C.map(l=>{const p=prod(l.id);return p?`<div class="ln"><img src="${img(p)}" alt=""><div class="f"><b>${esc(pN(p))}</b>${l.opt?`<div class="mu">${esc(l.opt)}</div>`:''}<div class="mu">${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'} · ${fmt(p.price)}</div></div><b>×${l.qty}</b><b>${fmt(p.price*l.qty)}</b></div>`:''}).join('')}
function cart(){if(!C.length)return `<div class="card"><p>ตะกร้าว่าง</p><button class="btn" onclick="go('shop')">เลือกสินค้า</button></div>`;
 return `<div class="card" style="max-width:860px;margin:auto"><h3 style="margin-top:0">ตะกร้าสินค้า</h3>${C.map((l,i)=>{const p=prod(l.id);return p?`<div class="cl"><img src="${img(p)}" alt=""><div class="f"><b>${esc(pN(p))}</b>${l.opt?`<div class="mu">${esc(l.opt)}</div>`:''}<div class="mu">${fmt(p.price)}</div></div><div class="stp"><button onclick="chg(${i},-1)" aria-label="ลดจำนวน">−</button><span>${l.qty}</span><button onclick="chg(${i},1)" aria-label="เพิ่มจำนวน">+</button></div><b class="lt">${fmt(p.price*l.qty)}</b><button class="rm0" onclick="rmL(${i})" aria-label="ลบรายการ">×</button></div>`:''}).join('')}
 <div class="tot">รวม ${fmt(sum())}</div><button class="btn w" onclick="go('checkout')">ดำเนินการสั่งซื้อ</button></div>`}
function checkout(){if(!C.length)return cart();if(!me){nextR='checkout';toast('กรุณาเข้าสู่ระบบก่อนสั่งซื้อ');go('login');return ''}if(!me.verified)return verifyBox();setTimeout(phHint,0);
 return `<div class="cols"><div class="card"><h3 style="margin-top:0">ข้อมูลจัดส่ง</h3>
 <label>ชื่อ-นามสกุล</label><input id="n" value="${esc(D.name)}"><label>เบอร์โทร</label><input id="t" type="tel" inputmode="numeric" autocomplete="tel" maxlength="14" placeholder="081-234-5678" value="${esc(D.phone)}" oninput="phIn(this)"><div id="tph" class="hint"></div>
 <label>ที่อยู่จัดส่ง</label><textarea id="a" rows="3">${esc(D.addr)}</textarea>
 <label>วิธีชำระเงิน</label><select id="m"><option value="promptpay">พร้อมเพย์ / QR</option><option value="transfer">โอนผ่านบัญชีธนาคาร</option></select>
 <button class="btn w" onclick="toPay()">ไปหน้าชำระเงิน</button></div>
 <div class="card"><h3 style="margin-top:0">สรุปรายการ</h3>${lines()}<div class="tot">ยอดรวม ${fmt(sum())}</div></div></div>`}
function toPay(){const v=i=>$(i).value.trim(),ph=phCheck(v('#t'));D={...D,name:v('#n'),phone:phFmt(phDigits(v('#t'))),addr:v('#a'),method:$('#m').value};
 if(!D.name||!D.addr)return toast('กรอกข้อมูลให้ครบ');if(!ph.ok){phHint();$('#t').focus();return toast(ph.m)}sv('d',D);go('pay')}
function pay(){if(!me||!me.verified)return checkout();if(!C.length||!D.name)return checkout();const m=D.method;
 return `<div class="cols"><div class="card"><h3 style="margin-top:0">ชำระเงิน · ${fmt(sum())}</h3>
 ${m=='cod'?'<p>ชำระเงินสดกับพนักงานจัดส่งเมื่อได้รับสินค้า</p>':`<img class="qr" src="${esc(S.qr||'img/qr-sample.png')}" alt="QR">${S.qr?'':'<p class="mu" style="text-align:center">QR ตัวอย่าง · เจ้าของร้านเปลี่ยนได้ที่หลังบ้าน → ตั้งค่า</p>'}<p style="white-space:pre-line;text-align:center">${esc(S.bank)}</p>
 <label>แนบสลิปโอนเงิน</label><input type="file" accept="image/*" onchange="fit(this.files[0],700,d=>{D.slip=d;toast('แนบสลิปแล้ว')})">`}
 <button class="btn w" onclick="place()">ยืนยันคำสั่งซื้อ</button><button class="btn g w" onclick="go('checkout')">ย้อนกลับ</button></div>
 <div class="card"><h3 style="margin-top:0">สรุปรายการ</h3>${lines()}<div class="mu">ส่งถึง: ${esc(D.name)} · ${esc(D.phone)}<br>${esc(D.addr)}</div><div class="tot">${fmt(sum())}</div></div></div>`}
async function place(){if(!me?.verified)return toast('กรุณายืนยันอีเมลก่อนสั่งซื้อ');
 const need={};C.forEach(l=>{need[l.id]=(need[l.id]||0)+l.qty});for(const k in need){if(need[k]>prod(k).stock)return toast('สินค้าบางรายการไม่พอ กรุณาตรวจตะกร้า')}
 if(!D.slip&&!confirm(TT('ยังไม่ได้แนบสลิป ยืนยันสั่งซื้อเลยไหม?')))return;
 const ev0=evOf(evId(prod(C[0].id)))||EV[0]||{},id=(ev0.code||S.evCode||'HF')+(Date.now().toString(36)+Math.random().toString(36).slice(2,4)).toUpperCase().slice(-6),items=C.map(l=>{const p=prod(l.id);return{id:p.id,sku:skuOf(p),name:p.name,en:p.en||'',cost:p.cost||0,price:p.price,qty:l.qty,opt:l.opt||'',type:p.type,got:false}});
 const o={id,ev:ev0.id||'',user:me.user,date:new Date().toISOString(),items,name:D.name,phone:D.phone,addr:D.addr,method:D.method,slip:D.slip||'',total:sum(),status:'รอตรวจสลิป'};
 try{const b=db.batch();b.set(db.collection('orders').doc(id),o);for(const k in need)b.update(db.collection('products').doc(String(k)),{stock:firebase.firestore.FieldValue.increment(-need[k])});await b.commit()}catch(e){console.error(e);return toast('สั่งซื้อไม่สำเร็จ ลองใหม่อีกครั้ง')}
 C=[];sv('c',C);D.slip='';sv('d',D);lastId=id;go('done')}
function done(){const o=O.find(x=>x.id==lastId);if(!o)return shop();
 return `<div class="card" style="max-width:560px;margin:auto"><h2 style="margin-top:0">✅ สั่งซื้อสำเร็จ</h2><p>เลขที่คำสั่งซื้อ <b>${o.id}</b><br><span class="mu">สถานะ: ${esc(o.status)}</span></p>
 ${o.items.map(i=>`<div class="ln"><div class="f"><b>${esc(lang=='en'&&i.en?i.en:i.name)}</b>${i.opt?`<div class="mu">${esc(i.opt)}</div>`:''}<div class="mu">${i.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'} · ${fmt(i.price)} × ${i.qty}</div></div><b>${fmt(i.price*i.qty)}</b></div>`).join('')}
 <div class="tot">รวมทั้งหมด ${fmt(o.total)}</div><p class="mu">${esc(o.name)} · ${esc(o.phone)}<br>${esc(o.addr)}</p><button class="btn w" onclick="go('shop')">กลับไปเลือกสินค้า</button><button class="btn g w" onclick="go('my')">ติดตามสถานะออเดอร์</button></div>`}

const FLOW=['รอตรวจสลิป','รับยอดแล้ว','ได้ของแล้ว','จัดส่งแล้ว'];
function login(){const u=amode=='up';return `<div class="card" style="max-width:340px;margin:auto"><h3 style="margin-top:0">${u?'สมัครสมาชิก':'เข้าสู่ระบบ'}</h3>${u?'<label>ชื่อ-นามสกุล</label><input id="lf">':''}<label>อีเมล / ชื่อผู้ใช้</label><input id="lu" type="text" autocapitalize="none" autocomplete="username"><label>รหัสผ่าน${u?' (อย่างน้อย 6 ตัว)':''}</label><input id="lp" type="password"><button class="btn w" onclick="doLogin()">${u?'สมัครสมาชิก':'เข้าสู่ระบบ'}</button>${window.LOCAL?'<p class="mu">โหมดทดลอง ข้อมูลเก็บในเครื่องนี้เท่านั้น · เจ้าของร้านเข้าด้วย admin / 1234</p>':'<button class="btn g w" onclick="doGoogle()">เข้าสู่ระบบด้วย Google</button>'}<button class="btn g w" onclick="amode='${u?'in':'up'}';render()">${u?'มีบัญชีแล้ว? เข้าสู่ระบบ':'ยังไม่มีบัญชี? สมัครสมาชิก'}</button></div>`}
const ERR={'auth/invalid-credential':'อีเมลหรือรหัสผ่านไม่ถูกต้อง','auth/user-not-found':'ไม่พบบัญชีนี้','auth/wrong-password':'รหัสผ่านไม่ถูกต้อง','auth/email-already-in-use':'อีเมลนี้ถูกใช้แล้ว','auth/weak-password':'รหัสผ่านสั้นเกินไป','auth/invalid-email':'รูปแบบอีเมลไม่ถูกต้อง','auth/too-many-requests':'ลองบ่อยเกินไป รอสักครู่'};
async function doLogin(){const e=$('#lu').value.trim(),p=$('#lp').value;if(!e||!p)return toast('กรอกให้ครบ');window._wl=1;
 try{if(amode=='up'){pendName=$('#lf').value.trim();const c=await auth.createUserWithEmailAndPassword(e,p);await c.user.sendEmailVerification();toast(window.LOCAL?'สมัครสมาชิกสำเร็จ':'ส่งลิงก์ยืนยันไปที่อีเมลแล้ว')}else await auth.signInWithEmailAndPassword(e,p)}catch(x){window._wl=0;toast(ERR[x.code]||'เกิดข้อผิดพลาด: '+x.code)}}
async function doGoogle(){window._wl=1;try{await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())}catch(x){toast(ERR[x.code]||'เข้าสู่ระบบไม่สำเร็จ')}}
function logout(){auth.signOut();go('shop')}
function verifyBox(){return `<div class="card" style="max-width:440px;margin:auto"><h3 style="margin-top:0">ยืนยันอีเมลก่อนสั่งซื้อ</h3><p>เราส่งลิงก์ยืนยันไปที่ <b>${esc(me.email)}</b> แล้ว กดลิงก์ในอีเมล (ดูในกล่องสแปมด้วย) จากนั้นกดปุ่มด้านล่าง</p><button class="btn w" onclick="chkVerify()">ฉันยืนยันแล้ว</button><button class="btn g w" onclick="resend()">ส่งอีเมลยืนยันอีกครั้ง</button></div>`}
async function chkVerify(){const u=auth.currentUser;await u.reload();await auth.currentUser.getIdToken(true);if(!auth.currentUser.emailVerified)return toast('ยังไม่พบการยืนยัน ลองใหม่อีกครั้ง');
 await db.collection('users').doc(me.user).update({role:'owner'}).catch(()=>{});location.reload()}
async function resend(){try{await auth.currentUser.sendEmailVerification();toast('ส่งอีเมลแล้ว')}catch(e){toast('ส่งบ่อยเกินไป ลองใหม่ภายหลัง')}}
const MSG={'รอตรวจสลิป':['⏳','ร้านกำลังตรวจสอบสลิปของคุณ'],'รับยอดแล้ว':['✅','ร้านได้รับยอดโอนแล้ว กำลังเตรียมสินค้า'],'ได้ของแล้ว':['📦','ร้านได้รับสินค้าครบแล้ว เตรียมจัดส่ง'],'จัดส่งแล้ว':['🚚','สินค้าจัดส่งแล้ว'],'ยกเลิก':['❌','ออเดอร์นี้ถูกยกเลิก'],'รับยอดบางส่วน':['🟡','ร้านได้รับยอดบางรายการแล้ว']};
function my(){if(!me)return login();const L=O.filter(o=>o.user==me.user);if(!L.length)return `<div class="card">ยังไม่มีออเดอร์ <button class="btn" onclick="go('shop')">เลือกสินค้า</button></div>`;
 return L.map(o=>{const i=o.status=='รับยอดบางส่วน'?0:FLOW.indexOf(o.status),n=o.items.length,g=o.items.filter(x=>x.got).length,m=MSG[o.status]||['',''];
 return `<div class="card oc"><div class="row"><div><div class="mu">หมายเลขออเดอร์</div><b class="ono">${esc(o.id)}</b></div><div class="sp" style="text-align:right"><div class="mu">${new Date(o.date).toLocaleDateString(lang=='en'?'en-GB':'th-TH',{day:'numeric',month:'short',year:'numeric'})}</div><b>${fmt(o.total)}</b></div></div>
 <div class="stt">${m[0]} <b>${esc(o.status)}</b><span>${m[1]}</span></div>
 ${o.status=='ยกเลิก'?'':`<div class="steps">${FLOW.map((s,k)=>`<span class="${k<=i?'on':''}">${k<i?'✓ ':''}${s}</span>`).join('')}</div>`}
 <div class="mu" style="margin:10px 0 4px">สินค้า ${n} รายการ · ของมาแล้ว ${g}/${n}</div><div class="bar"><i style="width:${g/n*100}%"></i></div>
 ${o.items.map(x=>{const p=prod(x.id);return `<div class="ln"><img src="${esc(p?.img||ph())}" alt=""><div class="f"><b>${esc(lang=='en'&&x.en?x.en:x.name)}</b>${x.opt?`<div class="mu">${esc(x.opt)}</div>`:''}${x.st?`<div class="mu">• ${esc(x.st)}</div>`:''}<div class="mu">รหัสสินค้า ${esc(x.sku||(p?skuOf(p):'-'))} · ${x.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</div><div class="mu">${fmt(x.price)} × ${x.qty} = ${fmt(x.price*x.qty)}</div></div><span class="bd ${x.got?'':'out'}">${x.got?'ของมาแล้ว':'รอของ'}</span></div>`}).join('')}</div>`}).join('')}

const VP=()=>P.filter(p=>!p.hide&&!(evOf(evId(p))||{}).hide),inPair=(p,id)=>p.mid==id||((optList(p)||{items:[]}).items.some(x=>x.mid==id));

const phDigits=s=>{let d=String(s||'').replace(/[^\d+]/g,'');if(d.startsWith('+66'))d='0'+d.slice(3);else if(/^66\d{9}$/.test(d.replace(/\D/g,'')))d='0'+d.replace(/\D/g,'').slice(2);return d.replace(/\D/g,'')};
const phCheck=s=>{const d=phDigits(s);if(!d)return{ok:false,m:'กรุณากรอกเบอร์โทร'};if(d[0]!='0')return{ok:false,m:'เบอร์ต้องขึ้นต้นด้วย 0 (หรือ +66)'};
 if(/^0[689]/.test(d))return d.length==10?{ok:true,m:'เบอร์มือถือถูกต้อง'}:{ok:false,m:`เบอร์มือถือต้องมี 10 หลัก (ตอนนี้ ${d.length})`};
 if(/^0[2-7]/.test(d))return d.length==9?{ok:true,m:'เบอร์บ้านถูกต้อง'}:{ok:false,m:`เบอร์บ้านต้องมี 9 หลัก (ตอนนี้ ${d.length})`};
 return{ok:false,m:'เบอร์ไม่ถูกต้อง (มือถือขึ้นต้น 06, 08, 09 · เบอร์บ้านขึ้นต้น 02–07)'}};
const phFmt=d=>{d=String(d).slice(0,10);const j=a=>a.filter(Boolean).join('-');if(/^0[689]/.test(d))return j([d.slice(0,3),d.slice(3,6),d.slice(6)]);if(/^02/.test(d))return j([d.slice(0,2),d.slice(2,5),d.slice(5)]);return j([d.slice(0,3),d.slice(3,6),d.slice(6)])};
function phIn(el){el.value=phFmt(phDigits(el.value));phHint()}
function phHint(){const el=$('#t'),h=$('#tph');if(!el||!h)return;const raw=el.value.trim();if(!raw){h.className='hint';h.textContent=TT('เบอร์มือถือ 10 หลัก เช่น 081-234-5678 หรือเบอร์บ้าน 9 หลัก');return}const c=phCheck(raw);h.className='hint '+(c.ok?'ok':'bad');h.textContent=(c.ok?'✓ ':'✗ ')+TT(c.m)}

const WLC=['อุนย่าอุนยายมาแล้ววว หลานรออยู่เยยย','มาหาหลาน หรือมาหาเมน? เข้ามาเลยค่า','ตกหลานก็มี ตกพ่อๆ แม่ๆ ก็มา','บ้านนี้เห่อทั้งหลาน รักทั้งเมน','เมนใคร หลานใคร เลือกได้เลยน้า','มาดูเฉยๆ ก็ได้ แต่ระวังโดนตกเพิ่มนะ','รับพรีสินค้าศิลปินและมาสคอตจาก GMMTV SHOP','ของเมนก็มี ของหลานก็มา ส่งถึงหน้าบ้าน'];
function welcome(){const n=me?(me.name||'').includes('@')?me.name.split('@')[0]:me.name:'';let e=document.getElementById('wlc');if(!e){e=document.createElement('div');e.id='wlc';e.className='wlc';document.body.appendChild(e)}
 e.innerHTML=`<b>${esc(TT('ยินดีต้อนรับ'))} ${esc(n)}</b><span>${esc(TT(WLC[Math.floor(Math.random()*WLC.length)]))}</span>`;e.classList.remove('s');void e.offsetWidth;e.classList.add('s');clearTimeout(window._wt);window._wt=setTimeout(()=>e.classList.remove('s'),9000)}
