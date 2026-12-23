// ===== ช่องกรอกที่อยู่แบบเลือกตามลำดับ: ประเทศ → รหัสไปรษณีย์ → จังหวัด/เขต/แขวง (dropdown) → บ้านเลขที่ → หมายเหตุ =====
const COUNTRIES=[['TH','ไทย','Thailand'],['JP','ญี่ปุ่น','Japan'],['SG','สิงคโปร์','Singapore'],['MY','มาเลเซีย','Malaysia'],['LA','ลาว','Laos'],['KH','กัมพูชา','Cambodia'],['MM','เมียนมา','Myanmar'],['VN','เวียดนาม','Vietnam'],['HK','ฮ่องกง','Hong Kong'],['TW','ไต้หวัน','Taiwan'],['CN','จีน','China'],['KR','เกาหลีใต้','South Korea'],['US','สหรัฐอเมริกา','United States'],['GB','สหราชอาณาจักร','United Kingdom'],['CA','แคนาดา','Canada'],['AU','ออสเตรเลีย','Australia'],['XX','อื่นๆ','Other']];
const adrBkk=p=>p=='กรุงเทพมหานคร',adrCn=c=>{const x=COUNTRIES.find(k=>k[0]==c)||COUNTRIES[0];return lang=='en'?x[2]:x[1]};
const adrTx=(t,e)=>lang=='en'?e:t,adrSel=()=>adrTx('— เลือก —','— Select —');
// ชื่อที่แสดงตามภาษา (ค่าที่เก็บเป็นภาษาไทยเสมอ)
const lP=i=>lang=='en'?THA.pe[i]:THA.p[i],lD=(i,am)=>lang=='en'?(THA.de[i+'|'+am]||am):am,lS=(i,am,t)=>lang=='en'?(THA.se[i+'|'+am+'|'+t]||t):t;
// กรอกรหัสไปรษณีย์ก่อน → ระบบหาจังหวัด/เขต/แขวง ที่ตรงกับรหัสนั้นให้เลือก
function adrLists(zip,pv,dist){const E=THA.z[zip];if(!E)return null;const ps=[...new Set(E.map(e=>e[0]))];if(pv===''||!ps.includes(+pv))pv=ps.length==1?String(ps[0]):'';
 const Ep=pv===''?[]:E.filter(e=>e[0]==pv),ds=Ep.map(e=>e[1]);if(!ds.includes(dist))dist=ds.length==1?ds[0]:'';const en=Ep.find(e=>e[1]==dist);return{ps,pv,ds,dist,ss:en?en[2]:[]}}
function adrSelects(zip,pv,dist,sub){const L=adrLists(zip,pv,dist),w=t=>`<option value="">${t}</option>`;
 if(!L)return{off:true,bk:false,P:w(adrTx('กรอกรหัสไปรษณีย์ก่อน','Enter postcode first')),D:w('—'),S:w('—')};
 const sub2=L.ss.includes(sub)?sub:(L.ss.length==1?L.ss[0]:''),bk=L.pv!==''&&adrBkk(THA.p[L.pv]);
 return{off:false,bk,pOne:L.ps.length==1,
  P:(L.ps.length>1?w(adrSel()):'')+L.ps.map(i=>`<option value="${i}" ${String(i)==L.pv?'selected':''}>${esc(lP(i))}</option>`).join(''),
  D:L.pv===''?w(adrTx('เลือกจังหวัดก่อน','Select province first')):(L.ds.length>1?w(adrSel()):'')+L.ds.map(a=>`<option value="${esc(a)}" ${a==L.dist?'selected':''}>${esc(lD(L.pv,a))}</option>`).join(''),
  S:L.dist===''?w(adrTx('เลือกเขต/อำเภอก่อน','Select district first')):(L.ss.length>1?w(adrSel()):'')+L.ss.map(t=>`<option value="${esc(t)}" ${t==sub2?'selected':''}>${esc(lS(L.pv,L.dist,t))}</option>`).join('')}}
