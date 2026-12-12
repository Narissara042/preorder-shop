const ST=[...FLOW,'ยกเลิก'];
const TABS=[['dash','Dashboard'],['prod','สินค้า'],['ord','คำสั่งซื้อ'],['stock','นับสต็อก'],['masc','หลานๆ & ศิลปิน'],['users','ผู้ใช้งาน'],['set','ตั้งค่า']];
function admin(){const T=TABS.filter(([k])=>can(k));if(!can(tab))tab=T[0][0];
 return `<div class="adh"><h2>${esc(S.title)} — หลังบ้าน</h2><p>${esc(me.name)} · ${ROLE[me.role]||''} · ${new Date().toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'})}</p></div><div class="atabs">${T.map(([k,t])=>`<button class="${tab==k?'on':''}" onclick="tab='${k}';editId=null;eM=null;render()">${t}</button>`).join('')}</div>`+({dash:aDash,prod:aProd,ord:aOrd,stock:aStock,masc:aMasc,users:aUsers,set:aSet}[tab])()}
const PAID=['รับยอดแล้ว','ได้ของแล้ว','จัดส่งแล้ว'];
const icost=i=>(i.cost??(prod(i.id)||{}).cost??0)*i.qty;
function aDash(){const live=O.filter(o=>o.status!='ยกเลิก'),paid=O.filter(o=>PAID.includes(o.status)),pend=O.filter(o=>o.status=='รอตรวจสลิป');
 const inc=paid.reduce((a,o)=>a+o.total,0),cost=paid.reduce((a,o)=>a+o.items.reduce((s,i)=>s+icost(i),0),0),pf=inc-cost,val=live.reduce((a,o)=>a+o.total,0);
 const sold={};live.forEach(o=>o.items.forEach(i=>{sold[i.id]=(sold[i.id]||0)+i.qty}));
 const top=Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,5),low=P.filter(p=>p.stock<=5).sort((a,b)=>a.stock-b.stock).slice(0,6),nocost=P.filter(p=>!p.cost).length;
 const K=(l,v,c='')=>`<div class="kpi ${c}"><div class="mu">${l}</div><b>${v}</b></div>`;
 return `<div class="kpis">${K('ลูกค้า',new Set(live.map(o=>o.user||o.phone)).size)}${K('ออเดอร์',live.length)}${K('มูลค่าออเดอร์',fmt(val))}${K('รายได้ทั้งหมด (Income)',fmt(inc))}${K('ต้นทุนสินค้า',fmt(cost))}${K('กำไร / ขาดทุน',(pf<0?'−':pf>0?'+':'')+fmt(Math.abs(pf)),pf<0?'neg':pf>0?'pos':'')}</div>
 <div class="pn2"><div class="card"><h3 style="margin-top:0">ภาพรวมร้าน</h3><p>${esc(S.title)}<br><span class="mu">สินค้า ${P.length} รายการ · หลานๆ/ศิลปิน ${M.length} คู่</span></p>
 <div class="note">รายได้นับเฉพาะออเดอร์ที่ยืนยันรับยอดแล้ว (รับยอดแล้ว / ได้ของแล้ว / จัดส่งแล้ว) · ต้นทุนคิดจากต้นทุนต่อชิ้น × จำนวน ณ เวลาที่สั่ง · ออเดอร์ที่รอตรวจสลิป ${pend.length} รายการ (${fmt(pend.reduce((a,o)=>a+o.total,0))}) ยังไม่นับเป็นรายได้${nocost?`<br>⚠ มีสินค้า ${nocost} รายการที่ยังไม่ใส่ต้นทุน กำไรอาจคลาดเคลื่อน`:''}</div>
 <h4>สินค้าขายดี</h4>${top.length?`<ul>${top.map(([id,q])=>`<li>${esc((prod(id)||{}).name||'#'+id)} — ${q} ชิ้น</li>`).join('')}</ul>`:'<p class="mu">ยังไม่มียอดขาย</p>'}</div>
 <div class="card"><h3 style="margin-top:0">สถานะออเดอร์</h3><ul>${[...FLOW,'ยกเลิก'].map(s=>`<li>${s}: <b>${O.filter(o=>o.status==s).length}</b></li>`).join('')}</ul><h4>สินค้าใกล้หมด (≤5 ชิ้น)</h4>${low.length?`<ul>${low.map(p=>`<li>${esc(p.name)} — เหลือ ${p.stock}</li>`).join('')}</ul>`:'<p class="mu">ไม่มี</p>'}</div></div>`}

