// ===== ช่องกรอกที่อยู่แบบเลือกตามลำดับ: ประเทศ → รหัสไปรษณีย์ → จังหวัด/เขต/แขวง (dropdown) → บ้านเลขที่ → หมายเหตุ =====
const COUNTRIES=[['TH','ไทย','Thailand'],['JP','ญี่ปุ่น','Japan'],['SG','สิงคโปร์','Singapore'],['MY','มาเลเซีย','Malaysia'],['LA','ลาว','Laos'],['KH','กัมพูชา','Cambodia'],['MM','เมียนมา','Myanmar'],['VN','เวียดนาม','Vietnam'],['HK','ฮ่องกง','Hong Kong'],['TW','ไต้หวัน','Taiwan'],['CN','จีน','China'],['KR','เกาหลีใต้','South Korea'],['US','สหรัฐอเมริกา','United States'],['GB','สหราชอาณาจักร','United Kingdom'],['CA','แคนาดา','Canada'],['AU','ออสเตรเลีย','Australia'],['XX','อื่นๆ','Other']];
const adrBkk=p=>p=='กรุงเทพมหานคร',adrCn=c=>{const x=COUNTRIES.find(k=>k[0]==c)||COUNTRIES[0];return lang=='en'?x[2]:x[1]};
const adrTx=(t,e)=>lang=='en'?e:t,adrTh=(a,b)=>a.localeCompare(b,'th');
function adrIdx(){if(adrIdx.d)return adrIdx.d;const I=THA.p.map(()=>({}));for(const z in THA.z)THA.z[z].forEach(([pi,am,ts])=>{const A=I[pi][am]=I[pi][am]||{};ts.forEach(t=>{(A[t]=A[t]||[]).push(z)})});return adrIdx.d=I}
// รายการ dropdown: ถ้ากรอกรหัสไปรษณีย์ที่ถูกต้องแล้ว จะแสดงเฉพาะเขต/แขวงของรหัสนั้น
const adrDs=(pi,zip)=>{if(pi===''||pi==null)return[];const E=(THA.z[zip]||[]).filter(e=>e[0]==pi);return E.length?E.map(e=>e[1]):Object.keys(adrIdx()[pi]).sort(adrTh)},
 adrSs=(pi,am,zip)=>{if(pi===''||pi==null||!am)return[];const E=(THA.z[zip]||[]).find(e=>e[0]==pi&&e[1]==am);return E?E[2]:Object.keys(adrIdx()[pi][am]||{}).sort(adrTh)};
const adrOpts=(L,sel,ph)=>`<option value="">${ph}</option>`+L.map(x=>`<option ${x==sel?'selected':''}>${esc(x)}</option>`).join('');
const adrSel=ph=>adrTx('— เลือก —','— Select —');
function adrHtml(p,a){a=a||{};const c=a.c||'TH',th=c=='TH',pi=Math.max(-1,THA.p.indexOf(a.prov)),pv=pi>=0?String(pi):'',bk=pi>=0&&adrBkk(a.prov);
 const ds=adrDs(pv,a.zip),ss=adrSs(pv,a.dist,a.zip);
 return `<div class="adr" id="${p}box"><div class="adrh">${adrTx('ที่อยู่จัดส่ง','Shipping address')}</div>
 <label>${adrTx('ประเทศ','Country')}</label><select id="${p}c" onchange="adrC('${p}')">${COUNTRIES.map(k=>`<option value="${k[0]}" ${k[0]==c?'selected':''}>${esc(adrCn(k[0]))}</option>`).join('')}</select>
 <div id="${p}th" ${th?'':'hidden'}>
  <div class="row3 adr3"><div><label>${adrTx('จังหวัด','Province')}</label><select id="${p}p" onchange="adrPv('${p}')"><option value="">${adrSel()}</option>${THA.p.map((n,i)=>`<option value="${i}" ${i==pi?'selected':''}>${esc(n)}</option>`).join('')}</select></div>
  <div><label id="${p}dl">${bk?adrTx('เขต','District'):adrTx('อำเภอ / เขต','District')}</label><select id="${p}d" onchange="adrD('${p}')">${pv===''?`<option value="">${adrTx('เลือกจังหวัดก่อน','Select province first')}</option>`:adrOpts(ds,a.dist,adrSel())}</select></div>
  <div><label id="${p}sl">${bk?adrTx('แขวง','Sub-district'):adrTx('ตำบล / แขวง','Sub-district')}</label><select id="${p}s" onchange="adrS('${p}')">${!a.dist?`<option value="">${adrTx('เลือกเขต/อำเภอก่อน','Select district first')}</option>`:adrOpts(ss,a.sub,adrSel())}</select></div></div>
  <label>${adrTx('รหัสไปรษณีย์ (ระบบเติมให้ หรือพิมพ์เองก็ได้)','Postcode (auto-filled, or type it)')}</label><input id="${p}z" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="${adrTx('เช่น 10110','e.g. 10110')}" value="${esc(a.zip||'')}" oninput="adrZ('${p}')"><div id="${p}zh" class="hint"></div>
  <label>${adrTx('บ้านเลขที่ / หมู่บ้าน / ซอย / ถนน','House no. / building / street')}</label><input id="${p}l" autocomplete="address-line1" placeholder="${adrTx('เช่น 99/9 หมู่ 3 ซ.สุขุมวิท 21 ถ.สุขุมวิท','e.g. 99/9 Moo 3, Sukhumvit 21 Rd.')}" value="${esc(a.line||'')}" oninput="adrP('${p}')"></div>
 <div id="${p}ot" ${th?'hidden':''}><label>${adrTx('ที่อยู่ (บ้านเลขที่ ถนน เมือง รัฐ/จังหวัด)','Address (street, city, state/province)')}</label><textarea id="${p}f" rows="3" oninput="adrP('${p}')">${esc(a.f||'')}</textarea><label>${adrTx('รหัสไปรษณีย์ / ZIP','Postcode / ZIP')}</label><input id="${p}zo" value="${esc(a.zo||'')}" oninput="adrP('${p}')"></div>
 <label>${adrTx('ข้อมูลเพิ่มเติม (ไม่บังคับ)','Additional info (optional)')}</label><input id="${p}n" placeholder="${adrTx('เช่น จุดสังเกต / ฝากไว้กับ รปภ. / ติดต่อก่อนส่ง','e.g. landmark / leave with guard / call first')}" value="${esc(a.note||'')}" oninput="adrP('${p}')">
 <div class="adrp" id="${p}pv"></div></div>`+(setTimeout(()=>{adrP(p);const z=$('#'+p+'z');z&&z.value.length==5&&adrZh(p)},0),'')}
