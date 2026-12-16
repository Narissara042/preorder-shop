const ST=[...FLOW,'ยกเลิก'];
const TABS=[['dash','Dashboard'],['ev','อีเวนต์ / Collection'],['prod','สินค้า'],['entry','เพิ่มคำสั่งซื้อ'],['ord','ข้อมูลคำสั่งซื้อ'],['stock','นับสต็อก'],['masc','หลานๆ & ศิลปิน'],['opt','Option List'],['users','ผู้ใช้งาน']];
const GEAR='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
function admin(){const T=TABS.filter(([k])=>can(k));if(!can(tab))tab=T[0][0];
 return `<div class="adh"><div><h2>${esc(S.title)} — หลังบ้าน</h2><p>${esc(me.name)} · ${ROLE[me.role]||''} · ${new Date().toLocaleDateString(lang=='en'?'en-GB':'th-TH',{day:'numeric',month:'long',year:'numeric'})}</p></div>${can('set')?`<button class="gear ${tab=='set'?'on':''}" onclick="tab='set';editId=null;eM=null;render()" aria-label="ตั้งค่า" title="ตั้งค่า">${GEAR}</button>`:''}</div><div class="atabs">${T.map(([k,t])=>`<button class="${tab==k?'on':''}" onclick="tab='${k}';editId=null;eM=null;render()">${t}</button>`).join('')}</div>`+({dash:aDash,ev:aEv,prod:aProd,entry:aEntry,ord:aOrd,stock:aStock,masc:aMasc,opt:aOpt,users:aUsers,set:aSet}[tab])()}
const PAID=['รับยอดแล้ว','ได้ของแล้ว','จัดส่งแล้ว'];
const icost=i=>(i.cost??(prod(i.id)||{}).cost??0)*i.qty;
let dtab=LS('dtab','main');
const DTABS=[['main','Dashboard','📊'],['shop','ภาพรวมหน้าร้าน','🏪'],['status','สถานะออเดอร์','📋'],['best','สินค้าขายดี','⭐']];
function aDash(){const live=O.filter(o=>o.status!='ยกเลิก'),inc=O.reduce((a,o)=>a+incOf(o),0),cost=O.reduce((a,o)=>a+costOf(o),0),pf=inc-cost,val=live.reduce((a,o)=>a+o.total,0);
 const act=o=>o.items.filter(i=>ist(o,i)!='ยกเลิก'),pendI=live.flatMap(o=>act(o).filter(i=>!PAID.includes(ist(o,i)))),pendV=pendI.reduce((a,i)=>a+lineOf(i),0);
 const sold={};live.forEach(o=>act(o).forEach(i=>{sold[i.id]=(sold[i.id]||0)+i.qty}));
 const top=Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,chN()),low=P.filter(p=>p.stock<=5).sort((a,b)=>a.stock-b.stock).slice(0,8),nocost=P.filter(p=>!p.cost&&!p.hide).length;
 const K=(l,v,c='')=>`<div class="kpi ${c}"><div class="mu">${l}</div><b>${v}</b></div>`,allSt=[...FLOW,'รับยอดบางส่วน','ยกเลิก'];
 const sec={
 main:`<div class="kpis">${K('ลูกค้า',new Set(live.map(o=>o.user||o.cu||o.phone||o.name)).size)}${K('ออเดอร์',live.length)}${K('มูลค่าออเดอร์',fmt(val))}${K('รายได้ทั้งหมด (Income)',fmt(inc))}${K('ต้นทุนสินค้า',fmt(cost))}${K('กำไร / ขาดทุน',(pf<0?'−':pf>0?'+':'')+fmt(Math.abs(pf)),pf<0?'neg':pf>0?'pos':'')}</div>
 <div class="note">รายได้นับเฉพาะ <b>รายการสินค้า</b> ที่ยืนยันรับยอดแล้ว (รับยอดแล้ว / ได้ของแล้ว / จัดส่งแล้ว) แยกเป็นรายชิ้น · ต้นทุนคิดจากต้นทุนต่อชิ้น × จำนวน ณ เวลาที่สั่ง · รายการที่ยังรอชำระ ${pendI.length} ชิ้น (${fmt(pendV)}) ยังไม่นับเป็นรายได้${nocost?`<br>⚠ มีสินค้า ${nocost} รายการที่ยังไม่ใส่ต้นทุน กำไรอาจคลาดเคลื่อน`:''}</div>`,
 shop:`<div class="card"><h3 style="margin-top:0">ภาพรวมหน้าร้าน</h3><p><b>${esc(S.title)}</b></p><div class="kpis" style="margin-bottom:0">${K('สินค้าทั้งหมด',P.length)}${K('พร้อมส่ง',P.filter(p=>p.type=='ready').length)}${K('พรีออเดอร์',P.filter(p=>p.type=='pre').length)}${K('ซ่อนจากหน้าร้าน',P.filter(p=>p.hide).length)}${K('หลานๆ / ศิลปิน (คู่)',M.length)}${K('สินค้าของหมด',P.filter(p=>p.stock<=0).length)}</div>
 <h4>สินค้าใกล้หมด (≤5 ชิ้น)</h4>${low.length?`<ul>${low.map(p=>`<li>${esc(p.name)} — เหลือ ${p.stock}</li>`).join('')}</ul>`:'<p class="mu">ไม่มี</p>'}</div>`,
 status:`<div class="card"><h3 style="margin-top:0">สถานะออเดอร์</h3><div class="ov"><table><tr><th>สถานะ</th><th>ออเดอร์</th><th>รายการสินค้า (รายชิ้น)</th></tr>${allSt.map(s=>`<tr><td>${s}</td><td><b>${O.filter(o=>o.status==s).length}</b></td><td><b>${O.reduce((a,o)=>a+o.items.filter(i=>ist(o,i)==s).length,0)}</b></td></tr>`).join('')}</table></div><p class="mu" style="margin-bottom:0">"รับยอดบางส่วน" = ในออเดอร์เดียวกันมีบางรายการที่โอนแล้ว และบางรายการที่ยังไม่โอน</p></div>`,
 best:`<div class="card"><h3 style="margin-top:0">สินค้าขายดี</h3>${bestChart(top)}</div>`};
 return `<div class="dsh"><nav class="dnav">${DTABS.map(([k,t,e])=>`<button class="${dtab==k?'on':''}" onclick="dtab='${k}';sv('dtab',dtab);render()"><span>${e}</span> ${t}</button>`).join('')}</nav><div class="dbody">${sec[dtab]||sec.main}</div></div>`}

const live=()=>O.filter(o=>o.status!='ยกเลิก');
function ordered(id){return live().reduce((a,o)=>a+o.items.filter(i=>i.id==id).reduce((s,i)=>s+i.qty,0),0)}
function aStock(){const rows=P.map(p=>{const q=ordered(p.id);return `<tr><td><b>${esc(p.name)}</b></td><td>${p.type=='pre'?'พรีออเดอร์':'พร้อมส่ง'}</td><td>${q}</td><td><input type="number" min="0" value="${p.stock}" onchange="setStock(${p.id},this.value)"></td><td>${fmt(q*p.price)}</td></tr>`}).join('');
 const pre=P.filter(p=>p.type=='pre').reduce((a,p)=>a+ordered(p.id),0),rd=P.filter(p=>p.type=='ready').reduce((a,p)=>a+ordered(p.id),0);
 return `<div class="row" style="margin-bottom:10px"><div class="card">ออเดอร์ ${live().length}</div><div class="card">ขายพร้อมส่ง ${rd} ชิ้น</div><div class="card">พรีออเดอร์ ${pre} ชิ้น</div><div class="card">ยอดขาย ${fmt(live().reduce((a,o)=>a+o.total,0))}</div></div>
 <div class="ov card"><table><tr><th>สินค้า</th><th>ประเภท</th><th>ยอดสั่งแล้ว</th><th>คงเหลือ (แก้ไขได้)</th><th>มูลค่าที่สั่ง</th></tr>${rows}</table></div>`}
function setStock(id,v){prod(id).stock=Math.max(0,+v||0);wp(prod(id));toast('บันทึกสต็อกแล้ว')}
let pq='',olf='';
const olc=id=>((OL.find(l=>l.id==id)||{}).items||[]).length;
const optList=p=>OL.find(l=>l.id==(p.opt=='artist'?'artist':p.opt=='mascot'?'mascot':p.opt=='artist2'?p.optList:'~'));
const optTxt=p=>{const n=(optList(p)||{items:[]}).items.length;return p.opt=='artist'?`🎤 ศิลปิน ${n}`:p.opt=='mascot'?`🐾 มาสคอต ${n}`:p.opt=='artist2'?`🎤 ศิลปิน ${n} (เฉพาะรายการนี้)`:p.opt=='text'?'✍️ ระบุเอง':'—'};
let pevf='';const pFil=()=>P.filter(p=>(!pevf||evId(p)==pevf)&&(!pq||[p.sku||skuOf(p),p.name,p.en].join(' ').toLowerCase().includes(pq.toLowerCase())));
const pRows=L=>L.map(p=>`<tr><td>${esc(p.sku||skuOf(p))}</td><td><b>${esc(p.name)}</b>${EV.length>1?`<div class="mu" style="font-size:11px">🗂 ${esc(pEvN(p))}</div>`:''}${p.hide?' <span class="bd out">ไม่แสดงหน้าร้าน</span>':''}</td><td>${fmt(p.cost||0)}</td><td>${p.pm?'<span class="mu">ใส่เอง</span>':fmt(p.price)}</td><td style="white-space:nowrap"><select class="qs" onchange="qType(${p.id},this.value)"><option value="ready" ${p.type=='ready'?'selected':''}>พร้อมส่ง</option><option value="pre" ${p.type=='pre'?'selected':''}>พรีออเดอร์</option></select> <input class="qn" type="number" min="0" value="${p.stock}" onchange="qStock(${p.id},this.value)" title="จำนวนในสต็อก"> <label class="ck" style="display:inline-flex"><input type="checkbox" style="width:auto" ${p.hide?'':'checked'} onchange="qShow(${p.id},this.checked)"> แสดง</label></td><td style="white-space:nowrap"><span class="mu" style="font-size:12px">${optTxt(p)}</span> <button class="btn g sm" onclick="viewO(${p.id})">ดู</button></td><td style="white-space:nowrap"><button class="btn g" onclick="openP(${p.id})">แก้ไข</button> <button class="btn g" onclick="delP(${p.id})">ลบ</button></td></tr>`).join('')||'<tr><td colspan="7" class="mu">ไม่พบสินค้า</td></tr>';
function aProd(){return `<div class="ahd"><div><h3>สินค้า</h3><div class="mu" style="font-size:12px">${P.length} รายการ · พร้อมส่ง ${P.filter(p=>p.type=='ready').length} · พรีออเดอร์ ${P.filter(p=>p.type=='pre').length} · ซ่อนจากหน้าร้าน ${P.filter(p=>p.hide).length} · 🎤 ศิลปิน ${olc('artist')} · 🐾 มาสคอต ${olc('mascot')}</div></div><div class="row sp"><select style="width:auto" onchange="pevf=this.value;$('#pt').innerHTML=pRows(pFil());respTables()"><option value="">ทุกอีเวนต์</option>${EV.map(e=>`<option value="${esc(e.id)}" ${pevf==e.id?'selected':''}>${esc(e.name)}</option>`).join('')}</select><input id="pf" placeholder="ค้นหา Sku / ชื่อสินค้า" value="${esc(pq)}" oninput="pq=this.value;$('#pt').innerHTML=pRows(pFil());respTables()" style="width:220px"><button class="btn" onclick="openP()">+ เพิ่มสินค้า</button><button class="btn g" onclick="$('#pimp').click()">นำเข้าไฟล์ (CSV / Excel)</button><button class="btn g" onclick="tmplCsv()">โหลดไฟล์ตัวอย่าง</button>${P.length?'':'<button class="btn g" onclick="ITEMS.forEach(wp);OPTLISTS.forEach(wl)">นำเข้า Item List จากไฟล์ตัวอย่าง</button>'}<input id="pimp" type="file" hidden accept=".csv,.xlsx,.xls" onchange="impFile(this.files[0]);this.value=''"></div></div>
 <div class="card ov"><table><thead><tr><th>Sku</th><th>Item name</th><th>Cost</th><th>Price</th><th>หน้าร้าน (ประเภท · สต็อก)</th><th>Options</th><th></th></tr></thead><tbody id="pt">${pRows(pFil())}</tbody></table></div>`}