const live=()=>O.filter(o=>o.status!='ยกเลิก');
function ordered(id){return live().reduce((a,o)=>a+o.items.filter(i=>i.id==id).reduce((s,i)=>s+i.qty,0),0)}
function aStock(){const rows=P.map(p=>{const q=ordered(p.id);return `<tr><td><b>${esc(p.name)}</b></td><td>${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</td><td>${q}</td><td><input type="number" min="0" value="${p.stock}" onchange="setStock(${p.id},this.value)"></td><td>${fmt(q*p.price)}</td></tr>`}).join('');
 const pre=P.filter(p=>p.type=='pre').reduce((a,p)=>a+ordered(p.id),0),rd=P.filter(p=>p.type=='ready').reduce((a,p)=>a+ordered(p.id),0);
 return `<div class="row" style="margin-bottom:10px"><div class="card">ออเดอร์ ${live().length}</div><div class="card">ขายพร้อมส่ง ${rd} ชิ้น</div><div class="card">พรีออเดอร์ ${pre} ชิ้น</div><div class="card">ยอดขาย ${fmt(live().reduce((a,o)=>a+o.total,0))}</div></div>
 <div class="ov card"><table><tr><th>สินค้า</th><th>ประเภท</th><th>ยอดสั่งแล้ว</th><th>คงเหลือ (แก้ไขได้)</th><th>มูลค่าที่สั่ง</th></tr>${rows}</table></div>`}
function setStock(id,v){prod(id).stock=Math.max(0,+v||0);wp(prod(id));toast('บันทึกสต็อกแล้ว')}
let pq='';
const pFil=()=>P.filter(p=>{const m=mas(p.mid)||{};return !pq||[p.sku||skuOf(p),p.name,p.en,m.th,m.en,m.aTh,m.aEn].join(' ').toLowerCase().includes(pq.toLowerCase())});
const pRows=L=>L.map(p=>{const m=mas(p.mid);return `<tr><td>${esc(p.sku||skuOf(p))}</td><td><b>${esc(p.name)}</b>${p.en?`<div class="mu">${esc(p.en)}</div>`:''}</td><td>${fmt(p.cost||0)}</td><td>${fmt(p.price)}</td><td>${m?`${esc(m.th)} <span class="mu">· ${esc(m.aTh)}</span>`:'<span class="mu">-</span>'}</td><td style="white-space:nowrap"><button class="btn g" onclick="openP(${p.id})">แก้ไข</button> <button class="btn g" onclick="delP(${p.id})">ลบ</button></td></tr>`}).join('')||'<tr><td colspan="6" class="mu">ไม่พบสินค้า</td></tr>';
function aProd(){return `<div class="ahd"><div><h3>สินค้า</h3><div class="mu">${P.length} รายการ</div></div><div class="row sp"><input id="pf" placeholder="ค้นหา Sku / ชื่อ / หลานๆ / ศิลปิน" value="${esc(pq)}" oninput="pq=this.value;$('#pt').innerHTML=pRows(pFil())" style="width:250px"><button class="btn" onclick="openP()">+ เพิ่มสินค้า</button><button class="btn g" onclick="$('#pimp').click()">นำเข้าไฟล์ (CSV / Excel)</button><button class="btn g" onclick="tmplCsv()">โหลดไฟล์ตัวอย่าง</button><input id="pimp" type="file" hidden accept=".csv,.xlsx,.xls" onchange="impFile(this.files[0]);this.value=''"></div></div>
 <div class="card ov"><table><thead><tr><th>Sku</th><th>Item name</th><th>Cost</th><th>Price</th><th>Artist / Mascot</th><th></th></tr></thead><tbody id="pt">${pRows(pFil())}</tbody></table></div>`}