function adrC(p){const th=$('#'+p+'c').value=='TH';$('#'+p+'th').hidden=!th;$('#'+p+'ot').hidden=th;adrP(p)}
const adrLbl=(p,pv)=>{const bk=pv!==''&&adrBkk(THA.p[pv]);$('#'+p+'dl').textContent=bk?adrTx('เขต','District'):adrTx('อำเภอ / เขต','District');$('#'+p+'sl').textContent=bk?adrTx('แขวง','Sub-district'):adrTx('ตำบล / แขวง','Sub-district')};
function adrZh(p){const v=$('#'+p+'z').value,h=$('#'+p+'zh');if(v.length<5){h.className='hint';h.textContent=v?adrTx('กรอกให้ครบ 5 หลัก','Enter all 5 digits'):'';return}
 if(!THA.z[v]){h.className='hint bad';h.textContent='✗ '+adrTx('ไม่พบรหัสไปรษณีย์นี้ กรุณาตรวจสอบอีกครั้ง','Postcode not found, please check');return}
 const pv=$('#'+p+'p').value,d=$('#'+p+'d').value,s=$('#'+p+'s').value,ok=pv===''||THA.z[v].some(e=>e[0]==pv&&(!d||e[1]==d)&&(!s||e[2].includes(s)));
 h.className='hint '+(ok?'ok':'bad');h.textContent=ok?'✓ '+adrTx('รหัสไปรษณีย์ถูกต้อง','Postcode OK'):'✗ '+adrTx('รหัสไปรษณีย์ไม่ตรงกับพื้นที่ที่เลือก','Postcode does not match the selected area')}
// เลือกจังหวัด → เติมรายการเขต/อำเภอทั้งจังหวัด
function adrPv(p){const pv=$('#'+p+'p').value,z=$('#'+p+'z');if(pv!==''&&z.value&&!(THA.z[z.value]||[]).some(e=>e[0]==pv))z.value='';
 const ds=adrDs(pv,z.value);$('#'+p+'d').innerHTML=pv===''?`<option value="">${adrTx('เลือกจังหวัดก่อน','Select province first')}</option>`:adrOpts(ds,ds.length==1?ds[0]:'',adrSel());adrLbl(p,pv);adrD(p)}
function adrD(p){const pv=$('#'+p+'p').value,d=$('#'+p+'d').value,z=$('#'+p+'z');if(d&&z.value&&!(THA.z[z.value]||[]).some(e=>e[0]==pv&&e[1]==d))z.value='';
 const ss=adrSs(pv,d,z.value);$('#'+p+'s').innerHTML=!d?`<option value="">${adrTx('เลือกเขต/อำเภอก่อน','Select district first')}</option>`:adrOpts(ss,ss.length==1?ss[0]:'',adrSel());adrS(p)}