function viewO(id){const p=prod(id),l=optList(p),m=$('#md');m.hidden=false;
 const body=p.opt=='text'?`<p class="mu">✍️ ระบุเอง</p><label>พิมพ์ตัวเลือกเพิ่มเอง (เช่น ชื่อเมม / รอบ / รายละเอียด)</label><textarea id="ot" rows="4" placeholder="พิมพ์ได้หลายบรรทัด">${esc(p.optText)}</textarea><button class="btn w" onclick="saveOT(${p.id})">บันทึก</button>`
 :l?`<p class="mu">${p.opt=='mascot'?'🐾 มาสคอต':'🎤 ศิลปิน'} ${l.items.length} รายการ · ดึงจาก Option List › ${esc(l.title)}</p><div class="chips">${l.items.map(x=>`<span class="chip2">${esc(x.n)}</span>`).join('')}</div><button class="btn g" style="margin-top:10px" onclick="$('#md').hidden=true;olf='${l.id}';tab='opt';render()">ไปที่ Option List ›</button>`
 :'<p>ไม่มีรายการให้เลือก</p>';
 m.innerHTML=`<div class="mb"><div class="card" style="max-width:520px;width:100%;max-height:92vh;overflow:auto"><h3 style="margin-top:0">${esc(p.name)}</h3>${body}<button class="btn g w" style="margin-top:10px" onclick="$('#md').hidden=true">ปิด</button></div></div>`}
function saveOT(id){wp({...prod(id),optText:$('#ot').value.trim()});$('#md').hidden=true;toast('บันทึกแล้ว')}
function openP(id){const p=id?prod(id):{type:'ready',opt:'none'},m=$('#md');window._img='';m.hidden=false;
 const ops=[['none','ไม่มี'],['artist','ศิลปิน (จาก Option List › Artist)'],['mascot','มาสคอต (จาก Option List › Mascot)'],['artist2','List ที่สร้างเอง (เลือกจาก Option List)'],['text','ระบุเอง (กล่องข้อความ)']];
 m.innerHTML=`<div class="mb"><div class="card" style="max-width:520px;width:100%;max-height:92vh;overflow:auto"><h3 style="margin-top:0">${id?'แก้ไขสินค้า':'เพิ่มสินค้า'}</h3><input type="hidden" id="fid" value="${id||''}">
 <label>อีเวนต์ / Collection</label><select id="fev">${EV.map(e=>`<option value="${esc(e.id)}" ${evId(p.id?p:{ev:p.ev})==e.id?'selected':''}>${esc(e.name)} (${esc(e.code)})</option>`).join('')||'<option value="">— ยังไม่มีอีเวนต์ —</option>'}</select><label>Sku *</label><input id="fs" value="${esc(id?(p.sku||skuOf(p)):nextSku())}"><label>Item name *</label><input id="fn" value="${esc(p.name)}">
 <div class="row2"><div><label>Cost (ราคาจริง / ต้นทุน)</label><input id="fc" type="number" min="0" value="${p.cost??''}"></div><div><label>Price (ราคาขาย) *</label><input id="fp" type="number" min="0" value="${p.pm?'':(p.price??'')}"></div></div>
 <label style="display:flex;gap:8px;align-items:center;color:var(--tx)"><input type="checkbox" id="fpm" style="width:auto" ${p.pm?'checked':''}> ราคาใส่เอง (กำหนดตอนขาย)</label>
 <div class="row2"><div><label>ประเภท (ขึ้นหน้าลูกค้า)</label><select id="fty"><option value="ready" ${p.type=='ready'?'selected':''}>พร้อมส่ง</option><option value="pre" ${p.type=='pre'?'selected':''}>พรีออเดอร์</option></select></div><div><label>จำนวนในสต็อก *</label><input id="fk" type="number" min="0" placeholder="เช่น 20" value="${p.stock??''}"></div></div><p class="mu" style="font-size:12px;margin:4px 0 0">"พร้อมส่ง" ขึ้นที่แท็บ In stock · "พรีออเดอร์" ขึ้นที่แท็บ Pre-order ในหน้าลูกค้า</p>
 <label>ตัวเลือก (Option)</label><select id="fo" onchange="$('#folw').hidden=this.value!='artist2'">${ops.map(([v,t])=>`<option value="${v}" ${(p.opt||'none')==v?'selected':''}>${t}</option>`).join('')}</select><div id="folw" ${(p.opt||'none')=='artist2'?'':'hidden'}><label>เลือก List (สร้างเพิ่มได้ที่หน้า Option List)</label><select id="fol"><option value="">—</option>${OL.filter(l=>l.id!='artist'&&l.id!='mascot').map(l=>`<option value="${esc(l.id)}" ${p.optList==l.id?'selected':''}>${esc(l.title)}</option>`).join('')}</select></div>
 <details style="margin-top:10px"><summary class="mu" style="cursor:pointer">ข้อมูลเพิ่มเติม</summary><label>ชื่อสินค้าภาษาอังกฤษ</label><input id="fe" value="${esc(p.en)}">
 
 <label>กำหนดได้รับของ (พรีออเดอร์)</label><input id="fd" value="${esc(p.eta)}"><label style="display:flex;gap:8px;align-items:center;color:var(--tx)"><input type="checkbox" id="fsh" style="width:auto" ${p.hide?'':'checked'}> แสดงที่หน้าร้าน</label><label>รูปสินค้า</label><input type="file" accept="image/*" onchange="fit(this.files[0],500,d=>{window._img=d;toast('เลือกรูปแล้ว')})"></details>
 <div class="row" style="margin-top:14px"><button class="btn" onclick="saveP()">บันทึก</button><button class="btn g" onclick="$('#md').hidden=true">ยกเลิก</button></div></div></div>`}
function saveP(){const id=+$('#fid').value||0,sku=$('#fs').value.trim(),n=$('#fn').value.trim(),pm=$('#fpm').checked;
 if(!sku||!n||($('#fp').value===''&&!pm))return toast('กรอก Sku, Item name และ Price ให้ครบ');if($('#fk').value==='')return toast('ใส่จำนวนในสต็อก (ใส่ 0 ถ้าของหมด)');
 if(P.some(x=>x.id!=id&&(x.sku||skuOf(x)).toLowerCase()==sku.toLowerCase()))return toast('Sku นี้มีอยู่แล้ว');
 const old=id?prod(id):null;wp({...(old||{}),id:old?old.id:Date.now(),sku,name:n,en:$('#fe').value.trim(),cost:+$('#fc').value||0,price:pm?0:(+$('#fp').value||0),pm,opt:$('#fo').value,optList:$('#fol').value||old?.optList||'',hide:!$('#fsh').checked,type:$('#fty').value,stock:Math.max(0,+$('#fk').value||0),eta:$('#fd').value.trim(),ev:$('#fev').value,img:window._img||old?.img||''});
 window._img='';$('#md').hidden=true;toast('บันทึกแล้ว')}
function parseCsv(t){const r=[];let row=[],c='',q=false;t=t.replace(/^\ufeff/,'');for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}else if(ch=='"')q=true;else if(ch==','){row.push(c);c=''}else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;row.push(c);r.push(row);row=[];c=''}else c+=ch}if(c!==''||row.length){row.push(c);r.push(row)}return r}
const loadX=()=>window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const nz=s=>String(s||'').toLowerCase().replace(/[\s_\-–]/g,'');
const grid2=(wb,n)=>{const k=wb.SheetNames.find(s=>nz(s)==nz(n));return k?XLSX.utils.sheet_to_json(wb.Sheets[k],{header:1,raw:false,defval:''}):null};
async function impFile(f){if(!f)return;try{let rows,ol;if(/\.xlsx?$/i.test(f.name)){await loadX();const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});rows=grid2(wb,'Item List')||XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:false,defval:''});const o=grid2(wb,'Option List');if(o)ol=parseOL(o)}else rows=parseCsv(await f.text());applyImport(rows.filter(r=>r.some(v=>String(v).trim())),ol)}catch(e){console.error(e);toast('อ่านไฟล์ไม่สำเร็จ ลองบันทึกเป็น CSV (UTF-8)')}}
function parseOL(rows){const h=rows[0]||[],ls=[];h.forEach((x,c)=>{const t=String(x||'').trim();if(!t||/ใช้กับสินค้า/.test(t))return;const items=rows.slice(1).map(r=>String(r[c]||'').trim()).filter(Boolean);
 const id=/^artist$/i.test(t)?'artist':/^mascot$/i.test(t)?'mascot':(OL.find(l=>nz(l.title)==nz(t))||{}).id||'x'+nz(t);ls.push({id,title:t,items:items.map(n=>({n,mid:matchPair(n,id=='mascot'?'m':'a')}))})});return ls}
const HK={sku:['sku','รหัส','รหัสสินค้า'],name:['itemname','item','name','ชื่อสินค้า','สินค้า'],cost:['cost','ต้นทุน','ราคาต้นทุน','ราคาจริง'],price:['price','sell','ราคา','ราคาขาย'],opt:['option','options','จำนวนoption/ประเภท','ประเภท','type']};
const optOf=s=>{s=String(s||'').trim().toLowerCase();return !s||s=='none'?'none':s.startsWith('artist')?(s.includes('เท่านั้น')?'artist2':'artist'):s.startsWith('mascot')?'mascot':s.includes('ระบุ')?'text':'none'};
function applyImport(rows,ol){if(!rows.length)return toast('ไฟล์ว่าง');const h=rows[0].map(nz),col={};for(const k in HK)col[k]=h.findIndex(x=>HK[k].map(nz).includes(x));
 if(col.name<0||col.price<0)return toast('ไม่พบหัวคอลัมน์ Item name / Price ในไฟล์');
 let a=0,u=0,seq=parseInt(nextSku().slice(1))||1;const num=v=>+String(v||'').replace(/[^\d.]/g,'')||0,lists=[...(ol||[]),...OL];
 rows.slice(1).forEach(r=>{const name=String(r[col.name]||'').trim();if(!name)return;const sk=col.sku>=0?String(r[col.sku]||'').trim():'';
  const old=P.find(p=>sk?(p.sku||skuOf(p)).toLowerCase()==sk.toLowerCase():nz(p.name)==nz(name)),pv=String(r[col.price]||''),pm=/ใส่เอง/.test(pv),opt=col.opt>=0?optOf(r[col.opt]):(old?.opt||'none');
  const own=opt=='artist2'?lists.find(l=>nz(l.title)==nz(name)):null;
  wp({...(old||{id:Date.now()+a+u,type:'pre',stock:100,en:'',eta:'',img:'',mid:0,optText:'',hide:false}),sku:sk||old?.sku||'P'+String(seq++).padStart(3,'0'),name,cost:col.cost>=0?num(r[col.cost]):(old?.cost||0),price:pm?0:num(pv),pm,opt,optList:own?own.id:(old?.optList||''),hide:old?old.hide:pm});old?u++:a++});
 if(ol)ol.forEach(wl);toast(`นำเข้าแล้ว: เพิ่มใหม่ ${a} · อัปเดต ${u}${ol?` · Option List ${ol.length} รายการ`:''}`)}
