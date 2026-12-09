const ST=[...FLOW,'ยกเลิก'];
const TABS=[['stock','นับสต็อก'],['prod','จัดการสินค้า'],['ord','คำสั่งซื้อ'],['masc','หลานๆ & ศิลปิน'],['users','ผู้ใช้งาน'],['set','ตั้งค่า']];
function admin(){const T=TABS.filter(([k])=>can(k));if(!can(tab))tab=T[0][0];
 return `<div class="tabs">${T.map(([k,t])=>`<button class="btn ${tab==k?'':'g'}" onclick="tab='${k}';editId=null;eM=null;render()">${t}</button>`).join('')}</div>`+({stock:aStock,prod:aProd,ord:aOrd,masc:aMasc,users:aUsers,set:aSet}[tab])()}
const live=()=>O.filter(o=>o.status!='ยกเลิก');
function ordered(id){return live().reduce((a,o)=>a+o.items.filter(i=>i.id==id).reduce((s,i)=>s+i.qty,0),0)}
function aStock(){const rows=P.map(p=>{const q=ordered(p.id);return `<tr><td><b>${esc(p.name)}</b></td><td>${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</td><td>${q}</td><td><input type="number" min="0" value="${p.stock}" onchange="setStock(${p.id},this.value)"></td><td>${fmt(q*p.price)}</td></tr>`}).join('');
 const pre=P.filter(p=>p.type=='pre').reduce((a,p)=>a+ordered(p.id),0),rd=P.filter(p=>p.type=='ready').reduce((a,p)=>a+ordered(p.id),0);
 return `<div class="row" style="margin-bottom:10px"><div class="card">ออเดอร์ ${live().length}</div><div class="card">ขายพร้อมส่ง ${rd} ชิ้น</div><div class="card">พรีออเดอร์ ${pre} ชิ้น</div><div class="card">ยอดขาย ${fmt(live().reduce((a,o)=>a+o.total,0))}</div></div>
 <div class="ov card"><table><tr><th>สินค้า</th><th>ประเภท</th><th>ยอดสั่งแล้ว</th><th>คงเหลือ (แก้ไขได้)</th><th>มูลค่าที่สั่ง</th></tr>${rows}</table></div>`}
function setStock(id,v){prod(id).stock=Math.max(0,+v||0);wp(prod(id));toast('บันทึกสต็อกแล้ว')}
function aProd(){const p=editId?prod(editId):{type:'ready',stock:0,price:0};
 return `<div class="card"><h3 style="margin-top:0">${editId?'แก้ไขสินค้า':'เพิ่มสินค้า'}</h3>${P.length?'':'<button class="btn g" style="margin-bottom:8px" onclick="MOCK.forEach(wp)">นำเข้าสินค้าตัวอย่าง 15 ชิ้น</button>'}<div class="cols">
 <div><label>ชื่อสินค้า</label><input id="pn" value="${esc(p.name)}"><label>รหัสสินค้า (เว้นว่าง = สร้างอัตโนมัติ)</label><input id="pk" value="${esc(editId?skuOf(p):'')}"><label>ชื่อสินค้าภาษาอังกฤษ</label><input id="pe2" value="${esc(p.en)}"><label>คู่ หลานๆ + ศิลปิน</label><select id="pm">${M.map(m=>`<option value="${m.id}" ${p.mid==m.id?'selected':''}>${esc(m.th)} · ${esc(m.aTh)}</option>`).join('')}</select><label>ราคา (บาท)</label><input id="pp" type="number" value="${p.price}"><label>จำนวน / โควตา</label><input id="ps" type="number" value="${p.stock}"></div>
 <div><label>ประเภท</label><select id="pt"><option value="ready" ${p.type=='ready'?'selected':''}>พร้อมส่ง</option><option value="pre" ${p.type=='pre'?'selected':''}>พรีออเดอร์</option></select><label>กำหนดได้รับของ (พรีออเดอร์)</label><input id="pe" value="${esc(p.eta)}">
 <label>รูป (ลิงก์ หรือเลือกไฟล์)</label><input id="pi" value="${p.img&&p.img.startsWith('data:')?'':esc(p.img)}" placeholder="https://..."><input type="file" accept="image/*" onchange="fit(this.files[0],500,d=>{window._img=d;toast('เลือกรูปแล้ว')})" style="margin-top:6px"></div></div>
 <div class="row" style="margin-top:10px"><button class="btn" onclick="saveP()">บันทึก</button>${editId?'<button class="btn g" onclick="editId=null;render()">ยกเลิก</button>':''}</div></div>
 <div class="card ov" style="margin-top:12px"><table>${P.map(p=>`<tr><td style="width:60px"><img src="${img(p)}" width="48" height="48" style="border-radius:6px;object-fit:cover" alt=""></td><td><b>${esc(p.name)}</b><div class="mu">${esc(skuOf(p))} · ${esc((mas(p.mid)||{}).th||'-')}</div></td><td>${fmt(p.price)}</td><td>${p.type=='pre'?'พรีฯ':'พร้อมส่ง'}</td><td><button class="btn g" onclick="editId=${p.id};render()">แก้ไข</button> <button class="btn g" onclick="delP(${p.id})">ลบ</button></td></tr>`).join('')}</table></div>`}