// เลือกแขวง/ตำบล → เติมรหัสไปรษณีย์ให้อัตโนมัติ
function adrS(p){const pv=$('#'+p+'p').value,d=$('#'+p+'d').value,s=$('#'+p+'s').value,z=$('#'+p+'z');
 if(s){const Z=((adrIdx()[pv]||{})[d]||{})[s]||[];if(Z.length&&!Z.includes(z.value))z.value=Z[0]}adrZh(p);adrP(p)}
// พิมพ์รหัสไปรษณีย์ → เติมจังหวัด / เขต / แขวง ให้ถ้าไม่กำกวม
function adrZ(p){const z=$('#'+p+'z'),v=z.value=z.value.replace(/\D/g,'').slice(0,5),E=THA.z[v];
 if(v.length==5&&E){const ps=[...new Set(E.map(e=>e[0]))],P=$('#'+p+'p');if(ps.length==1&&P.value!=ps[0]){P.value=ps[0];}
  const pv=P.value;if(pv!==''){const ds=adrDs(pv,v),Dd=$('#'+p+'d'),cur=Dd.value;$('#'+p+'d').innerHTML=adrOpts(ds,ds.includes(cur)?cur:(ds.length==1?ds[0]:''),adrSel());adrLbl(p,pv);const d=Dd.value,ss=adrSs(pv,d,v),S=$('#'+p+'s'),sc=S.value;S.innerHTML=!d?`<option value="">${adrTx('เลือกเขต/อำเภอก่อน','Select district first')}</option>`:adrOpts(ss,ss.includes(sc)?sc:(ss.length==1?ss[0]:''),adrSel())}}
 adrZh(p);adrP(p)}
// อ่านค่า + ตรวจสอบ  req=true → ต้องกรอกครบ
function adrGet(p,req){const g=i=>($('#'+p+i)||{value:''}).value.trim(),c=g('c'),note=g('n');
 if(c!='TH'){const f=g('f'),zo=g('zo'),a={c,f,zo,note};if(!f&&!zo&&req)return{ok:false,m:adrTx('กรุณากรอกที่อยู่','Please enter the address'),a,f:'f'};
  const cn=adrCn(c);return{ok:true,a,text:f?[f,zo,cn].filter(Boolean).join(' ')+(note?' ('+note+')':''):''}}
 const pv=g('p'),prov=pv!==''?THA.p[pv]:'',dist=g('d'),sub=g('s'),zip=g('z'),line=g('l'),a={c:'TH',zip,prov,dist,sub,line,note};
 if(!pv&&!dist&&!sub&&!zip&&!line&&!req)return{ok:true,a,text:''};
 const bad=(m,e,f)=>({ok:false,m:adrTx(m,e),a,f});
 if(pv==='')return bad('เลือกจังหวัด','Select a province','p');if(!dist)return bad('เลือกเขต/อำเภอ','Select a district','d');if(!sub)return bad('เลือกแขวง/ตำบล','Select a sub-district','s');
 if(zip.length<5)return bad('กรอกรหัสไปรษณีย์ 5 หลัก','Enter a 5-digit postcode','z');if(!THA.z[zip])return bad('ไม่พบรหัสไปรษณีย์นี้','Postcode not found','z');
 if(!THA.z[zip].some(e=>e[0]==pv&&e[1]==dist&&e[2].includes(sub)))return bad('รหัสไปรษณีย์ไม่ตรงกับพื้นที่ที่เลือก','Postcode does not match the selected area','z');
 if(!line)return bad('กรอกบ้านเลขที่ / ซอย / ถนน','Enter house no. / street','l');
 const bk=adrBkk(prov);return{ok:true,a,text:`${line} ${bk?'แขวง':'ต.'}${sub} ${bk?'เขต':'อ.'}${dist} ${bk?'':'จ.'}${prov} ${zip}`.replace(/\s+/g,' ').trim()+(note?' ('+note+')':'')}}
function adrP(p){const r=adrGet(p,false),e=$('#'+p+'pv');if(!e)return;e.innerHTML=r.ok&&r.text?`<span>📍 ${esc(r.text)}</span>`:''}
const nm2=u=>{if(u.fname!==undefined||u.lname!==undefined)return[u.fname||'',u.lname||''];const s=String(u.name||'').trim();if(!s||s==u.email)return['',''];const i=s.indexOf(' ');return i<0?[s,'']:[s.slice(0,i),s.slice(i+1).trim()]};
