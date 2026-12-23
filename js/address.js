// ===== ช่องกรอกที่อยู่แบบเลือกตามลำดับ: ประเทศ → รหัสไปรษณีย์ → จังหวัด/เขต/แขวง (dropdown) → บ้านเลขที่ → หมายเหตุ =====
const COUNTRIES=[['TH','ประเทศไทย','Thailand'],['JP','ญี่ปุ่น','Japan'],['SG','สิงคโปร์','Singapore'],['MY','มาเลเซีย','Malaysia'],['LA','ลาว','Laos'],['KH','กัมพูชา','Cambodia'],['MM','เมียนมา','Myanmar'],['VN','เวียดนาม','Vietnam'],['HK','ฮ่องกง','Hong Kong'],['TW','ไต้หวัน','Taiwan'],['CN','จีน','China'],['KR','เกาหลีใต้','South Korea'],['US','สหรัฐอเมริกา','United States'],['GB','สหราชอาณาจักร','United Kingdom'],['CA','แคนาดา','Canada'],['AU','ออสเตรเลีย','Australia'],['XX','ประเทศอื่นๆ','Other country']];
const adrBkk=p=>p=='กรุงเทพมหานคร',adrCn=c=>{const x=COUNTRIES.find(k=>k[0]==c)||COUNTRIES[0];return lang=='en'?x[2]:x[1]};
const adrTx=(t,e)=>lang=='en'?e:t;
function adrHtml(p,a){a=a||{};const c=a.c||'TH',th=c=='TH',E=(window.THA.z[a.zip]||[]),ei=E.findIndex(x=>x[1]==a.dist),bk=ei>=0&&adrBkk(THA.p[E[ei][0]]);
 const dOpt=E.length?`<option value="">${adrTx('— เลือก —','— Select —')}</option>`+E.map((x,i)=>`<option value="${i}" ${i==ei?'selected':''}>${esc(x[1])}</option>`).join(''):`<option value="">${adrTx('กรอกรหัสไปรษณีย์ก่อน','Enter postcode first')}</option>`;
 const sList=ei>=0?E[ei][2]:[],sOpt=ei>=0?`<option value="">${adrTx('— เลือก —','— Select —')}</option>`+sList.map(s=>`<option ${s==a.sub?'selected':''}>${esc(s)}</option>`).join(''):`<option value="">${adrTx('เลือกเขต/อำเภอก่อน','Select district first')}</option>`;
 return `<div class="adr" id="${p}box"><div class="adrh">${adrTx('ที่อยู่จัดส่ง','Shipping address')}</div>
 <label>${adrTx('1. ประเทศ','1. Country')}</label><select id="${p}c" onchange="adrC('${p}')">${COUNTRIES.map(k=>`<option value="${k[0]}" ${k[0]==c?'selected':''}>${esc(adrCn(k[0]))}</option>`).join('')}</select>
 <div id="${p}th" ${th?'':'hidden'}>
  <label>${adrTx('2. รหัสไปรษณีย์','2. Postcode')}</label><input id="${p}z" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="${adrTx('เช่น 10110','e.g. 10110')}" value="${esc(a.zip||'')}" oninput="adrZ('${p}')"><div id="${p}zh" class="hint"></div>
  <div class="row3 adr3"><div><label>${adrTx('จังหวัด','Province')}</label><input id="${p}p" readonly tabindex="-1" placeholder="${adrTx('(ระบบเติมให้)','(auto)')}" value="${esc(a.prov||'')}"></div>
  <div><label id="${p}dl">${bk?adrTx('3. เขต','3. District'):adrTx('3. อำเภอ / เขต','3. District')}</label><select id="${p}d" onchange="adrD('${p}')">${dOpt}</select></div>
  <div><label id="${p}sl">${bk?adrTx('4. แขวง','4. Sub-district'):adrTx('4. ตำบล / แขวง','4. Sub-district')}</label><select id="${p}s" onchange="adrP('${p}')">${sOpt}</select></div></div>
  <label>${adrTx('5. บ้านเลขที่ / หมู่บ้าน / ซอย / ถนน','5. House no. / building / street')}</label><input id="${p}l" autocomplete="address-line1" placeholder="${adrTx('เช่น 99/9 หมู่ 3 ซ.สุขุมวิท 21 ถ.สุขุมวิท','e.g. 99/9 Moo 3, Sukhumvit 21 Rd.')}" value="${esc(a.line||'')}" oninput="adrP('${p}')"></div>
 <div id="${p}ot" ${th?'hidden':''}><label>${adrTx('2. ที่อยู่ (บ้านเลขที่ ถนน เมือง รัฐ/จังหวัด)','2. Address (street, city, state/province)')}</label><textarea id="${p}f" rows="3" oninput="adrP('${p}')">${esc(a.f||'')}</textarea><label>${adrTx('3. รหัสไปรษณีย์ / ZIP','3. Postcode / ZIP')}</label><input id="${p}zo" value="${esc(a.zo||'')}" oninput="adrP('${p}')"></div>
 <label>${adrTx('6. ข้อมูลเพิ่มเติม (ไม่บังคับ)','6. Additional info (optional)')}</label><input id="${p}n" placeholder="${adrTx('เช่น จุดสังเกต / ฝากไว้กับ รปภ. / ติดต่อก่อนส่ง','e.g. landmark / leave with guard / call first')}" value="${esc(a.note||'')}" oninput="adrP('${p}')">
 <div class="adrp" id="${p}pv"></div></div>`+(setTimeout(()=>adrP(p),0),'')}
