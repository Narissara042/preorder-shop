const ST=[...FLOW,'ยกเลิก'];
const TABS=[['stock','นับสต็อก'],['prod','จัดการสินค้า'],['ord','คำสั่งซื้อ'],['users','ผู้ใช้งาน'],['set','ตั้งค่า']];
function admin(){const T=TABS.filter(([k])=>can(k));if(!can(tab))tab=T[0][0];
 return `<div class="tabs">${T.map(([k,t])=>`<button class="btn ${tab==k?'':'g'}" onclick="tab='${k}';editId=null;render()">${t}</button>`).join('')}</div>`+({stock:aStock,prod:aProd,ord:aOrd,users:aUsers,set:aSet}[tab])()}
const live=()=>O.filter(o=>o.status!='ยกเลิก');
function ordered(id){return live().reduce((a,o)=>a+o.items.filter(i=>i.id==id).reduce((s,i)=>s+i.qty,0),0)}
function aStock(){const rows=P.map(p=>{const q=ordered(p.id);return `<tr><td><b>${esc(p.name)}</b></td><td>${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</td><td>${q}</td><td><input type="number" min="0" value="${p.stock}" onchange="setStock(${p.id},this.value)"></td><td>${fmt(q*p.price)}</td></tr>`}).join('');
 const pre=P.filter(p=>p.type=='pre').reduce((a,p)=>a+ordered(p.id),0),rd=P.filter(p=>p.type=='ready').reduce((a,p)=>a+ordered(p.id),0);
 return `<div class="row" style="margin-bottom:10px"><div class="card">ออเดอร์ ${live().length}</div><div class="card">ขายพร้อมส่ง ${rd} ชิ้น</div><div class="card">พรีออเดอร์ ${pre} ชิ้น</div><div class="card">ยอดขาย ${fmt(live().reduce((a,o)=>a+o.total,0))}</div></div>
 <div class="ov card"><table><tr><th>สินค้า</th><th>ประเภท</th><th>ยอดสั่งแล้ว</th><th>คงเหลือ (แก้ไขได้)</th><th>มูลค่าที่สั่ง</th></tr>${rows}</table></div>`}
function setStock(id,v){prod(id).stock=Math.max(0,+v||0);sv('p',P);toast('บันทึกสต็อกแล้ว')}
function aProd(){const p=editId?prod(editId):{type:'ready',stock:0,price:0};
 return `<div class="card"><h3 style="margin-top:0">${editId?'แก้ไขสินค้า':'เพิ่มสินค้า'}</h3><div class="cols">
 <div><label>ชื่อสินค้า</label><input id="pn" value="${esc(p.name)}"><label>รหัสสินค้า (เว้นว่าง = สร้างอัตโนมัติ)</label><input id="pk" value="${esc(editId?skuOf(p):'')}"><label>ราคา (บาท)</label><input id="pp" type="number" value="${p.price}"><label>จำนวน / โควตา</label><input id="ps" type="number" value="${p.stock}"></div>
 <div><label>ประเภท</label><select id="pt"><option value="ready" ${p.type=='ready'?'selected':''}>พร้อมส่ง</option><option value="pre" ${p.type=='pre'?'selected':''}>พรีออเดอร์</option></select><label>กำหนดได้รับของ (พรีออเดอร์)</label><input id="pe" value="${esc(p.eta)}">
 <label>รูป (ลิงก์ หรือเลือกไฟล์)</label><input id="pi" value="${p.img&&p.img.startsWith('data:')?'':esc(p.img)}" placeholder="https://..."><input type="file" accept="image/*" onchange="fit(this.files[0],500,d=>{window._img=d;toast('เลือกรูปแล้ว')})" style="margin-top:6px"></div></div>
 <div class="row" style="margin-top:10px"><button class="btn" onclick="saveP()">บันทึก</button>${editId?'<button class="btn g" onclick="editId=null;render()">ยกเลิก</button>':''}</div></div>
 <div class="card ov" style="margin-top:12px"><table>${P.map(p=>`<tr><td style="width:60px"><img src="${img(p)}" width="48" height="48" style="border-radius:6px;object-fit:cover" alt=""></td><td><b>${esc(p.name)}</b><div class="mu">${esc(skuOf(p))}</div></td><td>${fmt(p.price)}</td><td>${p.type=='pre'?'พรีฯ':'พร้อมส่ง'}</td><td><button class="btn g" onclick="editId=${p.id};render()">แก้ไข</button> <button class="btn g" onclick="delP(${p.id})">ลบ</button></td></tr>`).join('')}</table></div>`}
function saveP(){const n=$('#pn').value.trim();if(!n)return toast('ใส่ชื่อสินค้า');const old=editId?prod(editId):null;
 const o={id:old?old.id:Date.now(),sku:$('#pk').value.trim()||old?.sku||nextSku(),name:n,price:+$('#pp').value||0,stock:Math.max(0,+$('#ps').value||0),type:$('#pt').value,eta:$('#pe').value.trim(),img:window._img||$('#pi').value.trim()||(old?.img||'')};
 old?Object.assign(old,o):P.push(o);window._img='';sv('p',P);editId=null;toast('บันทึกแล้ว');render()}