function tmplCsv(){const t='\ufeffSku,Item Name,ราคาจริง,ราคาขาย,จำนวน Option / ประเภท\nP101,Random Card Boy,200,250,none\nP102,Hotshot Photocard Set,450,400,Artist\nP103,Sitting Buddy,1190,1290,Mascot\nP104,Lucky Postcard,50,100,ระบุเอง\n',a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='products-template.csv';a.click()}
function aOpt(){if(olf)setTimeout(()=>{const e=document.getElementById('ol-'+olf);if(e)e.scrollIntoView({block:'center'});olf=''},60);
 return `<div class="ahd"><div><h3>Option List</h3><div class="mu" style="font-size:12px">รายชื่อตัวเลือกที่สินค้าเรียกใช้ · 🎤 ศิลปิน ${olc('artist')} · 🐾 มาสคอต ${olc('mascot')}</div></div></div>
 <div class="row" style="margin-bottom:12px"><button class="btn" onclick="newOL()">+ สร้าง List ใหม่</button><span class="mu" style="font-size:12px">ใช้เมื่อมีสินค้าใหม่ที่ศิลปิน/หลานๆ ไม่ตรงกับรายชื่อหลัก</span></div>
 ${OL.map(l=>`<div class="card ${olf==l.id?'hl':''}" id="ol-${esc(l.id)}" style="margin-bottom:12px"><div class="row"><b>${esc(l.title)}</b><span class="mu">${l.items.length} รายการ · ใช้กับ: ${esc(P.filter(p=>optList(p)===l).map(p=>p.name).join(', ')||'-')}</span>${l.id!='artist'&&l.id!='mascot'?`<button class="btn g sm" style="margin-left:auto" onclick="renOL('${esc(l.id)}')">เปลี่ยนชื่อ</button><button class="btn g sm" onclick="delOL('${esc(l.id)}')">ลบ List</button>`:''}</div>
 <div class="chips">${l.items.map((x,i)=>`<span class="chip2">${esc(x.n)}<button onclick="delOI('${esc(l.id)}',${i})" aria-label="ลบ">×</button></span>`).join('')}</div>
 <div class="row" style="margin-top:8px"><input id="oi-${esc(l.id)}" placeholder="เพิ่มชื่อ..." style="width:220px"><button class="btn" onclick="addOI('${esc(l.id)}')">เพิ่ม</button></div></div>`).join('')||'<div class="card">ยังไม่มี Option List</div>'}`}
function newOL(){const m=$('#md');m.hidden=false;m.innerHTML=`<div class="mb"><div class="card" style="max-width:460px;width:100%;max-height:92vh;overflow:auto"><h3 style="margin-top:0">สร้าง List ใหม่</h3><p class="mu" style="font-size:12px;margin-top:0">ใช้กับสินค้าที่ศิลปิน/หลานๆ ไม่ตรงกับรายชื่อหลัก แล้วไปเลือก List นี้ในหน้าสินค้า (ตัวเลือก = List ที่สร้างเอง)</p><label>ชื่อ List *</label><input id="nol" placeholder="เช่น ศิลปินอัลบั้มใหม่" autocomplete="off"><label>รายชื่อ (ไม่บังคับ พิมพ์บรรทัดละ 1 ชื่อ เพิ่มทีหลังได้)</label><textarea id="nolt" rows="6" placeholder="Name A&#10;Name B"></textarea><div class="row" style="margin-top:14px"><button class="btn" onclick="addOL()">บันทึก</button><button class="btn g" onclick="$('#md').hidden=true">ยกเลิก</button></div></div></div>`;tr(m);setTimeout(()=>{const e=$('#nol');e&&e.focus()},50)}
function addOL(){const n=$('#nol').value.trim();if(!n)return toast('ใส่ชื่อ List');if(OL.some(l=>l.title==n))return toast('มี List ชื่อนี้แล้ว');const id='ol'+Date.now(),tx=($('#nolt')?$('#nolt').value:'').split('\n').map(x=>x.trim()).filter(Boolean),items=[...new Set(tx)].map(x=>({n:x,mid:matchPair(x,'a')}));olf=id;wl({id,title:n,items});$('#md').hidden=true;toast('บันทึก List เรียบร้อยแล้ว')}
function renOL(id){const l=OL.find(x=>x.id==id),n=prompt('ชื่อ List ใหม่',l.title);if(n&&n.trim())wl({...l,title:n.trim()})}
function delOL(id){const u=P.filter(p=>p.optList==id);if(u.length&&!confirm('List นี้ถูกใช้กับสินค้า '+u.length+' รายการ ลบแล้วสินค้าเหล่านั้นจะไม่มีตัวเลือก ยืนยัน?'))return;if(!u.length&&!confirm('ลบ List นี้?'))return;u.forEach(p=>wp({...p,optList:''}));db.collection('optlists').doc(id).delete();okSave('ลบเรียบร้อยแล้ว')}
function addOI(id){const l=OL.find(x=>x.id==id),n=$('#oi-'+id).value.trim();if(!n)return;wl({...l,items:[...l.items,{n,mid:matchPair(n,id=='mascot'?'m':'a')}]})}
function delOI(id,i){const l=OL.find(x=>x.id==id);wl({...l,items:l.items.filter((_,j)=>j!=i)})}
function delP(id){if(confirm('ลบสินค้านี้?')){P=P.filter(p=>p.id!=id);C=C.filter(l=>l.id!=id);db.collection('products').doc(String(id)).delete();okSave('ลบเรียบร้อยแล้ว');sv('c',C)}}
let oq='',orf='',ost='',oevf='';
const lineOf=i=>i.line??i.price*i.qty,sg=v=>(v<0?'−':'')+fmt(Math.abs(v));
const oRows=()=>{const q=oq.toLowerCase();return sortO().filter(o=>(!oevf||oEv(o)==oevf)&&(!orf||o.round==orf||o.items.some(i=>i.round==orf))&&(!ost||o.status==ost||o.items.some(i=>ist(o,i)==ost))&&(!q||[o.id,o.name,o.cu,...o.items.flatMap(i=>[i.name,i.opt])].join(' ').toLowerCase().includes(q)))};
const sortO=()=>[...O].sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.id).localeCompare(String(b.id),undefined,{numeric:true}));
let lastNew='';
function oTbl(){const L=oRows();if(!L.length)return '<div class="card mu">ไม่พบคำสั่งซื้อ</div>';const opts=(cur,extra)=>(extra?`<option selected disabled>${extra}</option>`:'')+ST.map(s=>`<option ${s==cur?'selected':''}>${s}</option>`).join('');
 return L.map(o=>{const rds=[...new Set([o.round,...o.items.map(i=>i.round)].filter(Boolean))];
 return `<div class="oc2" id="oc-${esc(o.id)}"><div class="oh"><div><span class="no">${esc(o.id)}</span> <b>${esc(o.name)}</b>${o.cu&&o.cu!=o.name?` <span class="mu">${esc(o.cu)}</span>`:''}</div><div class="meta">${EV.length>1&&oEv(o)?`<span class="tag">🗂 ${esc(evN(evOf(oEv(o))))}</span>`:''}${o.ship?`<span class="tag">${esc(o.ship)}</span>`:o.addr?'<span class="tag">Shipping</span>':''}${rds.map(r=>`<span class="tag">${esc(r)}</span>`).join('')}</div>
 <div class="acts"><label class="mu" style="margin:0;font-size:12px">สถานะทั้งออเดอร์</label><select style="width:auto" title="เปลี่ยนสถานะทุกรายการในออเดอร์" onchange="setSt('${o.id}',this.value)">${opts(o.status,o.status=='รับยอดบางส่วน'?'รับยอดบางส่วน':'')}</select><button class="btn g sm" onclick="editOrder('${o.id}')">แก้ไขออเดอร์</button><button class="btn g sm" onclick="delOrder('${o.id}')">ลบ</button>${o.slip?`<a href="${esc(o.slip)}" target="_blank" rel="noopener">สลิป</a>`:''}</div></div>
 <div class="oi hd"><div>Order</div><div>Option</div><div class="num">Qty</div><div class="num">Price</div><div class="num">ราคาเต็ม</div><div class="num">จ่ายเอง</div><div>สถานะรายการ</div><div></div></div>
 ${o.items.map((i,k)=>{const ln=lineOf(i),full=(i.cost||0)*i.qty;return `<div class="oi"><div class="it"><input type="checkbox" style="width:auto;margin-top:3px" ${i.got?'checked':''} onchange="setGot('${o.id}',${k},this.checked)" title="เช็คของ"><div><b>${esc(i.name)}</b>${i.round?`<div class="mu" style="font-size:12px">รอบ ${esc(i.round)}</div>`:''}</div></div><div data-l="Option">${esc(i.opt||'—')}</div><div class="num" data-l="Qty">${i.qty}</div><div class="num" data-l="Price">${fmt(ln)}</div><div class="num" data-l="ราคาเต็ม">${fmt(full)}</div><div class="num" data-l="จ่ายเอง">${sg(full-ln)}</div><div data-l="สถานะ"><select class="qs ist" onchange="setItemSt('${o.id}',${k},this.value)">${opts(ist(o,i))}</select></div><div class="num ed"><button class="btn g sm" onclick="editItem('${o.id}',${k})" title="แก้ไขรายการนี้">✎ แก้ไข</button></div></div>`}).join('')}
 <div class="of"><span>${o.note?'📝 '+esc(o.note):''}</span><span>${o.disc?`ส่วนลด −${fmt(o.disc)} · `:''}รวมสุทธิ <b style="color:var(--tx)">${fmt(o.total)}</b></span></div></div>`}).join('')}