function saveP(){const n=$('#pn').value.trim();if(!n)return toast('ใส่ชื่อสินค้า');const old=editId?prod(editId):null;
 const o={id:old?old.id:Date.now(),sku:$('#pk').value.trim()||old?.sku||nextSku(),mid:+$('#pm').value||0,en:$('#pe2').value.trim(),name:n,price:+$('#pp').value||0,stock:Math.max(0,+$('#ps').value||0),type:$('#pt').value,eta:$('#pe').value.trim(),img:window._img||$('#pi').value.trim()||(old?.img||'')};
 old?Object.assign(old,o):P.push(o);wp(old||o);window._img='';editId=null;toast('บันทึกแล้ว');render()}
function delP(id){if(confirm('ลบสินค้านี้?')){P=P.filter(p=>p.id!=id);C=C.filter(l=>l.id!=id);db.collection('products').doc(String(id)).delete();sv('c',C)}}
function aOrd(){if(!O.length)return '<div class="card">ยังไม่มีคำสั่งซื้อ</div>';
 return `<div class="row" style="margin-bottom:10px"><button class="btn g" onclick="csv()">ดาวน์โหลด CSV</button></div>`+O.map(o=>`<div class="card" style="margin-bottom:10px"><div class="row"><b>${o.id}</b><span class="mu">${new Date(o.date).toLocaleString('th-TH')}</span><select class="sp" style="width:auto" onchange="setSt('${o.id}',this.value)">${ST.map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select></div>
 <div>${o.items.map((i,k)=>`<label style="display:flex;gap:6px;align-items:center;margin:2px 0;color:var(--tx);font-size:15px"><input type="checkbox" style="width:auto" ${i.got?'checked':''} onchange="setGot('${o.id}',${k},this.checked)">${esc(i.name)} ×${i.qty} <span class="mu">(${i.type=='pre'?'พรีฯ':'พร้อมส่ง'}) · ของมาแล้ว</span></label>`).join('')}</div>
 <div class="mu">${esc(o.name)} · ${esc(o.phone)} · ${esc(o.addr)}<br>ชำระ: ${{promptpay:'พร้อมเพย์',transfer:'โอน',cod:'ปลายทาง'}[o.method]}</div>
 <div class="row"><b>${fmt(o.total)}</b>${o.slip?`<a href="${esc(o.slip)}" target="_blank" rel="noopener">ดูสลิป</a>`:''}</div></div>`).join('')}
function setSt(id,s){const o=O.find(x=>x.id==id),was=o.status=='ยกเลิก',now=s=='ยกเลิก';
 if(now&&!was)o.items.forEach(i=>{const p=prod(i.id);if(p)p.stock+=i.qty});
 if(!now&&was)o.items.forEach(i=>{const p=prod(i.id);if(p)p.stock=Math.max(0,p.stock-i.qty)});
 o.status=s;wo(o);if(now!=was)o.items.forEach(i=>{const p=prod(i.id);p&&wp(p)})}
function csv(){const q=v=>'"'+String(v).replace(/"/g,'""')+'"';const r=[['เลขที่','วันที่','ชื่อ','โทร','ที่อยู่','รายการ','ยอดรวม','ชำระ','สถานะ'].map(q).join(',')];
 O.forEach(o=>r.push([o.id,o.date,o.name,o.phone,o.addr,o.items.map(i=>i.name+'x'+i.qty).join('; '),o.total,o.method,o.status].map(q).join(',')));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+r.join('\n')],{type:'text/csv'}));a.download='orders.csv';a.click()}