function openP(id){const p=id?prod(id):{type:'ready',stock:0},m=$('#md');window._img='';m.hidden=false;
 m.innerHTML=`<div class="mb"><div class="card" style="max-width:520px;width:100%;max-height:92vh;overflow:auto"><h3 style="margin-top:0">${id?'แก้ไขสินค้า':'เพิ่มสินค้า'}</h3><input type="hidden" id="fid" value="${id||''}">
 <label>Sku *</label><input id="fs" value="${esc(id?(p.sku||skuOf(p)):nextSku())}"><label>Item name *</label><input id="fn" value="${esc(p.name)}">
 <div class="row2"><div><label>Cost (ราคาต้นทุน)</label><input id="fc" type="number" min="0" value="${p.cost??''}"></div><div><label>Price (ราคาขาย) *</label><input id="fp" type="number" min="0" value="${p.price??''}"></div></div>
 <label>Artist / Mascot (คู่)</label><select id="fm"><option value="0">— ไม่ระบุ —</option>${M.map(x=>`<option value="${x.id}" ${p.mid==x.id?'selected':''}>${esc(x.th)} (${esc(x.en)}) · ${esc(x.aTh)} (${esc(x.aEn)})</option>`).join('')}</select>
 <details style="margin-top:10px"><summary class="mu" style="cursor:pointer">ข้อมูลเพิ่มเติม (ชื่อ EN, ประเภท, สต็อก, รูป)</summary><label>ชื่อสินค้าภาษาอังกฤษ</label><input id="fe" value="${esc(p.en)}"><div class="row2"><div><label>ประเภท</label><select id="ft"><option value="ready" ${p.type=='ready'?'selected':''}>พร้อมส่ง</option><option value="pre" ${p.type=='pre'?'selected':''}>พรีออเดอร์</option></select></div><div><label>จำนวน / โควตา</label><input id="fk" type="number" min="0" value="${p.stock??0}"></div></div><label>กำหนดได้รับของ (พรีออเดอร์)</label><input id="fd" value="${esc(p.eta)}"><label>รูปสินค้า</label><input type="file" accept="image/*" onchange="fit(this.files[0],500,d=>{window._img=d;toast('เลือกรูปแล้ว')})"></details>
 <div class="row" style="margin-top:14px"><button class="btn" onclick="saveP()">บันทึก</button><button class="btn g" onclick="$('#md').hidden=true">ยกเลิก</button></div></div></div>`}
function saveP(){const id=+$('#fid').value||0,sku=$('#fs').value.trim(),n=$('#fn').value.trim();
 if(!sku||!n||$('#fp').value==='')return toast('กรอก Sku, Item name และ Price ให้ครบ');
 if(P.some(x=>x.id!=id&&(x.sku||skuOf(x)).toLowerCase()==sku.toLowerCase()))return toast('Sku นี้มีอยู่แล้ว');
 const old=id?prod(id):null;wp({id:old?old.id:Date.now(),sku,name:n,en:$('#fe').value.trim(),cost:+$('#fc').value||0,price:+$('#fp').value||0,mid:+$('#fm').value||0,type:$('#ft').value,stock:Math.max(0,+$('#fk').value||0),eta:$('#fd').value.trim(),img:window._img||old?.img||''});
 window._img='';$('#md').hidden=true;toast('บันทึกแล้ว')}