function aOrd(){if(lastNew)setTimeout(()=>{const e=document.getElementById('oc-'+lastNew);if(e){e.scrollIntoView({block:'center',behavior:'smooth'});e.classList.add('hl')}lastNew=''},80);const rounds=[...new Set(O.flatMap(o=>[o.round,...o.items.map(i=>i.round)]).filter(Boolean))];
 return `<div class="ahd"><div><h3>ข้อมูลคำสั่งซื้อ</h3><div class="mu" style="font-size:12px">${O.length} ออเดอร์</div></div><div class="row sp"><input placeholder="ค้นหา Order No. / ชื่อ / สินค้า / option" value="${esc(oq)}" oninput="oq=this.value;$('#ob').innerHTML=oTbl()" style="width:250px">${EV.length>1?`<select style="width:auto" onchange="oevf=this.value;$('#ob').innerHTML=oTbl()"><option value="">ทุกอีเวนต์</option>${EV.map(e=>`<option value="${esc(e.id)}" ${oevf==e.id?'selected':''}>${esc(e.name)}</option>`).join('')}</select>`:''}<select style="width:auto" onchange="orf=this.value;$('#ob').innerHTML=oTbl()"><option value="">ทุกรอบ</option>${rounds.map(r=>`<option ${r==orf?'selected':''}>${esc(r)}</option>`).join('')}</select><select style="width:auto" onchange="ost=this.value;$('#ob').innerHTML=oTbl()"><option value="">ทุกสถานะ</option>${[...ST,'รับยอดบางส่วน'].map(s=>`<option ${s==ost?'selected':''}>${s}</option>`).join('')}</select><button class="btn" onclick="newOrder()">+ เพิ่มคำสั่งซื้อ</button><button class="btn g" onclick="csv()">ดาวน์โหลด CSV</button><button class="btn g" onclick="$('#oimp').click()">นำเข้าไฟล์ออเดอร์</button><button class="btn g" onclick="if(confirm('นำเข้าออเดอร์ตัวอย่างจากไฟล์ Excel ('+parseOrders(ORDER_ROWS).length+' ออเดอร์)? หมายเลขที่ซ้ำกันจะถูกทับ'))importSample()">นำเข้าตัวอย่างจาก Excel</button><input id="oimp" type="file" hidden accept=".csv,.xlsx,.xls" onchange="impOrdFile(this.files[0]);this.value=''"></div></div>
 <div id="ob">${oTbl()}</div>`}
function setSt(id,s){const o=O.find(x=>x.id==id),was=[],now=[];const items=o.items.map(i=>{const w=ist(o,i)=='ยกเลิก',n=s=='ยกเลิก';if(n&&!w)was.push(i);if(!n&&w)now.push(i);return{...i,st:s}});adjStock(was,[]);adjStock([],now);wo(fin({...o,items}))}
function setItemSt(id,k,s){const o=O.find(x=>x.id==id),it=o.items[k],w=ist(o,it)=='ยกเลิก',n=s=='ยกเลิก';if(n&&!w)adjStock([it],[]);if(!n&&w)adjStock([],[it]);wo(fin({...o,items:o.items.map((x,j)=>j==k?{...x,st:s}:x)}))}

function delOrder(id){const o=O.find(x=>x.id==id);if(!o||!confirm('ลบออเดอร์ '+id+' ?'))return;adjStock(o.items.filter(i=>ist(o,i)!='ยกเลิก'),[]);db.collection('orders').doc(id).delete()}
function csv(){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"',r=[['Order No.','Name','Username','Order','Option','Qty','Price','Pickup/Shipping','ราคาเต็ม','จ่ายเอง','Round','Order Status','Item Status','Discount','Noted'].map(q).join(',')];
 oRows().forEach(o=>o.items.forEach((i,k)=>{const ln=lineOf(i),full=(i.cost||0)*i.qty;r.push([o.id,o.name,o.cu||'',i.name,i.opt||'',i.qty,ln,o.ship||'',full,full-ln,i.round||o.round||'',o.status,ist(o,i),k?'':(o.disc||0),k?'':(o.note||'')].map(q).join(','))}));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+r.join('\n')],{type:'text/csv'}));a.download='orders.csv';a.click()}

function setGot(id,k,v){O.find(x=>x.id==id).items[k].got=v;wo(O.find(x=>x.id==id));toast('อัปเดตแล้ว')}
const ROLES=[['owner','เจ้าของ'],['staff','พนักงาน'],['customer','ลูกค้า']];
function aUsers(){return `<div class="card ov"><table><tr><th>อีเมล</th><th>ชื่อ</th><th>สิทธิ์</th></tr>${U.map((u,i)=>`<tr><td>${esc(u.email)}</td><td>${esc(u.name)}</td><td><select style="width:auto" ${u.id==me.user?'disabled':''} onchange="setRole(${i},this.value)">${ROLES.map(([v,t])=>`<option value="${v}" ${u.role==v?'selected':''}>${t}</option>`).join('')}</select></td></tr>`).join('')}</table></div><p class="mu">เจ้าของ: ทุกเมนู · พนักงาน: นับสต็อก + คำสั่งซื้อ · ลูกค้า: ดูออเดอร์ของตัวเอง<br>ให้พนักงานสมัครสมาชิกเองก่อน แล้วมาเปลี่ยนสิทธิ์ที่นี่</p>`}
function setRole(i,v){U[i].role=v;db.collection('users').doc(U[i].id).set({email:U[i].email,name:U[i].name,role:v});toast('บันทึกสิทธิ์แล้ว')}
function aSet(){return themeCard()+fontCard()+musicCard()+`<div class="card" style="max-width:520px;margin-top:12px"><label>ชื่อร้าน (แสดงที่หัวเว็บและ footer)</label><input id="st" value="${esc(S.title)}"><label>ข้อความต่อท้ายชื่อร้าน (แสดงที่หัวเว็บ)</label><input id="stg" value="${esc(S.tag===undefined?'(Juniii working on it นะคั้บบบ)':S.tag)}"><label>รหัสอีเวนต์ (นำหน้า Order No. เช่น HF001)</label><input id="sev" value="${esc(S.evCode||'HF')}">
 <label>รูปแบนเนอร์หัวเว็บ</label><input type="file" accept="image/*" onchange="fit(this.files[0],1400,d=>{S.banner=d;toast('เลือกรูปแล้ว กดบันทึก')})"><button class="btn g" style="margin-top:6px" onclick="S.banner='';saveS();nav()">ลบแบนเนอร์</button>
 <label>ข้อมูลบัญชี / พร้อมเพย์ (แสดงในหน้าชำระเงิน)</label><textarea id="sb" rows="3">${esc(S.bank)}</textarea>
 <label>รูป QR ร้าน</label><input type="file" accept="image/*" onchange="fit(this.files[0],500,d=>{S.qr=d;toast('เลือก QR แล้ว กดบันทึก')})">
 <button class="btn w" onclick="S.title=$('#st').value||S.title;S.tag=$('#stg').value;S.evCode=$('#sev').value.trim()||'HF';S.bank=$('#sb').value;saveS();toast('บันทึกแล้ว');nav()">บันทึกการตั้งค่า</button>
 <button class="btn g w" onclick="if(confirm('ล้างข้อมูลทั้งหมดในเครื่องนี้?')){localStorage.clear();location.reload()}">รีเซ็ตข้อมูล</button></div>`}
const nextSku=()=>'P'+String(Math.max(0,...P.map(x=>parseInt(String(skuOf(x)).slice(1))||0))+1).padStart(3,'0');

let eM=null;
function aMasc(){const m=eM?mas(eM):{};
 return `<div class="card"><h3 style="margin-top:0">${eM?'แก้ไขหลานๆ':'เพิ่มหลานๆ'} + ศิลปิน (เป็นคู่กัน)</h3>${M.length?'':'<button class="btn g" style="margin-bottom:8px" onclick="MASCOTS.forEach(wm)">นำเข้ารายชื่อ 26 คู่</button>'}
 <div class="cols"><div><label>ชื่อหลานๆ (ไทย)</label><input id="mt" value="${esc(m.th)}"><label>Mascot name (EN)</label><input id="me" value="${esc(m.en)}"><label>รูปหลานๆ</label><input type="file" accept="image/*" onchange="fit(this.files[0],300,d=>{window._mi=d;toast('เลือกรูปแล้ว')})"></div>
 <div><label>ชื่อคู่ศิลปิน (ไทย)</label><input id="at" value="${esc(m.aTh)}"><label>Artist pair name (EN)</label><input id="ae" value="${esc(m.aEn)}"><label>รูปศิลปิน</label><input type="file" accept="image/*" onchange="fit(this.files[0],300,d=>{window._ai=d;toast('เลือกรูปแล้ว')})"></div></div>
 <div class="row" style="margin-top:10px"><button class="btn" onclick="saveM()">บันทึก</button>${eM?'<button class="btn g" onclick="eM=null;render()">ยกเลิก</button>':''}</div></div>
 <div class="card ov" style="margin-top:12px"><table><tr><th></th><th>หลานๆ</th><th>ศิลปิน (คู่)</th><th></th></tr>${az(M,m=>mN(m)).map(m=>`<tr><td><img src="${esc(mAv(m))}" width="44" height="44" style="border-radius:50%;object-fit:cover" alt=""></td><td><b>${esc(m.th)}</b><div class="mu">${esc(m.en)}</div></td><td><b>${esc(m.aTh)}</b><div class="mu">${esc(m.aEn)}</div></td><td><button class="btn g" onclick="eM=${m.id};render()">แก้ไข</button> <button class="btn g" onclick="delM(${m.id})">ลบ</button></td></tr>`).join('')}</table></div>`}
function saveM(){const th=$('#mt').value.trim(),aTh=$('#at').value.trim();if(!th||!aTh)return toast('กรอกชื่อหลานๆ และชื่อศิลปินให้ครบ');const o=eM?mas(eM):null;
 wm({id:o?o.id:Date.now(),th,en:$('#me').value.trim()||th,aTh,aEn:$('#ae').value.trim()||aTh,img:window._mi||o?.img||'',aimg:window._ai||o?.aimg||''});window._mi=window._ai='';eM=null;toast('บันทึกแล้ว');render()}
function delM(id){const n=P.filter(p=>p.mid==id).length;if(confirm(n?`มีสินค้า ${n} ชิ้นผูกกับคู่นี้ ลบแล้วสินค้าเหล่านั้นจะไม่มีชื่อคู่ ยืนยัน?`:'ลบคู่นี้?'))db.collection('mascots').doc(String(id)).delete()}

const DEFC={ac:'#d6336c',bg:'#f6f6f4',card:'#ffffff',tx:'#1d1d1b',ad:'#1b1f33'},PRESETS={default:{},pastel:{ac:'#ec6a9c',bg:'#fff7fb',card:'#ffffff',tx:'#3b2a33',ad:'#7a2b4d'},violet:{ac:'#6d5ef5',bg:'#f4f5fb',card:'#ffffff',tx:'#1c1f33',ad:'#151a2d'},dark:{ac:'#f06595',bg:'#161616',card:'#212121',tx:'#f0f0ec',ad:'#0e0e0e'}};
function applyTheme(){const t=S.theme||{},r=document.documentElement.style;for(const k in DEFC)t[k]?r.setProperty('--'+k,t[k]):r.removeProperty('--'+k);
 [t.fe,t.ft,t.fh].forEach(loadFont);const q=n=>n?`"${n}",`:'';
 t.fe||t.ft?r.setProperty('--ff',q(t.fe)+q(t.ft)+'system-ui,"Noto Sans Thai",Tahoma,sans-serif'):r.removeProperty('--ff');
 t.fh?r.setProperty('--fh',q(t.fh)+q(t.fe)+q(t.ft)+'system-ui,sans-serif'):r.removeProperty('--fh')}
