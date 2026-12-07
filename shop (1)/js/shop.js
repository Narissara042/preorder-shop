function shop(){
 const list=P.filter(p=>flt=='all'||p.type==flt);
 return `<div class="tabs">${[['all','ทั้งหมด'],['ready','พร้อมส่ง'],['pre','พรีออเดอร์']].map(([k,t])=>`<button class="btn ${flt==k?'':'g'}" onclick="flt='${k}';render()">${t}</button>`).join('')}</div>
 <div class="grid">${list.map(p=>{const out=p.stock<=0;return `<div class="card"><img class="p" src="${img(p)}" alt="${esc(p.name)}">
 <div style="margin:8px 0 2px"><span class="bd ${p.type=='pre'?'pre':''}">${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</span> ${out?'<span class="bd out">หมด</span>':''}</div>
 <div><b>${esc(p.name)}</b></div><div class="mu">รหัส ${esc(skuOf(p))}</div><div class="pr">${fmt(p.price)}</div>
 <div class="mu">${p.type=='pre'?'โควตาคงเหลือ':'คงเหลือ'} ${p.stock} ชิ้น${p.type=='pre'&&p.eta?' · ได้รับของ '+esc(p.eta):''}</div>
 <button class="btn w" ${out?'disabled':''} onclick="add(${p.id})">${out?'สินค้าหมด':p.type=='pre'?'พรีออเดอร์':'ใส่ตะกร้า'}</button></div>`}).join('')||'<p class="mu">ยังไม่มีสินค้า</p>'}</div>`}
function add(id){const p=prod(id),max=p.stock-(C.find(x=>x.id==id)?.qty||0);if(max<=0)return toast('ในตะกร้าครบตามสต็อกแล้ว');qm={id,q:1,max};mdl()}
let qm;
function mdl(){const p=prod(qm.id),m=$('#md');m.hidden=false;m.innerHTML=`<div class="mb"><div class="card" style="max-width:320px;margin:auto;width:100%"><b>${esc(p.name)}</b><div class="mu">${fmt(p.price)} · เลือกได้สูงสุด ${qm.max} ชิ้น</div><div class="row" style="justify-content:center;margin:12px 0"><button class="btn g" onclick="qc(-1)">−</button><b style="font-size:20px">${qm.q}</b><button class="btn g" onclick="qc(1)">+</button></div><div class="tot" style="padding:0">${fmt(p.price*qm.q)}</div><button class="btn w" onclick="qok()">ใส่ตะกร้า ${qm.q} ชิ้น</button><button class="btn g w" onclick="$('#md').hidden=true">ยกเลิก</button></div></div>`}
function qc(d){qm.q=Math.min(qm.max,Math.max(1,qm.q+d));mdl()}
function qok(){const l=C.find(x=>x.id==qm.id);l?l.qty+=qm.q:C.push({id:qm.id,qty:qm.q});sv('c',C);$('#md').hidden=true;toast('เพิ่มลงตะกร้าแล้ว');nav()}
function chg(id,d){const l=C.find(x=>x.id==id),p=prod(id);l.qty+=d;if(l.qty>p.stock){l.qty=p.stock;toast('เกินสต็อก')}if(l.qty<=0)C=C.filter(x=>x.id!=id);sv('c',C);render()}
function lines(){return C.map(l=>{const p=prod(l.id);return p?`<div class="ln"><img src="${img(p)}" alt=""><div class="f"><b>${esc(p.name)}</b><div class="mu">${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'} · ${fmt(p.price)}</div></div><b>×${l.qty}</b><b>${fmt(p.price*l.qty)}</b></div>`:''}).join('')}
function cart(){if(!C.length)return `<div class="card"><p>ตะกร้าว่าง</p><button class="btn" onclick="go('shop')">เลือกสินค้า</button></div>`;
 return `<div class="card"><h3 style="margin-top:0">ตะกร้าสินค้า</h3>${C.map(l=>{const p=prod(l.id);return `<div class="ln"><img src="${img(p)}" alt=""><div class="f"><b>${esc(p.name)}</b><div class="mu">${fmt(p.price)}</div></div><button class="btn g" onclick="chg(${p.id},-1)">−</button><b>${l.qty}</b><button class="btn g" onclick="chg(${p.id},1)">+</button><b>${fmt(p.price*l.qty)}</b></div>`}).join('')}
 <div class="tot">รวม ${fmt(sum())}</div><button class="btn w" onclick="go('checkout')">ดำเนินการสั่งซื้อ</button></div>`}
function checkout(){if(!C.length)return cart();if(!me){nextR='checkout';toast('กรุณาเข้าสู่ระบบก่อนสั่งซื้อ');go('login');return ''}
 return `<div class="cols"><div class="card"><h3 style="margin-top:0">ข้อมูลจัดส่ง</h3>
 <label>ชื่อ-นามสกุล</label><input id="n" value="${esc(D.name)}"><label>เบอร์โทร</label><input id="t" inputmode="tel" value="${esc(D.phone)}">
 <label>ที่อยู่จัดส่ง</label><textarea id="a" rows="3">${esc(D.addr)}</textarea>
 <label>วิธีชำระเงิน</label><select id="m"><option value="promptpay">พร้อมเพย์ / QR</option><option value="transfer">โอนผ่านบัญชีธนาคาร</option></select>
 <button class="btn w" onclick="toPay()">ไปหน้าชำระเงิน</button></div>
 <div class="card"><h3 style="margin-top:0">สรุปรายการ</h3>${lines()}<div class="tot">ยอดรวม ${fmt(sum())}</div></div></div>`}
function toPay(){const v=i=>$(i).value.trim();D={...D,name:v('#n'),phone:v('#t'),addr:v('#a'),method:$('#m').value};
 if(!D.name||!D.phone||!D.addr)return toast('กรอกข้อมูลให้ครบ');sv('d',D);go('pay')}
function pay(){if(!me)return checkout();if(!C.length||!D.name)return checkout();const m=D.method;
 return `<div class="cols"><div class="card"><h3 style="margin-top:0">ชำระเงิน · ${fmt(sum())}</h3>
 ${m=='cod'?'<p>ชำระเงินสดกับพนักงานจัดส่งเมื่อได้รับสินค้า</p>':`${S.qr?`<img class="qr" src="${esc(S.qr)}" alt="QR">`:'<p class="mu">(ร้านยังไม่ได้อัปโหลด QR)</p>'}<p style="white-space:pre-line;text-align:center">${esc(S.bank)}</p>
 <label>แนบสลิปโอนเงิน</label><input type="file" accept="image/*" onchange="fit(this.files[0],700,d=>{D.slip=d;toast('แนบสลิปแล้ว')})">`}
 <button class="btn w" onclick="place()">ยืนยันคำสั่งซื้อ</button><button class="btn g w" onclick="go('checkout')">ย้อนกลับ</button></div>
 <div class="card"><h3 style="margin-top:0">สรุปรายการ</h3>${lines()}<div class="mu">ส่งถึง: ${esc(D.name)} · ${esc(D.phone)}<br>${esc(D.addr)}</div><div class="tot">${fmt(sum())}</div></div></div>`}
function place(){for(const l of C){if(l.qty>prod(l.id).stock)return toast('สินค้าบางรายการไม่พอ กรุณาตรวจตะกร้า')}
 if(D.method!='cod'&&!D.slip&&!confirm('ยังไม่ได้แนบสลิป ยืนยันสั่งซื้อเลยไหม?'))return;
 const id='GM'+Date.now().toString(36).toUpperCase();
 const items=C.map(l=>{const p=prod(l.id);p.stock-=l.qty;return{id:p.id,sku:skuOf(p),name:p.name,price:p.price,qty:l.qty,type:p.type}});
 O.unshift({id,user:me.user,date:new Date().toISOString(),items:items.map(i=>({...i,got:false})),name:D.name,phone:D.phone,addr:D.addr,method:D.method,slip:D.slip||'',total:sum(),status:'รอตรวจสลิป'});
 sv('o',O);sv('p',P);C=[];sv('c',C);D.slip='';sv('d',D);lastId=id;go('done')}
function done(){const o=O.find(x=>x.id==lastId);if(!o)return shop();
 return `<div class="card" style="max-width:560px;margin:auto"><h2 style="margin-top:0">✅ สั่งซื้อสำเร็จ</h2><p>เลขที่คำสั่งซื้อ <b>${o.id}</b><br><span class="mu">สถานะ: ${esc(o.status)}</span></p>
 ${o.items.map(i=>`<div class="ln"><div class="f"><b>${esc(i.name)}</b><div class="mu">${i.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'} · ${fmt(i.price)} × ${i.qty}</div></div><b>${fmt(i.price*i.qty)}</b></div>`).join('')}
 <div class="tot">รวมทั้งหมด ${fmt(o.total)}</div><p class="mu">${esc(o.name)} · ${esc(o.phone)}<br>${esc(o.addr)}</p><button class="btn w" onclick="go('shop')">กลับไปเลือกสินค้า</button><button class="btn g w" onclick="go('my')">ติดตามสถานะออเดอร์</button></div>`}

const FLOW=['รอตรวจสลิป','รับยอดแล้ว','ได้ของแล้ว','จัดส่งแล้ว'];
function login(){const u=amode=='up';return `<div class="card" style="max-width:340px;margin:auto"><h3 style="margin-top:0">${u?'สมัครสมาชิก':'เข้าสู่ระบบ'}</h3>${u?'<label>ชื่อ-นามสกุล</label><input id="lf">':''}<label>ชื่อผู้ใช้</label><input id="lu" autocapitalize="none"><label>รหัสผ่าน</label><input id="lp" type="password"><button class="btn w" onclick="doLogin()">${u?'สมัครสมาชิก':'เข้าสู่ระบบ'}</button><button class="btn g w" onclick="amode='${u?'in':'up'}';render()">${u?'มีบัญชีแล้ว? เข้าสู่ระบบ':'ยังไม่มีบัญชี? สมัครสมาชิก'}</button></div>`}
function doLogin(){const u=$('#lu').value.trim(),p=$('#lp').value;if(!u||!p)return toast('กรอกให้ครบ');
 if(amode=='up'){if(U.some(x=>x.user==u))return toast('ชื่อผู้ใช้นี้ถูกใช้แล้ว');U.push({user:u,pw:p,role:'customer',name:$('#lf').value.trim()||u});sv('u',U)}
 const a=U.find(x=>x.user==u&&x.pw==p);if(!a)return toast('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
 me={user:a.user,role:a.role,name:a.name};sv('me',me);const t=nextR=='checkout'?'checkout':isAdm()?'admin':'shop';nextR='shop';amode='in';go(t)}
function logout(){me=null;sv('me',null);go('shop')}
const MSG={'รอตรวจสลิป':['⏳','ร้านกำลังตรวจสอบสลิปของคุณ'],'รับยอดแล้ว':['✅','ร้านได้รับยอดโอนแล้ว กำลังเตรียมสินค้า'],'ได้ของแล้ว':['📦','ร้านได้รับสินค้าครบแล้ว เตรียมจัดส่ง'],'จัดส่งแล้ว':['🚚','สินค้าจัดส่งแล้ว'],'ยกเลิก':['❌','ออเดอร์นี้ถูกยกเลิก']};
function my(){if(!me)return login();const L=O.filter(o=>o.user==me.user);if(!L.length)return `<div class="card">ยังไม่มีออเดอร์ <button class="btn" onclick="go('shop')">เลือกสินค้า</button></div>`;
 return L.map(o=>{const i=FLOW.indexOf(o.status),n=o.items.length,g=o.items.filter(x=>x.got).length,m=MSG[o.status]||['',''];
 return `<div class="card oc"><div class="row"><div><div class="mu">หมายเลขออเดอร์</div><b class="ono">${esc(o.id)}</b></div><div class="sp" style="text-align:right"><div class="mu">${new Date(o.date).toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'})}</div><b>${fmt(o.total)}</b></div></div>
 <div class="stt">${m[0]} <b>${esc(o.status)}</b><span>${m[1]}</span></div>
 ${o.status=='ยกเลิก'?'':`<div class="steps">${FLOW.map((s,k)=>`<span class="${k<=i?'on':''}">${k<i?'✓ ':''}${s}</span>`).join('')}</div>`}
 <div class="mu" style="margin:10px 0 4px">สินค้า ${n} รายการ · ของมาแล้ว ${g}/${n}</div><div class="bar"><i style="width:${g/n*100}%"></i></div>
 ${o.items.map(x=>{const p=prod(x.id);return `<div class="ln"><img src="${esc(p?.img||ph())}" alt=""><div class="f"><b>${esc(x.name)}</b><div class="mu">รหัสสินค้า ${esc(x.sku||(p?skuOf(p):'-'))} · ${x.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</div><div class="mu">${fmt(x.price)} × ${x.qty} = ${fmt(x.price*x.qty)}</div></div><span class="bd ${x.got?'':'out'}">${x.got?'ของมาแล้ว':'รอของ'}</span></div>`}).join('')}</div>`}).join('')}