const adrDl=bk=>bk?adrTx('เขต','District'):adrTx('อำเภอ / เขต','District'),adrSl=bk=>bk?adrTx('แขวง','Sub-district'):adrTx('ตำบล / แขวง','Sub-district');
function adrHtml(p,a){a=(window._ad&&window._ad[p])||a||{};const c=a.c||'TH',th=c=='TH',pi=THA.p.indexOf(a.prov),X=adrSelects(a.zip||'',pi>=0?String(pi):'',a.dist||'',a.sub||'');
 return `<div class="adr" id="${p}box"><div class="adrh">${adrTx('ที่อยู่จัดส่ง','Shipping address')}</div>
 <label>${adrTx('ประเทศ','Country')}</label><select id="${p}c" onchange="adrC('${p}')">${COUNTRIES.map(k=>`<option value="${k[0]}" ${k[0]==c?'selected':''}>${esc(adrCn(k[0]))}</option>`).join('')}</select>
 <div id="${p}th" ${th?'':'hidden'}>
  <label>${adrTx('รหัสไปรษณีย์ (กรอกก่อน เพื่อให้ระบบหาเขต/แขวงให้)','Postcode (enter first — we will find the area)')}</label><input id="${p}z" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="${adrTx('เช่น 10110','e.g. 10110')}" value="${esc(a.zip||'')}" oninput="adrZ('${p}')"><div id="${p}zh" class="hint"></div>
  <div class="row3 adr3"><div><label>${adrTx('จังหวัด','Province')}</label><select id="${p}p" onchange="adrPv('${p}')" ${X.off||X.pOne?'disabled':''}>${X.P}</select></div>
  <div><label id="${p}dl">${adrDl(X.bk)}</label><select id="${p}d" onchange="adrD('${p}')" ${X.off?'disabled':''}>${X.D}</select></div>
  <div><label id="${p}sl">${adrSl(X.bk)}</label><select id="${p}s" onchange="adrP('${p}')" ${X.off?'disabled':''}>${X.S}</select></div></div>
  <label>${adrTx('บ้านเลขที่ / หมู่บ้าน / ซอย / ถนน','House no. / building / street')}</label><input id="${p}l" autocomplete="address-line1" placeholder="${adrTx('เช่น 99/9 หมู่ 3 ซ.สุขุมวิท 21 ถ.สุขุมวิท','e.g. 99/9 Moo 3, Sukhumvit 21 Rd.')}" value="${esc(a.line||'')}" oninput="adrP('${p}')"></div>
 <div id="${p}ot" ${th?'hidden':''}><label>${adrTx('ที่อยู่ (บ้านเลขที่ ถนน เมือง รัฐ/จังหวัด)','Address (street, city, state/province)')}</label><textarea id="${p}f" rows="3" oninput="adrP('${p}')">${esc(a.f||'')}</textarea><label>${adrTx('รหัสไปรษณีย์ / ZIP','Postcode / ZIP')}</label><input id="${p}zo" value="${esc(a.zo||'')}" oninput="adrP('${p}')"></div>
 <label>${adrTx('ข้อมูลเพิ่มเติม (ไม่บังคับ)','Additional info (optional)')}</label><input id="${p}n" placeholder="${adrTx('เช่น จุดสังเกต / ฝากไว้กับ รปภ. / ติดต่อก่อนส่ง','e.g. landmark / leave with guard / call first')}" value="${esc(a.note||'')}" oninput="adrP('${p}')">
 <div class="adrp" id="${p}pv"></div></div>`+(setTimeout(()=>{adrP(p);adrZh(p)},0),'')}
function adrC(p){const th=$('#'+p+'c').value=='TH';$('#'+p+'th').hidden=!th;$('#'+p+'ot').hidden=th;adrP(p)}
function adrZh(p){const z=$('#'+p+'z');if(!z)return;const v=z.value,h=$('#'+p+'zh');if(v.length<5){h.className='hint';h.textContent=v?adrTx('กรอกให้ครบ 5 หลัก','Enter all 5 digits'):'';return}
 if(!THA.z[v]){h.className='hint bad';h.textContent='✗ '+adrTx('ไม่พบรหัสไปรษณีย์นี้ กรุณาตรวจสอบอีกครั้ง','Postcode not found, please check');return}
 h.className='hint ok';h.textContent='✓ '+adrTx('พบรหัสไปรษณีย์ — เลือกเขต/อำเภอ และแขวง/ตำบล','Postcode found — choose district and sub-district')}
function adrRefresh(p){const X=adrSelects($('#'+p+'z').value,$('#'+p+'p').value,$('#'+p+'d').value,$('#'+p+'s').value),P=$('#'+p+'p'),D=$('#'+p+'d'),S=$('#'+p+'s');
 P.innerHTML=X.P;D.innerHTML=X.D;S.innerHTML=X.S;P.disabled=X.off||!!X.pOne;D.disabled=D.disabled=X.off;S.disabled=X.off;$('#'+p+'dl').textContent=adrDl(X.bk);$('#'+p+'sl').textContent=adrSl(X.bk);adrZh(p);adrP(p)}