function themeCard(){const t=S.theme||{};return `<div class="card" style="max-width:520px"><h3 style="margin-top:0">ตกแต่งเว็บ / เปลี่ยนสี</h3><p class="mu">เปลี่ยนได้เฉพาะแอดมิน เห็นผลทันที และมีผลกับทุกคนที่เข้าเว็บหลังกดบันทึก</p>
 <div class="row">${[['default','ค่าเริ่มต้น'],['pastel','ชมพูพาสเทล'],['violet','ม่วง'],['dark','มืด']].map(([k,l])=>`<button class="btn g" onclick="setPreset('${k}')">${l}</button>`).join('')}</div>
 <div class="cols2">${[['ac','สีหลัก (ปุ่ม / เมนูที่เลือก)'],['bg','สีพื้นหลังเว็บ'],['card','สีการ์ด / หัวเว็บ'],['tx','สีตัวอักษร'],['ad','สีแถบหัวหลังบ้าน']].map(([k,l])=>`<label>${l}</label><input type="color" value="${t[k]||DEFC[k]}" oninput="setTh('${k}',this.value)">`).join('')}</div>
 <button class="btn w" onclick="saveS();toast('บันทึกสีแล้ว')">บันทึกสี</button></div>`}
function setTh(k,v){S.theme={...S.theme,[k]:v};applyTheme()}
function setPreset(k){S.theme={...PRESETS[k]};applyTheme();render()}

let ED=null;
const normU=s=>String(s||'').trim().replace(/^@/,'').toLowerCase(),newLine=st=>({pid:'',opt:'',qty:1,price:0,st:st||'รอตรวจสลิป'}),blankED=()=>({id:'',ev:EV[0]?EV[0].id:'',cu:'',name:'',ship:'Pickup',lines:[newLine()],disc:0,round:(O.find(o=>o.round)||{}).round||'',note:'',pay:'รอตรวจสลิป',merge:''});
const unit=l=>{const p=prod(l.pid);return p&&!p.pm?p.price:0};
const optCtl=(p,l,i)=>{if(!p)return '<input disabled placeholder="เลือกสินค้าก่อน">';const o=optList(p);
 if(p.opt=='text')return `<input placeholder="ระบุเอง (เช่น ชื่อเมม)" value="${esc(l.opt)}" oninput="ED.lines[${i}].opt=this.value">`;
 if(o)return `<select onchange="ED.lines[${i}].opt=this.value"><option value="">— เลือก —</option>${az(o.items,x=>x.n).map(x=>`<option ${x.n==l.opt?'selected':''}>${esc(x.n)}</option>`).join('')}</select>`;
 return '<input disabled value="ไม่มีตัวเลือก">'};
const lineHtml=(l,i)=>`<div class="eln"><div><label>Item</label><select onchange="lnItem(${i},this.value)"><option value="">— เลือกสินค้า —</option>${(ED.ev?P.filter(x=>evId(x)==ED.ev||x.id==l.pid):P).map(x=>`<option value="${x.id}" ${x.id==l.pid?'selected':''}>${esc(x.name)} — ${x.pm?'ใส่เอง':fmt(x.price)}</option>`).join('')}</select></div>
 <div><label>Option</label>${optCtl(prod(l.pid),l,i)}</div><div><label>Qty</label><input type="number" min="1" value="${l.qty}" oninput="lnQty(${i},this.value)"></div>
 <div><label>Price (แก้ไขได้)</label><input type="number" min="0" id="elp-${i}" value="${l.price}" oninput="ED.lines[${i}].price=+this.value||0;eSum()"></div>
 <div><label>สถานะรายการ</label><select onchange="ED.lines[${i}].st=this.value;eStat()">${ST.map(s=>`<option ${s==l.st?'selected':''}>${s}</option>`).join('')}</select></div>
 <div><label>&nbsp;</label><button class="btn rm" ${ED.lines.length<2?'disabled':''} onclick="delLine(${i})">ลบ</button></div></div>`;
const linesHtml=()=>ED.lines.map(lineHtml).join('');
function lnItem(i,v){const l=ED.lines[i];l.pid=+v||'';l.opt='';l.cost=undefined;l.price=unit(l)*l.qty;$('#el').innerHTML=linesHtml();eSum()}
function lnQty(i,v){const l=ED.lines[i];l.qty=Math.max(1,+v||1);if(l.pid&&!(prod(l.pid)||{}).pm){l.price=unit(l)*l.qty;$('#elp-'+i).value=l.price}eSum()}
function addLine(){ED.lines.push(newLine(ED.pay));$('#el').innerHTML=linesHtml();eSum()}
function delLine(i){if(ED.lines.length<2)return;ED.lines.splice(i,1);$('#el').innerHTML=linesHtml();eSum()}
function eSum(){const e=$('#esum');if(!e)return;const s=ED.lines.reduce((a,l)=>a+(+l.price||0),0);e.innerHTML=`รวมสินค้า ${fmt(s)} · ส่วนลด −${fmt(ED.disc||0)} · <b>สุทธิ ${fmt(s-(ED.disc||0))}</b>`}
function euCh(init){const box=$('#eci');if(!box)return;const k=normU(ED.cu),mine=k?O.filter(o=>normU(o.cu||o.name)==k):[];
 if(!mine.length||ED.id){ED.merge='';box.innerHTML='';return}
 if(!init&&!ED.name){ED.name=mine[0].name||'';$('#enm').value=ED.name;ED.ship=mine[0].ship||ED.ship;$('#esh').value=ED.ship}
 box.innerHTML=`<div class="note">พบลูกค้าเดิม: <b>${esc(mine[0].name)}</b> · ออเดอร์เดิม ${mine.map(o=>o.id).join(', ')}<br><label style="display:inline;color:inherit">เพิ่มรายการเข้าออเดอร์เดิม: <select id="emg" style="width:auto" onchange="ED.merge=this.value"><option value="">สร้างออเดอร์ใหม่</option>${mine.map(o=>`<option ${ED.merge==o.id?'selected':''}>${o.id}</option>`).join('')}</select></label></div>`}
let EP=false;
function entryForm(){const E=ED,custs=[...new Map(O.filter(o=>o.cu||o.name).map(o=>[normU(o.cu||o.name),o.cu||o.name])).values()],rounds=[...new Set(['Pre 5','Walk in 2','Walk in 5','หาร Box','Gasha','Lucky','Card',...O.map(o=>o.round).filter(Boolean)])],ss=new Set(E.lines.map(l=>l.st)),cur=ss.size==1?[...ss][0]:'';
 return `<h3 style="margin-top:0">${E.id?'แก้ไขคำสั่งซื้อ '+esc(E.id):'เพิ่มคำสั่งซื้อ (Order Entry)'}</h3><p class="mu">ค้นหา username ก่อน ถ้ามีแล้วให้ reuse customer/order เดิม; ถ้าไม่มีให้สร้างใหม่</p>
 ${EV.length?`<div class="row3"><div><label>อีเวนต์ / Collection (กำหนดรหัสออเดอร์)</label><select id="eev" onchange="ED.ev=this.value;$('#el').innerHTML=linesHtml()" ${E.id?'disabled':''}>${EV.map(e=>`<option value="${esc(e.id)}" ${E.ev==e.id?'selected':''}>${esc(e.name)} — ${esc(e.code)}xxx</option>`).join('')}</select></div></div>`:''}
 <div class="row3"><div><label>Customer username</label><input id="ecu" list="dl-cu" placeholder="@username" value="${esc(E.cu)}" oninput="ED.cu=this.value;euCh()"><datalist id="dl-cu">${custs.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
 <div><label>Customer name</label><input id="enm" value="${esc(E.name)}" oninput="ED.name=this.value"></div><div><label>Pickup / Shipping</label><select id="esh" onchange="ED.ship=this.value"><option ${E.ship=='Pickup'?'selected':''}>Pickup</option><option ${E.ship=='Shipping'?'selected':''}>Shipping</option></select></div></div>
 <div id="eci"></div><hr class="hr"><div id="el">${linesHtml()}</div><button class="btn g" onclick="addLine()">+ เพิ่มสินค้า</button>
 <div class="row3" style="margin-top:14px"><div><label>รอบพรี (Round)</label><input list="dl-rd" value="${esc(E.round)}" oninput="ED.round=this.value"><datalist id="dl-rd">${rounds.map(r=>`<option value="${esc(r)}">`).join('')}</datalist></div>
 <div><label>Discount (฿)</label><input type="number" min="0" value="${E.disc||''}" placeholder="0" oninput="ED.disc=+this.value||0;eSum()"></div>
 <div><label>สถานะทั้งออเดอร์ (ตั้งทุกรายการพร้อมกัน)</label><select id="eso" onchange="setAllSt(this.value)"><option value="" ${cur?'':'selected'}>— หลายสถานะ —</option>${ST.map(s=>`<option ${s==cur?'selected':''}>${s}</option>`).join('')}</select></div></div>
 <label>หมายเหตุ / Noted</label><input value="${esc(E.note)}" oninput="ED.note=this.value"><div class="esum" id="esum"></div>
 <div class="row" style="margin-top:12px"><button class="btn" onclick="saveOrder()">บันทึก Order</button><button class="btn g" onclick="custMsg()">ดูข้อความลูกค้า</button>${EP?'<button class="btn g" onclick="closeEd()">ยกเลิก</button>':'<button class="btn g" onclick="ED=null;render()">ล้างฟอร์ม</button>'}</div>`}
function aEntry(){if(!ED)ED=blankED();EP=false;setTimeout(()=>{euCh(true);eSum()},0);return `<div class="card">${entryForm()}</div>`}
function popOrder(){EP=true;const m=$('#md');m.hidden=false;m.innerHTML=`<div class="mb"><div class="card" style="max-width:960px;width:100%;max-height:94vh;overflow:auto">${entryForm()}</div></div>`;setTimeout(()=>{euCh(true);eSum()},0)}
function closeEd(){$('#md').hidden=true;ED=null;EP=false}
function eStat(){const s=new Set(ED.lines.map(l=>l.st)),e=$('#eso');if(e)e.value=s.size==1?[...s][0]:''}
function setAllSt(v){if(!v)return;ED.pay=v;ED.lines.forEach(l=>{l.st=v});$('#el').innerHTML=linesHtml()}