function adrC(p){const th=$('#'+p+'c').value=='TH';$('#'+p+'th').hidden=!th;$('#'+p+'ot').hidden=th;adrP(p)}
function adrZ(p){const z=$('#'+p+'z'),v=z.value=z.value.replace(/\D/g,'').slice(0,5),h=$('#'+p+'zh'),d=$('#'+p+'d'),s=$('#'+p+'s');
 const reset=m=>{$('#'+p+'p').value='';d.innerHTML=`<option value="">${m}</option>`;s.innerHTML=`<option value="">${adrTx('เลือกเขต/อำเภอก่อน','Select district first')}</option>`};
 if(v.length<5){h.className='hint';h.textContent=v?adrTx('กรอกให้ครบ 5 หลัก','Enter all 5 digits'):'';reset(adrTx('กรอกรหัสไปรษณีย์ก่อน','Enter postcode first'));return adrP(p)}
 const E=THA.z[v];if(!E){h.className='hint bad';h.textContent='✗ '+adrTx('ไม่พบรหัสไปรษณีย์นี้ กรุณาตรวจสอบอีกครั้ง','Postcode not found, please check');reset(adrTx('ไม่พบรหัสไปรษณีย์','Postcode not found'));return adrP(p)}
 h.className='hint ok';h.textContent='✓ '+adrTx('พบรหัสไปรษณีย์ — เลือกเขต/อำเภอ และแขวง/ตำบล','Postcode found — choose district and sub-district');
 d.innerHTML=(E.length>1?`<option value="">${adrTx('— เลือก —','— Select —')}</option>`:'')+E.map((x,i)=>`<option value="${i}">${esc(x[1])}</option>`).join('');adrD(p)}
function adrD(p){const E=THA.z[$('#'+p+'z').value]||[],i=$('#'+p+'d').value,s=$('#'+p+'s');
 if(i===''||!E[i]){$('#'+p+'p').value=E.length==1?THA.p[E[0][0]]:'';s.innerHTML=`<option value="">${adrTx('เลือกเขต/อำเภอก่อน','Select district first')}</option>`;return adrP(p)}
 const x=E[i],bk=adrBkk(THA.p[x[0]]);$('#'+p+'p').value=THA.p[x[0]];$('#'+p+'dl').textContent=bk?adrTx('3. เขต','3. District'):adrTx('3. อำเภอ / เขต','3. District');$('#'+p+'sl').textContent=bk?adrTx('4. แขวง','4. Sub-district'):adrTx('4. ตำบล / แขวง','4. Sub-district');
 s.innerHTML=(x[2].length>1?`<option value="">${adrTx('— เลือก —','— Select —')}</option>`:'')+x[2].map(t=>`<option>${esc(t)}</option>`).join('');adrP(p)}
// อ่านค่า + ตรวจสอบ  req=true → ต้องกรอกครบ
function adrGet(p,req){const g=i=>($('#'+p+i)||{value:''}).value.trim(),c=g('c'),note=g('n');
 if(c!='TH'){const f=g('f'),zo=g('zo'),a={c,f,zo,note};if(!f&&!zo&&req)return{ok:false,m:adrTx('กรุณากรอกที่อยู่','Please enter the address'),a};
  const cn=adrCn(c);return{ok:true,a,text:f?[f,zo,cn].filter(Boolean).join(' ')+(note?' ('+note+')':''):''}}
 const zip=g('z'),dv=g('d'),E=THA.z[zip]||[],x=E[dv],sub=g('s'),line=g('l'),a={c:'TH',zip,prov:g('p'),dist:x?x[1]:'',sub,line,note};
 if(!zip&&!line&&!dv&&!sub&&!req)return{ok:true,a:{c:'TH',zip:'',prov:'',dist:'',sub:'',line:'',note},text:''};
 const bad=m=>({ok:false,m:adrTx(m[0],m[1]),a,f:m[2]});
 if(zip.length<5)return bad(['กรอกรหัสไปรษณีย์ 5 หลัก','Enter a 5-digit postcode','z']);if(!E.length)return bad(['ไม่พบรหัสไปรษณีย์นี้','Postcode not found','z']);
 if(!x)return bad(['เลือกเขต/อำเภอ','Select a district','d']);if(!sub)return bad(['เลือกแขวง/ตำบล','Select a sub-district','s']);if(!line)return bad(['กรอกบ้านเลขที่ / ซอย / ถนน','Enter house no. / street','l']);
 const bk=adrBkk(a.prov);return{ok:true,a,text:`${line} ${bk?'แขวง':'ต.'}${sub} ${bk?'เขต':'อ.'}${a.dist} ${bk?'':'จ.'}${a.prov} ${zip}`.replace(/\s+/g,' ').trim()+(note?' ('+note+')':'')}}
// ตัวอย่างที่อยู่เต็มด้านล่างฟอร์ม
function adrP(p){const r=adrGet(p,false),e=$('#'+p+'pv');if(!e)return;e.innerHTML=r.ok&&r.text?`<span>📍 ${esc(r.text)}</span>`:'';}
const nm2=u=>{if(u.fname!==undefined||u.lname!==undefined)return[u.fname||'',u.lname||''];const s=String(u.name||'').trim();if(!s||s==u.email)return['',''];const i=s.indexOf(' ');return i<0?[s,'']:[s.slice(0,i),s.slice(i+1).trim()]};