function parseCsv(t){const r=[];let row=[],c='',q=false;t=t.replace(/^\ufeff/,'');for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}else if(ch=='"')q=true;else if(ch==','){row.push(c);c=''}else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;row.push(c);r.push(row);row=[];c=''}else c+=ch}if(c!==''||row.length){row.push(c);r.push(row)}return r}
const loadX=()=>window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
async function impFile(f){if(!f)return;try{let rows;if(/\.xlsx?$/i.test(f.name)){await loadX();const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:false,defval:''})}else rows=parseCsv(await f.text());applyImport(rows.filter(r=>r.some(v=>String(v).trim())))}catch(e){console.error(e);toast('อ่านไฟล์ไม่สำเร็จ ลองบันทึกเป็น CSV (UTF-8)')}}
const HK={sku:['sku','รหัส','รหัสสินค้า'],name:['itemname','item','name','ชื่อสินค้า','สินค้า'],cost:['cost','ต้นทุน','ราคาต้นทุน','ราคาจริง'],price:['price','sell','ราคา','ราคาขาย'],who:['artist/mascot','artistmascot','mascot','artist','หลานๆ','ศิลปิน','หลาน']};
const nz=s=>String(s||'').toLowerCase().replace(/[\s_\-–]/g,'');
function applyImport(rows){if(!rows.length)return toast('ไฟล์ว่าง');const h=rows[0].map(nz),col={};for(const k in HK)col[k]=h.findIndex(x=>HK[k].map(nz).includes(x));
 if(col.sku<0||col.name<0||col.price<0)return toast('ไม่พบหัวคอลัมน์ Sku / Item name / Price ในไฟล์');
 let a=0,u=0,nf=0;const num=v=>+String(v||'').replace(/[^\d.]/g,'')||0;
 rows.slice(1).forEach(r=>{const sku=String(r[col.sku]||'').trim(),name=String(r[col.name]||'').trim();if(!sku||!name)return;
  const w=col.who>=0?nz(r[col.who]):'',m=w?M.find(x=>[x.th,x.en,x.aTh,x.aEn].some(y=>nz(y)==w)):null;if(w&&!m)nf++;
  const old=P.find(p=>(p.sku||skuOf(p)).toLowerCase()==sku.toLowerCase());
  wp({...(old||{id:Date.now()+a+u,type:'ready',stock:0,en:'',eta:'',img:''}),sku,name,cost:col.cost>=0?num(r[col.cost]):(old?.cost||0),price:num(r[col.price]),mid:m?m.id:(old?.mid||0)});old?u++:a++});
 toast(`นำเข้าแล้ว: เพิ่มใหม่ ${a} · อัปเดต ${u}${nf?` · ไม่พบชื่อหลานๆ/ศิลปิน ${nf} แถว`:''}`)}
function tmplCsv(){const t='\ufeffSku,Item name,Cost,Price,Artist/Mascot\nP101,โปสเตอร์ A3,120,290,JAIDEE\nP102,พวงกุญแจอะคริลิค,60,150,จุง–ดัง\n',a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='products-template.csv';a.click()}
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
function aSet(){return themeCard()+`<div class="card" style="max-width:520px;margin-top:12px"><label>ชื่อร้าน (แสดงที่หัวเว็บและ footer)</label><input id="st" value="${esc(S.title)}">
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

const DEFC={ac:'#d6336c',bg:'#f6f6f4',card:'#ffffff',tx:'#1d1d1b',ad:'#1b1f33'},PRESETS={default:{},pastel:{ac:'#ec6a9c',bg:'#fff7fb',card:'#ffffff',tx:'#3b2a33',ad:'#7a2b4d'},violet:{ac:'#6d5ef5',bg:'#f4f5fb',card:'#ffffff',tx:'#1c1f33',ad:'#151a2d'},dark:{ac:'#f06595',bg:'#161616',card:'#212121',tx:'#f0f0ec',ad:'#0e0e0e'}};
function applyTheme(){const t=S.theme||{},r=document.documentElement.style;for(const k in DEFC)t[k]?r.setProperty('--'+k,t[k]):r.removeProperty('--'+k)}
function themeCard(){const t=S.theme||{};return `<div class="card" style="max-width:520px"><h3 style="margin-top:0">ตกแต่งเว็บ / เปลี่ยนสี</h3><p class="mu">เปลี่ยนได้เฉพาะแอดมิน เห็นผลทันที และมีผลกับทุกคนที่เข้าเว็บหลังกดบันทึก</p>
 <div class="row">${[['default','ค่าเริ่มต้น'],['pastel','ชมพูพาสเทล'],['violet','ม่วง'],['dark','มืด']].map(([k,l])=>`<button class="btn g" onclick="setPreset('${k}')">${l}</button>`).join('')}</div>
 <div class="cols2">${[['ac','สีหลัก (ปุ่ม / เมนูที่เลือก)'],['bg','สีพื้นหลังเว็บ'],['card','สีการ์ด / หัวเว็บ'],['tx','สีตัวอักษร'],['ad','สีแถบหัวหลังบ้าน']].map(([k,l])=>`<label>${l}</label><input type="color" value="${t[k]||DEFC[k]}" oninput="setTh('${k}',this.value)">`).join('')}</div>
 <button class="btn w" onclick="saveS();toast('บันทึกสีแล้ว')">บันทึกสี</button></div>`}
function setTh(k,v){S.theme={...S.theme,[k]:v};applyTheme()}
function setPreset(k){S.theme={...PRESETS[k]};applyTheme();render()}