function newOrder(){ED=blankED();popOrder()}
function editOrder(id){const o=O.find(x=>x.id==id);ED={id:o.id,ev:oEv(o),cu:o.cu||'',name:o.name||'',ship:o.ship||(o.addr?'Shipping':'Pickup'),lines:o.items.map(i=>({pid:i.id,opt:i.opt||'',qty:i.qty,price:lineOf(i),rd:i.round||'',st:ist(o,i),cost:i.cost,got:i.got})),disc:o.disc||0,round:o.round||'',note:o.note||'',pay:o.status=='รับยอดบางส่วน'?'รอตรวจสลิป':o.status,merge:''};popOrder()}
const nextOid=ev=>{const c=((evOf(ev)||{}).code)||S.evCode||'HF';return c+String(Math.max(0,...O.map(o=>o.id.startsWith(c)&&/^\d+$/.test(o.id.slice(c.length))?+o.id.slice(c.length):0))+1).padStart(3,'0')};
function adjStock(a,b){const d={};a.forEach(i=>{d[i.id]=(d[i.id]||0)-i.qty});b.forEach(i=>{d[i.id]=(d[i.id]||0)+i.qty});for(const id in d){const p=prod(id);if(p&&d[id])wp({...p,stock:Math.max(0,p.stock-d[id])})}}
function saveOrder(){const E=ED,name=E.name.trim(),cu=E.cu.trim();
 if(!name&&!cu)return toast('กรอก Customer username หรือชื่อลูกค้า');
 if(E.lines.some(l=>!l.pid))return toast('เลือกสินค้าให้ครบทุกรายการ');
 for(const l of E.lines){const p=prod(l.pid);if(p.opt!='none'&&p.opt!='text'&&optList(p)&&!l.opt)return toast('เลือก Option ของ '+p.name)}
 const items=E.lines.map(l=>{const p=prod(l.pid);return{id:p.id,sku:skuOf(p),name:p.name,en:p.en||'',price:p.price,qty:l.qty,cost:l.cost??(p.cost||0),line:+l.price||0,opt:l.opt||'',round:l.rd||'',st:l.st||'รอตรวจสลิป',type:p.type,got:!!l.got}});
 const live=(o,a)=>a.filter(i=>ist(o,i)!='ยกเลิก');let o;
 if(E.merge){const t=O.find(x=>x.id==E.merge);o=fin({...t,items:[...t.items,...items],disc:(t.disc||0)+(E.disc||0),note:[t.note,E.note.trim()].filter(Boolean).join(' / ')});adjStock([],live(o,items))}
 else if(E.id){const old=O.find(x=>x.id==E.id);o=fin({...old,cu,name,ship:E.ship,items,disc:E.disc||0,round:E.round.trim(),note:E.note.trim()});adjStock(live(old,old.items),live(o,items))}
 else{o=fin({id:nextOid(E.ev),ev:E.ev||'',user:'',cu,name,phone:'',addr:'',ship:E.ship,method:'manual',slip:'',date:new Date().toISOString(),src:'manual',items,disc:E.disc||0,round:E.round.trim(),note:E.note.trim(),status:'',total:0});adjStock([],live(o,items))}
 const pop=EP;wo(o);ED=null;EP=false;$('#md').hidden=true;lastNew=o.id;toast('บันทึก '+o.id+' แล้ว');if(!pop)tab='ord';render()}

function custMsg(){const E=ED,ls=E.lines.filter(l=>l.pid);if(!ls.length)return toast('เลือกสินค้าก่อน');const s=ls.reduce((a,l)=>a+(+l.price||0),0);
 const t=`สรุปออเดอร์${E.id?' '+E.id:''}\nชื่อ: ${E.name||E.cu}${E.cu&&E.name?' ('+E.cu+')':''}\nรับของ: ${E.ship}${E.round?'\nรอบ: '+E.round:''}\n\n`+ls.map((l,i)=>`${i+1}) ${prod(l.pid).name}${l.opt?' ('+l.opt+')':''} ×${l.qty} = ${fmt(l.price)}`).join('\n')+(E.disc?`\nส่วนลด −${fmt(E.disc)}`:'')+`\nยอดรวม ${fmt(s-(E.disc||0))}`+(E.note?`\nหมายเหตุ: ${E.note}`:'')+'\nขอบคุณค่ะ 💗';
 const m=$('#md');m.hidden=false;m.innerHTML=`<div class="mb"><div class="card" style="max-width:520px;width:100%"><h3 style="margin-top:0">ข้อความถึงลูกค้า</h3><textarea id="cmsg" rows="12" readonly>${esc(t)}</textarea><div class="row" style="margin-top:10px"><button class="btn" onclick="cpMsg()">คัดลอก</button><button class="btn g" onclick="$('#md').hidden=true">ปิด</button></div></div></div>`}
function cpMsg(){const e=$('#cmsg');e.select();try{navigator.clipboard.writeText(e.value)}catch(x){document.execCommand('copy')}toast('คัดลอกแล้ว')}

const OH={no:['orderno.','orderno','เลขที่'],name:['name','ชื่อ'],item:['order','item','สินค้า'],opt:['artist','option'],qty:['qty.','qty'],price:['price'],ship:['pickup/shipping','shipping','pickup'],full:['ราคาเต็ม'],round:['round'],pay:['paymentstatus'],purchased:['purchased'],check:['เช็คของ'],pack:['packingstatus'],note:['noted','note']};
function parseOrders(rows){const h=(rows[0]||[]).map(nz),c={};for(const k in OH)c[k]=h.findIndex(x=>OH[k].map(nz).includes(x));
 if(c.no<0||c.item<0)return [];const pool=P.length?P:(typeof ITEMS!='undefined'?ITEMS:[]),num=v=>+String(v??'').replace(/[^\d.\-]/g,'')||0,L=[];let cur=null;
 rows.slice(1).forEach(r=>{const g=k=>c[k]>=0?r[c[k]]:'',no=String(g('no')||'').trim(),it=String(g('item')||'').trim();
  if(no){const nm=String(g('name')||'').trim(),cu=(nm.match(/@[\w.]+/)||[''])[0];
   cur={id:no,user:'',cu,name:nm,phone:'',addr:'',ship:String(g('ship')||'').trim(),method:'import',slip:'',date:'2026-10-01T00:00:00.000Z',src:'sample',items:[],disc:0,round:'',note:'',purchased:'',pack:'',
   status:/paid|จ่ายแล้ว|โอนแล้ว|รับยอด/i.test(String(g('pay')||''))?'รับยอดแล้ว':'รอตรวจสลิป',total:0};L.push(cur)}
  if(!cur||!it)return;const p=pool.find(x=>nz(x.name)==nz(it)),q=Math.max(1,num(g('qty'))||1),line=num(g('price')),full=num(g('full')),rd=String(g('round')||'').trim();
  if(!cur.round&&rd)cur.round=rd;if(!cur.ship&&g('ship'))cur.ship=String(g('ship')).trim();if(!cur.note&&g('note'))cur.note=String(g('note')).trim();
  cur.items.push({id:p?p.id:0,sku:p?(p.sku||skuOf(p)):'',name:it,en:'',price:p?p.price:Math.round(line/q),qty:q,cost:g('full')!==''?full/q:(p?p.cost||0:0),line,opt:String(g('opt')||'').trim(),round:rd,type:p?p.type:'pre',got:g('check')===true||/^(true|1|✓|✔)$/i.test(String(g('check')))});
  cur.total+=line});
 return L.filter(o=>o.items.length)}
function importSample(silent){const L=parseOrders(ORDER_ROWS);L.forEach(wo);if(!silent)toast(`นำเข้าตัวอย่าง ${L.length} ออเดอร์แล้ว`);return L.length}
async function impOrdFile(f){if(!f)return;try{let rows;if(/\.xlsx?$/i.test(f.name)){await loadX();const wb=XLSX.read(await f.arrayBuffer(),{type:'array'}),k=wb.SheetNames.find(s=>/order/i.test(s));rows=XLSX.utils.sheet_to_json(wb.Sheets[k||wb.SheetNames[0]],{header:1,raw:true,defval:''})}else rows=parseCsv(await f.text());
 const L=parseOrders(rows);if(!L.length)return toast('ไม่พบข้อมูลออเดอร์ในไฟล์ (ต้องมีคอลัมน์ Order No. และ Order)');L.forEach(wo);toast(`นำเข้า ${L.length} ออเดอร์แล้ว`)}catch(e){console.error(e);toast('อ่านไฟล์ไม่สำเร็จ')}}

const CHP={pastel:['#ec6a9c','#f7c948','#8ecae6','#a78bfa','#6ee7b7','#fb923c','#94a3b8','#f9a8d4','#fde68a','#93c5fd'],vivid:['#e03131','#f08c00','#2f9e44','#1971c2','#9c36b5','#0ca678','#d6336c','#e8590c','#3b5bdb','#66a80f'],ocean:['#0b7285','#1098ad','#3bc9db','#74c0fc','#4dabf7','#339af0','#1c7ed6','#1864ab','#22b8cf','#15aabf'],sunset:['#c92a2a','#e8590c','#f76707','#fd7e14','#ff922b','#fcc419','#ffd43b','#f06595','#d6336c','#a61e4d'],theme:[...Array(10)].map((_,i)=>`color-mix(in srgb,var(--ac) ${100-i*8}%,#fff)`)};
const CHNM={pastel:'พาสเทล',vivid:'สดใส',ocean:'โทนทะเล',sunset:'โทนพระอาทิตย์ตก',theme:'ตามสีหลักของเว็บ'};let ct=LS('ct','bar');if(!['bar','col','pie','list'].includes(ct))ct='bar';
const chC=()=>CHP[(S.chart&&S.chart.pal)||'pastel']||CHP.pastel,chN=()=>Math.min(10,Math.max(5,+((S.chart||{}).n)||6));
function setChart(k,v){S.chart={...(S.chart||{}),[k]:v};saveS();render()}
const BELL='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';
let seen=new Set(LS('seenOrders',[])),known=null;
const isOnline=o=>!!o.user,unread=()=>O.filter(o=>isOnline(o)&&!seen.has(o.id)&&o.status!='ยกเลิก'),saveSeen=()=>sv('seenOrders',[...seen].slice(-500));
function setCT(t){ct=t;sv('ct',t);render()}
function bestChart(top){const C=chC(),cl=i=>C[i%C.length];
 const ctl=`<div class="chctl"><div class="seg">${[['bar','แผนภูมิแท่งแนวนอน'],['col','แผนภูมิแท่งแนวตั้ง'],['pie','แผนภูมิวงกลม'],['list','แสดงเป็นรายการ']].map(([k,t])=>`<button class="${ct==k?'on':''}" onclick="setCT('${k}')">${t}</button>`).join('')}</div><label>สีกราฟ <select onchange="setChart('pal',this.value)">${Object.keys(CHNM).map(k=>`<option value="${k}" ${((S.chart||{}).pal||'pastel')==k?'selected':''}>${CHNM[k]}</option>`).join('')}</select></label><label>แสดง <select onchange="setChart('n',+this.value)">${[5,6,7,8,9,10].map(n=>`<option value="${n}" ${n==chN()?'selected':''}>Top ${n}</option>`).join('')}</select></label></div>`;
 if(!top.length)return ctl+'<p class="mu">ยังไม่มียอดขาย</p>';const tot=top.reduce((a,[,q])=>a+q,0),mx=Math.max(...top.map(([,q])=>q)),nm=id=>esc((prod(id)||{}).name||'#'+id),pc=q=>Math.round(q/tot*100);
 const note=`<p class="mu" style="font-size:12px;margin:8px 0 0">% = สัดส่วนเทียบกับยอดรวมของ Top ${top.length} (${tot} ชิ้น)</p>`;
 if(ct=='bar')return ctl+`<div class="bars">${top.map(([id,q],i)=>{const w=q/mx*80;return `<div class="brow"><div class="bl" title="${nm(id)}">${nm(id)}</div><div class="bt"><i style="width:${w}%;background:${cl(i)}"></i><span class="bv" style="left:calc(${w}% + 8px)">${q} · ${pc(q)}%</span></div></div>`}).join('')}</div>`+note;
 if(ct=='col')return ctl+`<div class="vcols">${top.map(([id,q],i)=>`<div class="vc" title="${nm(id)}"><span class="vv">${q}<small>${pc(q)}%</small></span><div class="vb"><i style="height:${q/mx*100}%;background:${cl(i)}"></i></div><span class="vn">${i+1}</span></div>`).join('')}</div><ol class="vleg">${top.map(([id,q],i)=>`<li><i style="background:${cl(i)}"></i><b>${i+1}.</b><span title="${nm(id)}">${nm(id)}</span></li>`).join('')}</ol>`+note;
 if(ct=='pie'){let a=-Math.PI/2,paths='',lab='';const R=88,X=100,Y=100,P=(r,t)=>[X+r*Math.cos(t),Y+r*Math.sin(t)];
  top.forEach(([id,q],i)=>{const g=q/tot*Math.PI*2,e=a+g,mid=a+g/2,st=`style="fill:${cl(i)};stroke:var(--card);stroke-width:1.5"`;
   if(top.length==1)paths+=`<circle cx="${X}" cy="${Y}" r="${R}" ${st}/>`;else{const[x1,y1]=P(R,a),[x2,y2]=P(R,e);paths+=`<path d="M${X} ${Y}L${x1.toFixed(2)} ${y1.toFixed(2)}A${R} ${R} 0 ${g>Math.PI?1:0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z" ${st}/>`}
   if(q/tot>=.05){const[lx,ly]=top.length==1?[X,Y]:P(R*.62,mid);lab+=`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:#1d1d1b;paint-order:stroke;stroke:#fff;stroke-width:3px"><tspan x="${lx.toFixed(1)}" dy="-1">${q}</tspan><tspan x="${lx.toFixed(1)}" dy="12">${pc(q)}%</tspan></text>`}a=e});
  return ctl+`<div class="pie"><svg viewBox="0 0 200 200" width="230" height="230">${paths}${lab}</svg><ul class="leg">${top.map(([id,q],i)=>`<li><i style="background:${cl(i)}"></i><span>${nm(id)}</span> <b>${q}</b> <span class="mu">(${pc(q)}%)</span></li>`).join('')}</ul></div>`+note}
 return ctl+`<ul>${top.map(([id,q])=>`<li>${nm(id)} — ${q} ชิ้น (${pc(q)}%)</li>`).join('')}</ul>`}