function setGot(id,k,v){O.find(x=>x.id==id).items[k].got=v;wo(O.find(x=>x.id==id));toast('อัปเดตแล้ว')}
const ROLES=[['owner','เจ้าของ'],['staff','พนักงาน'],['customer','ลูกค้า']];
function aUsers(){return `<div class="card ov"><table><tr><th>อีเมล</th><th>ชื่อ</th><th>สิทธิ์</th></tr>${U.map((u,i)=>`<tr><td>${esc(u.email)}</td><td>${esc(u.name)}</td><td><select style="width:auto" ${u.id==me.user?'disabled':''} onchange="setRole(${i},this.value)">${ROLES.map(([v,t])=>`<option value="${v}" ${u.role==v?'selected':''}>${t}</option>`).join('')}</select></td></tr>`).join('')}</table></div><p class="mu">เจ้าของ: ทุกเมนู · พนักงาน: นับสต็อก + คำสั่งซื้อ · ลูกค้า: ดูออเดอร์ของตัวเอง<br>ให้พนักงานสมัครสมาชิกเองก่อน แล้วมาเปลี่ยนสิทธิ์ที่นี่</p>`}
function setRole(i,v){U[i].role=v;db.collection('users').doc(U[i].id).set({email:U[i].email,name:U[i].name,role:v});toast('บันทึกสิทธิ์แล้ว')}
function aSet(){return `<div class="card" style="max-width:520px"><label>ชื่อร้าน (แสดงที่หัวเว็บและ footer)</label><input id="st" value="${esc(S.title)}">
 <label>รูปแบนเนอร์หัวเว็บ</label><input type="file" accept="image/*" onchange="fit(this.files[0],1400,d=>{S.banner=d;toast('เลือกรูปแล้ว กดบันทึก')})"><button class="btn g" style="margin-top:6px" onclick="S.banner='';saveS();nav()">ลบแบนเนอร์</button>
 <label>ข้อมูลบัญชี / พร้อมเพย์ (แสดงในหน้าชำระเงิน)</label><textarea id="sb" rows="3">${esc(S.bank)}</textarea>
 <label>รูป QR ร้าน</label><input type="file" accept="image/*" onchange="fit(this.files[0],500,d=>{S.qr=d;toast('เลือก QR แล้ว กดบันทึก')})">
 <button class="btn w" onclick="S.title=$('#st').value||S.title;S.bank=$('#sb').value;saveS();toast('บันทึกแล้ว');nav()">บันทึกการตั้งค่า</button>
 <button class="btn g w" onclick="if(confirm('ล้างข้อมูลทั้งหมดในเครื่องนี้?')){localStorage.clear();location.reload()}">รีเซ็ตข้อมูล</button></div>`}
const nextSku=()=>'P'+String(Math.max(0,...P.map(x=>parseInt(String(skuOf(x)).slice(1))||0))+1).padStart(3,'0');

let eM=null;
function aMasc(){const m=eM?mas(eM):{};
 return `<div class="card"><h3 style="margin-top:0">${eM?'แก้ไข':'เพิ่ม'}หลานๆ + ศิลปิน (เป็นคู่กัน)</h3>${M.length?'':'<button class="btn g" style="margin-bottom:8px" onclick="MASCOTS.forEach(wm)">นำเข้ารายชื่อ 26 คู่</button>'}
 <div class="cols"><div><label>ชื่อหลานๆ (ไทย)</label><input id="mt" value="${esc(m.th)}"><label>Mascot name (EN)</label><input id="me" value="${esc(m.en)}"><label>รูปหลานๆ</label><input type="file" accept="image/*" onchange="fit(this.files[0],300,d=>{window._mi=d;toast('เลือกรูปแล้ว')})"></div>
 <div><label>ชื่อคู่ศิลปิน (ไทย)</label><input id="at" value="${esc(m.aTh)}"><label>Artist pair name (EN)</label><input id="ae" value="${esc(m.aEn)}"><label>รูปศิลปิน</label><input type="file" accept="image/*" onchange="fit(this.files[0],300,d=>{window._ai=d;toast('เลือกรูปแล้ว')})"></div></div>
 <div class="row" style="margin-top:10px"><button class="btn" onclick="saveM()">บันทึก</button>${eM?'<button class="btn g" onclick="eM=null;render()">ยกเลิก</button>':''}</div></div>
 <div class="card ov" style="margin-top:12px"><table><tr><th></th><th>หลานๆ</th><th>ศิลปิน (คู่)</th><th></th></tr>${M.map(m=>`<tr><td><img src="${esc(mAv(m))}" width="44" height="44" style="border-radius:50%;object-fit:cover" alt=""></td><td><b>${esc(m.th)}</b><div class="mu">${esc(m.en)}</div></td><td><b>${esc(m.aTh)}</b><div class="mu">${esc(m.aEn)}</div></td><td><button class="btn g" onclick="eM=${m.id};render()">แก้ไข</button> <button class="btn g" onclick="delM(${m.id})">ลบ</button></td></tr>`).join('')}</table></div>`}
function saveM(){const th=$('#mt').value.trim(),aTh=$('#at').value.trim();if(!th||!aTh)return toast('กรอกชื่อหลานๆ และชื่อศิลปินให้ครบ');const o=eM?mas(eM):null;
 wm({id:o?o.id:Date.now(),th,en:$('#me').value.trim()||th,aTh,aEn:$('#ae').value.trim()||aTh,img:window._mi||o?.img||'',aimg:window._ai||o?.aimg||''});window._mi=window._ai='';eM=null;toast('บันทึกแล้ว');render()}
function delM(id){const n=P.filter(p=>p.mid==id).length;if(confirm(n?`มีสินค้า ${n} ชิ้นผูกกับคู่นี้ ลบแล้วสินค้าเหล่านั้นจะไม่มีชื่อคู่ ยืนยัน?`:'ลบคู่นี้?'))db.collection('mascots').doc(String(id)).delete()}