function adrZ(p){const z=$('#'+p+'z');z.value=z.value.replace(/\D/g,'').slice(0,5);adrRefresh(p)}
const adrPv=p=>{$('#'+p+'d').value='';adrRefresh(p)},adrD=p=>{$('#'+p+'s').value='';adrRefresh(p)};
// อ่านค่า + ตรวจสอบ  req=true → ต้องกรอกครบ
function adrGet(p,req){const g=i=>($('#'+p+i)||{value:''}).value.trim(),c=g('c'),note=g('n');
 if(c!='TH'){const f=g('f'),zo=g('zo'),a={c,f,zo,note};if(!f&&!zo&&req)return{ok:false,m:adrTx('กรุณากรอกที่อยู่','Please enter the address'),a,f:'f'};
  const cn=adrCn(c),t=f?[f,zo,cn].filter(Boolean).join(' ')+(note?' ('+note+')':''):'';return{ok:true,a,text:t,view:t}}
 const pv=g('p'),prov=pv!==''?THA.p[pv]:'',dist=g('d'),sub=g('s'),zip=g('z'),line=g('l'),a={c:'TH',zip,prov,dist,sub,line,note};
 if(!pv&&!dist&&!sub&&!zip&&!line&&!req)return{ok:true,a,text:'',view:''};
 const bad=(m,e,f)=>({ok:false,m:adrTx(m,e),a,f});
 if(zip.length<5)return bad('กรอกรหัสไปรษณีย์ 5 หลัก','Enter a 5-digit postcode','z');if(!THA.z[zip])return bad('ไม่พบรหัสไปรษณีย์นี้','Postcode not found','z');
 if(pv==='')return bad('เลือกจังหวัด','Select a province','p');if(!dist)return bad('เลือกเขต/อำเภอ','Select a district','d');if(!sub)return bad('เลือกแขวง/ตำบล','Select a sub-district','s');
 if(!line)return bad('กรอกบ้านเลขที่ / ซอย / ถนน','Enter house no. / street','l');
 const bk=adrBkk(prov),n=note?' ('+note+')':'';
 return{ok:true,a,text:`${line} ${bk?'แขวง':'ต.'}${sub} ${bk?'เขต':'อ.'}${dist} ${bk?'':'จ.'}${prov} ${zip}`.replace(/\s+/g,' ').trim()+n,
  view:lang=='en'?`${line}, ${lS(pv,dist,sub)}, ${lD(pv,dist)}, ${lP(pv)} ${zip}${n}`:`${line} ${bk?'แขวง':'ต.'}${sub} ${bk?'เขต':'อ.'}${dist} ${bk?'':'จ.'}${prov} ${zip}`.replace(/\s+/g,' ').trim()+n}}
function adrP(p){const r=adrGet(p,false),e=$('#'+p+'pv');if(!e)return;(window._ad=window._ad||{})[p]=r.a;e.innerHTML=r.ok&&r.view?`<span>📍 ${esc(r.view)}</span>`:''}
const nm2=u=>{if(u.fname!==undefined||u.lname!==undefined)return[u.fname||'',u.lname||''];const s=String(u.name||'').trim();if(!s||s==u.email)return['',''];const i=s.indexOf(' ');return i<0?[s,'']:[s.slice(0,i),s.slice(i+1).trim()]};
function adrFmt(a){if(!a)return'';if(a.c&&a.c!='TH')return[a.f,a.zo,adrCn(a.c)].filter(Boolean).join(' ')+(a.note?' ('+a.note+')':'');const pv=THA.p.indexOf(a.prov);if(pv<0)return'';const bk=adrBkk(a.prov),n=a.note?' ('+a.note+')':'';
 return lang=='en'?`${a.line}, ${lS(pv,a.dist,a.sub)}, ${lD(pv,a.dist)}, ${lP(pv)} ${a.zip}${n}`:(`${a.line} ${bk?'แขวง':'ต.'}${a.sub} ${bk?'เขต':'อ.'}${a.dist} ${bk?'':'จ.'}${a.prov} ${a.zip}`.replace(/\s+/g,' ').trim()+n)}