function resetNotif(){known=null}
function bellBtn(){const n=unread().length;return `<button class="bell" onclick="toggleBell()" aria-label="แจ้งเตือนออเดอร์ใหม่" title="แจ้งเตือนออเดอร์ใหม่">${BELL}${n?`<b class="cb">${n}</b>`:''}</button>`}
function toggleBell(){const p=$('#bp');p.hidden=!p.hidden;if(!p.hidden)bellRender()}
function bellRender(){const L=O.filter(isOnline).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,15);
 $('#bp').innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:6px"><b>แจ้งเตือนออเดอร์จากลูกค้า</b><button class="btn g sm" onclick="readAll()">อ่านแล้วทั้งหมด</button></div>`+(L.length?L.map(o=>`<div class="bi ${seen.has(o.id)?'':'un'}" onclick="gotoOrder('${o.id}')"><div>🛍️</div><div><b>${esc(o.id)}</b> · ${esc(o.name||'')}<div class="mu" style="font-size:12px">${fmt(o.total)} · ${o.items.length} รายการ · ${new Date(o.date).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'})}</div></div></div>`).join(''):'<p class="mu">ยังไม่มีออเดอร์จากลูกค้า</p>')}
function readAll(){O.filter(isOnline).forEach(o=>seen.add(o.id));saveSeen();bellRender();nav()}
function gotoOrder(id){seen.add(id);saveSeen();$('#bp').hidden=true;tab='ord';lastNew=id;if((location.hash||'')=='#admin')render();else go('admin')}
function ntPop(msg,id){const e=document.createElement('div');e.className='ntc';e.innerHTML=`<div>${esc(msg)}</div><div class="row" style="margin-top:8px"><button class="btn sm">ดูออเดอร์</button><button class="btn g sm">ปิด</button></div>`;const[b1,b2]=e.querySelectorAll('button');b1.onclick=()=>{e.remove();gotoOrder(id)};b2.onclick=()=>e.remove();$('#nt').appendChild(e);setTimeout(()=>e.remove(),10000)}
function notifyNew(){if(!isAdm())return;const ids=new Set(O.map(o=>o.id));
 if(known===null){known=ids;const u=unread();if(u.length)ntPop(`🔔 มีออเดอร์จากลูกค้าที่ยังไม่ได้ดู ${u.length} รายการ`,u[0].id)}
 else{const fresh=O.filter(o=>!known.has(o.id)&&isOnline(o));known=ids;fresh.forEach(o=>ntPop(`🔔 ออเดอร์ใหม่ ${o.id} · ${o.name||''} · ${fmt(o.total)}`,o.id))}
 nav()}

/* ---- แก้ไขรายการสินค้าในแต่ละออเดอร์ ---- */
let EI=null;
function editItem(oid,k){const o=O.find(x=>x.id==oid),i=o.items[k];EI={oid,k,pid:i.id,opt:i.opt||'',qty:i.qty,price:lineOf(i),rd:i.round||'',st:ist(o,i)};iPop()}
function eiOpt(p){if(!p)return '<input disabled placeholder="เลือกสินค้าก่อน">';const o=optList(p);if(p.opt=='text')return `<input placeholder="ระบุเอง" value="${esc(EI.opt)}" oninput="EI.opt=this.value">`;
 if(o)return `<select onchange="EI.opt=this.value"><option value="">— เลือก —</option>${az(o.items,x=>x.n).map(x=>`<option ${x.n==EI.opt?'selected':''}>${esc(x.n)}</option>`).join('')}</select>`;return '<input disabled value="ไม่มีตัวเลือก">'}
function iPop(){const l=EI,o=O.find(x=>x.id==l.oid),m=$('#md');m.hidden=false;
 m.innerHTML=`<div class="mb"><div class="card" style="max-width:520px;width:100%;max-height:92vh;overflow:auto"><h3 style="margin-top:0">แก้ไขรายการ · ${esc(l.oid)}</h3>
 <label>Item</label><select onchange="eiItem(this.value)"><option value="">— เลือกสินค้า —</option>${P.map(x=>`<option value="${x.id}" ${x.id==l.pid?'selected':''}>${esc(x.name)} — ${x.pm?'ใส่เอง':fmt(x.price)}</option>`).join('')}</select>
 <label>Option</label>${eiOpt(prod(l.pid))}<div class="row2"><div><label>Qty</label><input type="number" min="1" value="${l.qty}" oninput="eiQty(this.value)"></div><div><label>Price (แก้ไขได้)</label><input type="number" min="0" id="eip" value="${l.price}" oninput="EI.price=+this.value||0"></div></div>
 <label>สถานะรายการนี้</label><select onchange="EI.st=this.value">${ST.map(s=>`<option ${s==l.st?'selected':''}>${s}</option>`).join('')}</select><label>Round</label><input list="dl-rd2" value="${esc(l.rd)}" oninput="EI.rd=this.value"><datalist id="dl-rd2">${[...new Set(O.flatMap(x=>[x.round,...x.items.map(i=>i.round)]).filter(Boolean))].map(r=>`<option value="${esc(r)}">`).join('')}</datalist>
 <div class="row" style="margin-top:14px"><button class="btn" onclick="saveItem()">บันทึก</button><button class="btn g" onclick="$('#md').hidden=true">ยกเลิก</button><button class="btn rm sm sp" ${o.items.length<2?'disabled':''} onclick="delItem()">ลบรายการนี้</button></div></div></div>`}
function eiItem(v){EI.pid=+v||'';EI.opt='';const p=prod(EI.pid);EI.price=p&&!p.pm?p.price*EI.qty:0;iPop()}
function eiQty(v){EI.qty=Math.max(1,+v||1);const p=prod(EI.pid);if(p&&!p.pm){EI.price=p.price*EI.qty;$('#eip').value=EI.price}}
function saveItem(){const l=EI,p=prod(l.pid);if(!p)return toast('เลือกสินค้า');if(p.opt!='none'&&p.opt!='text'&&optList(p)&&!l.opt)return toast('เลือก Option ของ '+p.name);
 const o=O.find(x=>x.id==l.oid),old=o.items[l.k],same=p.id==old.id,ni={...old,id:p.id,sku:skuOf(p),name:p.name,en:p.en||'',price:p.price,qty:l.qty,cost:same&&old.cost!=null?old.cost:(p.cost||0),line:+l.price||0,opt:l.opt,round:l.rd.trim(),st:l.st,type:p.type,got:same?!!old.got:false};
 adjStock(ist(o,old)=='ยกเลิก'?[]:[old],ni.st=='ยกเลิก'?[]:[ni]);wo(fin({...o,items:o.items.map((x,j)=>j==l.k?ni:x)}));$('#md').hidden=true;toast('บันทึกรายการแล้ว')}

function delItem(){const l=EI,o=O.find(x=>x.id==l.oid);if(o.items.length<2||!confirm('ลบรายการนี้ออกจากออเดอร์?'))return;const old=o.items[l.k];adjStock(ist(o,old)=='ยกเลิก'?[]:[old],[]);wo(fin({...o,items:o.items.filter((_,j)=>j!=l.k)}));$('#md').hidden=true;toast('ลบรายการแล้ว')}

function qType(id,v){wp({...prod(id),type:v});toast('บันทึกแล้ว')}
function qStock(id,v){wp({...prod(id),stock:Math.max(0,+v||0)});toast('บันทึกสต็อกแล้ว')}
function qShow(id,c){wp({...prod(id),hide:!c});toast(c?'แสดงที่หน้าร้านแล้ว':'ซ่อนจากหน้าร้านแล้ว')}

/* ---- สถานะรายชิ้น + รวมยอด ---- */
const ist=(o,i)=>i.st||o.status;
const derive=o=>{const act=o.items.filter(i=>ist(o,i)!='ยกเลิก');if(!act.length)return 'ยกเลิก';const pd=act.filter(i=>PAID.includes(ist(o,i)));if(!pd.length)return 'รอตรวจสลิป';if(pd.length<act.length)return 'รับยอดบางส่วน';return FLOW[Math.min(...pd.map(i=>FLOW.indexOf(ist(o,i))))]};
const netOf=o=>o.items.filter(i=>ist(o,i)!='ยกเลิก').reduce((s,i)=>s+lineOf(i),0)-(o.disc||0);
const fin=o=>{o.status=derive(o);o.total=Math.max(0,netOf(o));return o};
const incOf=o=>{const act=o.items.filter(i=>ist(o,i)!='ยกเลิก'),all=act.reduce((s,i)=>s+lineOf(i),0),pd=act.filter(i=>PAID.includes(ist(o,i))).reduce((s,i)=>s+lineOf(i),0);return Math.round(pd-(all?(o.disc||0)*pd/all:0))};
const costOf=o=>o.items.filter(i=>PAID.includes(ist(o,i))).reduce((s,i)=>s+icost(i),0);

/* ---- ฟอนต์ ---- */
const FEN=[['',0],['Poppins',1],['Quicksand',1],['Nunito',1],['Fredoka',1],['Baloo 2',1],['Playfair Display',1],['Pacifico',0],['Chewy',0],['Lobster',0],['Dancing Script',1]],
 FTH=[['',0],['Sarabun',1],['Prompt',1],['Kanit',1],['Mitr',1],['Mali',1],['Pridi',1],['K2D',1],['Itim',0],['Chonburi',0],['Pattaya',0],['Sriracha',0]],
 FHD=[['',0],['Pacifico',0],['Fredoka',1],['Chewy',0],['Baloo 2',1],['Lobster',0],['Mali',1],['Pattaya',0],['Itim',0],['Mitr',1],['Chonburi',0],['Dancing Script',1],['Sriracha',0]],FB={};