function delP(id){if(confirm('ลบสินค้านี้?')){P=P.filter(p=>p.id!=id);C=C.filter(l=>l.id!=id);sv('p',P);sv('c',C);render()}}
function aOrd(){if(!O.length)return '<div class="card">ยังไม่มีคำสั่งซื้อ</div>';
 return `<div class="row" style="margin-bottom:10px"><button class="btn g" onclick="csv()">ดาวน์โหลด CSV</button></div>`+O.map(o=>`<div class="card" style="margin-bottom:10px"><div class="row"><b>${o.id}</b><span class="mu">${new Date(o.date).toLocaleString('th-TH')}</span><select class="sp" style="width:auto" onchange="setSt('${o.id}',this.value)">${ST.map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select></div>
 <div>${o.items.map((i,k)=>`<label style="display:flex;gap:6px;align-items:center;margin:2px 0;color:var(--tx);font-size:15px"><input type="checkbox" style="width:auto" ${i.got?'checked':''} onchange="setGot('${o.id}',${k},this.checked)">${esc(i.name)} ×${i.qty} <span class="mu">(${i.type=='pre'?'พรีฯ':'พร้อมส่ง'}) · ของมาแล้ว</span></label>`).join('')}</div>
 <div class="mu">${esc(o.name)} · ${esc(o.phone)} · ${esc(o.addr)}<br>ชำระ: ${{promptpay:'พร้อมเพย์',transfer:'โอน',cod:'ปลายทาง'}[o.method]}</div>
 <div class="row"><b>${fmt(o.total)}</b>${o.slip?`<a href="${esc(o.slip)}" target="_blank" rel="noopener">ดูสลิป</a>`:''}</div></div>`).join('')}
function setSt(id,s){const o=O.find(x=>x.id==id),was=o.status=='ยกเลิก',now=s=='ยกเลิก';
 if(now&&!was)o.items.forEach(i=>{const p=prod(i.id);if(p)p.stock+=i.qty});
 if(!now&&was)o.items.forEach(i=>{const p=prod(i.id);if(p)p.stock=Math.max(0,p.stock-i.qty)});
 o.status=s;sv('o',O);sv('p',P);render()}
function csv(){const q=v=>'"'+String(v).replace(/"/g,'""')+'"';const r=[['เลขที่','วันที่','ชื่อ','โทร','ที่อยู่','รายการ','ยอดรวม','ชำระ','สถานะ'].map(q).join(',')];
 O.forEach(o=>r.push([o.id,o.date,o.name,o.phone,o.addr,o.items.map(i=>i.name+'x'+i.qty).join('; '),o.total,o.method,o.status].map(q).join(',')));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+r.join('\n')],{type:'text/csv'}));a.download='orders.csv';a.click()}
function setGot(id,k,v){O.find(x=>x.id==id).items[k].got=v;sv('o',O);toast('อัปเดตแล้ว')}
const ROLES=[['owner','เจ้าของ'],['staff','พนักงาน'],['customer','ลูกค้า']];
function aUsers(){return `<div class="card ov"><table><tr><th>ผู้ใช้</th><th>ชื่อ</th><th>สิทธิ์</th><th></th></tr>${U.map((u,i)=>`<tr><td>${esc(u.user)}</td><td>${esc(u.name)}</td><td><select style="width:auto" ${u.user==me.user?'disabled':''} onchange="U[${i}].role=this.value;sv('u',U)">${ROLES.map(([v,t])=>`<option value="${v}" ${u.role==v?'selected':''}>${t}</option>`).join('')}</select></td><td>${u.user==me.user?'':`<button class="btn g" onclick="delU(${i})">ลบ</button>`}</td></tr>`).join('')}</table></div>
<div class="card" style="margin-top:12px;max-width:420px"><b>เพิ่มพนักงาน</b><label>ชื่อผู้ใช้</label><input id="nu"><label>รหัสผ่าน</label><input id="np"><button class="btn w" onclick="addStaff()">เพิ่ม</button><p class="mu">เจ้าของ: ทุกเมนู · พนักงาน: นับสต็อก + คำสั่งซื้อ · ลูกค้า: ดูออเดอร์ของตัวเอง</p></div>`}
function addStaff(){const u=$('#nu').value.trim(),p=$('#np').value;if(!u||!p||U.some(x=>x.user==u))return toast('ข้อมูลไม่ครบหรือชื่อซ้ำ');U.push({user:u,pw:p,role:'staff',name:u});sv('u',U);render()}
function delU(i){if(confirm('ลบผู้ใช้นี้?')){U.splice(i,1);sv('u',U);render()}}
function aSet(){return `<div class="card" style="max-width:520px"><label>ชื่อร้าน (แสดงที่หัวเว็บและ footer)</label><input id="st" value="${esc(S.title)}">
 <label>รูปแบนเนอร์หัวเว็บ</label><input type="file" accept="image/*" onchange="fit(this.files[0],1400,d=>{S.banner=d;toast('เลือกรูปแล้ว กดบันทึก')})"><button class="btn g" style="margin-top:6px" onclick="S.banner='';sv('s',S);nav()">ลบแบนเนอร์</button>
 <label>ข้อมูลบัญชี / พร้อมเพย์ (แสดงในหน้าชำระเงิน)</label><textarea id="sb" rows="3">${esc(S.bank)}</textarea>
 <label>รูป QR ร้าน</label><input type="file" accept="image/*" onchange="fit(this.files[0],500,d=>{S.qr=d;toast('เลือก QR แล้ว กดบันทึก')})">
 <button class="btn w" onclick="S.title=$('#st').value||S.title;S.bank=$('#sb').value;sv('s',S);toast('บันทึกแล้ว');nav()">บันทึกการตั้งค่า</button>
 <button class="btn g w" onclick="if(confirm('ล้างข้อมูลทั้งหมดในเครื่องนี้?')){localStorage.clear();location.reload()}">รีเซ็ตข้อมูล</button></div>`}
const nextSku=()=>'P'+String(Math.max(0,...P.map(x=>parseInt(String(skuOf(x)).slice(1))||0))+1).padStart(3,'0');