[...FEN,...FTH,...FHD].forEach(([n,b])=>{if(n)FB[n]=b});
function loadFont(n){if(!n||document.getElementById('gf-'+n))return;const l=document.createElement('link');l.id='gf-'+n;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+n.replace(/ /g,'+')+(FB[n]?':wght@400;700':'')+'&display=swap';document.head.appendChild(l)}
function fontCard(){const t=S.theme||{};[...FEN,...FTH,...FHD].forEach(f=>loadFont(f[0]));
 const sel=(L,k,d)=>`<select onchange="setFont('${k}',this.value)">${L.map(([n])=>`<option value="${esc(n)}" ${(t[k]||'')==n?'selected':''} style="font-family:'${esc(n)}'">${n||d}</option>`).join('')}</select>`;
 return `<div class="card" style="max-width:520px;margin-top:12px"><h3 style="margin-top:0">ฟอนต์ (ตัวอักษร)</h3><p class="mu">เลือกแยกภาษาอังกฤษ / ไทย และฟอนต์ชื่อร้าน-หัวข้อ เช่น แบบน่ารักๆ ร้านไอติม (โหลดจาก Google Fonts ต้องออนไลน์)</p>
 <label>ฟอนต์ภาษาอังกฤษ</label>${sel(FEN,'fe','ค่าเริ่มต้น (ระบบ)')}<label>ฟอนต์ภาษาไทย</label>${sel(FTH,'ft','ค่าเริ่มต้น (ระบบ)')}<label>ฟอนต์ชื่อร้าน / หัวข้อ (ไทย-อังกฤษ)</label>${sel(FHD,'fh','เหมือนฟอนต์หลัก')}
 <div class="fprev"><div class="fp1">dot(h)ingforyou ❣️</div><div>ไอติมโฮมเมด หวานเย็นชื่นใจ · Sweet Ice Cream 123</div></div><button class="btn w" onclick="saveS();toast('บันทึกฟอนต์แล้ว')">บันทึกฟอนต์</button></div>`}
function setFont(k,v){S.theme={...S.theme,[k]:v};applyTheme()}

/* ---- เพลงบนเว็บ ---- */
const mus=()=>S.music=S.music||{on:false,tracks:[]};
const trackRow=(t,i)=>`<div class="mtk"><div class="mrow"><input placeholder="ชื่อเพลง (ไม่บังคับ)" value="${esc(t.t)}" oninput="mus().tracks[${i}].t=this.value"><input placeholder="ศิลปิน / นักร้อง (ไม่บังคับ)" value="${esc(t.s||'')}" oninput="mus().tracks[${i}].s=this.value"></div><div class="mrow m2"><input placeholder="ลิงก์ YouTube / playlist หรือไฟล์เสียง เช่น music/song.mp3" value="${esc(t.u)}" oninput="mus().tracks[${i}].u=this.value;mChk(${i},this.value)"><span class="mchk" id="mc${i}">${t.u?(trkParse(t.u)?'✓':'✗'):''}</span><button class="rm0" onclick="delTrack(${i})" aria-label="ลบเพลง">×</button></div><div class="mrow"><input placeholder="รูปปก (ลิงก์รูป ไม่บังคับ — ถ้าเว้นว่างใช้ปก YouTube)" value="${esc(t.c||'')}" oninput="mus().tracks[${i}].c=this.value"></div></div>`;
function musicCard(){const m=mus();return `<div class="card" style="max-width:520px;margin-top:12px"><h3 style="margin-top:0">เพลงบนเว็บ</h3><p class="mu">ใส่ลิงก์ YouTube (วิดีโอเดี่ยว หรือ playlist) หรือไฟล์เสียงที่อัปโหลดไว้ใน repo (โฟลเดอร์ music/ เช่น music/song.mp3) ตัวเล่นจะอยู่เป็นแถบด้านล่างจอ แสดงชื่อเพลง/ศิลปินตลอด (เบราว์เซอร์ไม่อนุญาตให้เล่นเสียงเองก่อนที่ผู้เข้าชมจะแตะหน้าจอสักครั้ง)</p>
 <label class="ck" style="display:flex;margin:8px 0"><input type="checkbox" style="width:auto" ${m.on?'checked':''} onchange="mus().on=this.checked"> เปิดตัวเล่นเพลงบนเว็บ</label>
 <label class="ck" style="display:flex;margin:8px 0"><input type="checkbox" style="width:auto" ${m.auto!==false?'checked':''} onchange="mus().auto=this.checked"> เริ่มเล่นเองเมื่อผู้เข้าชมแตะ/คลิกหน้าเว็บครั้งแรก</label><div id="mtr">${m.tracks.map(trackRow).join('')}</div><button class="btn g" onclick="addTrack()">+ เพิ่มเพลง / playlist</button>
 <button class="btn w" onclick="saveS();mpSync();toast('บันทึกเพลงแล้ว')">บันทึกเพลง</button></div>`}
function addTrack(){mus().tracks.push({t:'',u:''});$('#mtr').innerHTML=mus().tracks.map(trackRow).join('')}
function delTrack(i){mus().tracks.splice(i,1);$('#mtr').innerHTML=mus().tracks.map(trackRow).join('')}
function mChk(i,v){const e=document.getElementById('mc'+i);if(e)e.textContent=v?(ytParse(v)?'✓':'✗'):''}

// ===== Events / Collections =====
function aEv(){return `<div class="ahd"><div><h3>อีเวนต์ / Collection</h3><div class="mu" style="font-size:12px">${EV.length} อีเวนต์ · รหัสออเดอร์ขึ้นต้นตามรหัสอีเวนต์ เช่น HF001</div></div><div class="row sp"><button class="btn" onclick="openEv()">+ เพิ่มอีเวนต์</button>${EV.length?'':'<button class="btn g" onclick="evSeed()">สร้างอีเวนต์เริ่มต้น</button>'}</div></div>
 <div class="card ov"><table><thead><tr><th></th><th>ชื่ออีเวนต์</th><th>รหัส</th><th>สินค้า</th><th>ออเดอร์</th><th>หน้าร้าน</th><th></th></tr></thead><tbody>${EV.map(e=>`<tr><td>${e.img?`<img src="${esc(e.img)}" width="88" height="50" style="object-fit:cover;border-radius:8px">`:'<span class="mu">—</span>'}</td><td><b>${esc(e.name)}</b><div class="mu" style="font-size:12px">${esc(e.en||'')}</div></td><td><b>${esc(e.code)}</b></td><td>${evCnt(e.id)}</td><td>${O.filter(o=>oEv(o)==e.id).length}</td><td><label class="ck" style="display:inline-flex"><input type="checkbox" style="width:auto" ${e.hide?'':'checked'} onchange="evShow('${esc(e.id)}',this.checked)"> แสดง</label></td><td style="white-space:nowrap"><button class="btn g" onclick="openEv('${esc(e.id)}')">แก้ไข</button> <button class="btn g" onclick="delEv('${esc(e.id)}')">ลบ</button></td></tr>`).join('')||'<tr><td colspan="7" class="mu">ยังไม่มีอีเวนต์</td></tr>'}</tbody></table></div>`}
function openEv(id){const e=id?evOf(id):{name:'',en:'',code:'',img:'',hide:false},m=$('#md');window._eimg='';window._epst='';m.hidden=false;
 m.innerHTML=`<div class="mb"><div class="card" style="max-width:480px;width:100%;max-height:92vh;overflow:auto"><h3 style="margin-top:0">${id?'แก้ไขอีเวนต์':'เพิ่มอีเวนต์ / Collection'}</h3><input type="hidden" id="evid" value="${esc(id||'')}">
 <label>ชื่ออีเวนต์ (ไทย) *</label><input id="evn" value="${esc(e.name)}" placeholder="เช่น FANIVAL Happy Family 2026"><label>ชื่ออีเวนต์ (อังกฤษ)</label><input id="eve" value="${esc(e.en||'')}">
 <label>รหัสนำหน้าเลขออเดอร์ * (ตัวอักษร/ตัวเลข 1–6 ตัว)</label><input id="evc" maxlength="6" value="${esc(e.code)}" placeholder="HF" style="text-transform:uppercase"><div class="mu" style="font-size:12px">ตัวอย่างเลขออเดอร์: <b id="evx">${esc(e.code||'HF')}001</b></div>
 <label>รูปปก (แนะนำภาพแนวนอน 16:9)</label>${e.img?`<img src="${esc(e.img)}" style="max-width:100%;border-radius:8px;margin-bottom:6px">`:''}<input type="file" accept="image/*" onchange="fit(this.files[0],900,d=>{window._eimg=d;toast('เลือกรูปแล้ว กดบันทึก')})">
 <label>โปสเตอร์เต็ม (แสดงในหน้าอีเวนต์ ไม่บังคับ)</label><input type="file" accept="image/*" onchange="fit(this.files[0],900,d=>{window._epst=d;toast('เลือกรูปแล้ว กดบันทึก')})"><label style="display:flex;gap:8px;align-items:center;color:var(--tx)"><input type="checkbox" id="evs" style="width:auto" ${e.hide?'':'checked'}> แสดงที่หน้าร้าน</label>
 <div class="row" style="margin-top:14px"><button class="btn" onclick="saveEv()">บันทึก</button><button class="btn g" onclick="$('#md').hidden=true">ยกเลิก</button></div></div></div>`;tr(m);
 $('#evc').oninput=function(){$('#evx').textContent=(this.value.toUpperCase()||'HF')+'001'}}
function saveEv(){const id=$('#evid').value,name=$('#evn').value.trim(),code=$('#evc').value.trim().toUpperCase();
 if(!name)return toast('ใส่ชื่ออีเวนต์');if(!/^[A-Z0-9]{1,6}$/.test(code))return toast('รหัสต้องเป็นตัวอักษรอังกฤษ/ตัวเลข 1–6 ตัว');
 if(EV.some(x=>x.id!=id&&x.code==code))return toast('รหัสนี้ถูกใช้แล้ว');const old=id?evOf(id):null;
 we({...(old||{}),id:old?old.id:'ev'+Date.now(),name,en:$('#eve').value.trim(),code,img:window._eimg||old?.img||'',poster:window._epst||old?.poster||'',hide:!$('#evs').checked,ord:old?.ord||EV.length+1});
 window._eimg='';window._epst='';$('#md').hidden=true}
function evShow(id,v){const e=evOf(id);we({...e,hide:!v})}
function evSeed(){we({id:'ev1',code:S.evCode||'HF',name:'FANIVAL Happy Family 2026',en:'FANIVAL Happy Family 2026',img:'',hide:false,ord:1})}
function delEv(id){const e=evOf(id),n=evCnt(id);if(!confirm((n?'อีเวนต์นี้มีสินค้า '+n+' ชิ้น ลบแล้วสินค้าเหล่านั้นจะย้ายไปอยู่อีเวนต์แรกของรายการ ยืนยันลบ "':'ลบอีเวนต์ "')+e.name+'" ?'))return;
 const rest=EV.filter(x=>x.id!=id);P.filter(p=>p.ev==id).forEach(p=>wp({...p,ev:rest[0]?rest[0].id:''}));db.collection('events').doc(id).delete();okSave('ลบเรียบร้อยแล้ว')}
