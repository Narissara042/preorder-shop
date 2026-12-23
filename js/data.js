const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fmt=n=>'฿'+Number(n||0).toLocaleString('th-TH');
const seed=[
{id:1,name:'โปสเตอร์ A3 (ตัวอย่าง)',price:290,stock:20,type:'ready',img:'',eta:''},
{id:2,name:'อัลบั้มพรีออเดอร์ (ตัวอย่าง)',price:890,stock:50,type:'pre',img:'',eta:'ม.ค. 2027'},
{id:3,name:'พวงกุญแจอะคริลิค (ตัวอย่าง)',price:150,stock:0,type:'ready',img:'',eta:''},
{id:4,name:'ผ้าขนหนูคอนเสิร์ต (ตัวอย่าง)',price:450,stock:100,type:'pre',img:'',eta:'ก.พ. 2027'}];
let P=[],M=[],OL=[],O=[],C=LS('c',[]),S={bank:'ธนาคาร/เลขบัญชี/ชื่อบัญชี (แก้ไขในหน้าหลังบ้าน)',qr:'',title:'dot(h)ingforyou ❣️',tag:'(Juniii working on it นะคั้บบบ)',chart:{pal:'pastel',n:6},banner:'',music:{on:true,tracks:[{t:'',u:'https://www.youtube.com/playlist?list=PLVzEsuDYDGkw'}]}},U=[],me=null,D=LS('d',{method:'promptpay'});
let flt='all',tab='dash',editId=null,lastId=null,amode='in',nextR='shop',qs='',who='',pw='';
const PAL=['#ffd6e7','#fff3bf','#ffc9de','#ffe8a3','#ffdce9','#fff0b3'];
const avt=(t,i)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="${PAL[i%PAL.length]}"/><text x="60" y="78" font-size="46" font-weight="700" text-anchor="middle" fill="#7a2b4d" font-family="sans-serif">${esc(t)}</text></svg>`);
const mN=m=>lang=='en'?m.en:m.th,aN=m=>lang=='en'?m.aEn:m.aTh,pN=p=>lang=='en'&&p.en?p.en:p.name;
const mAv=m=>m.img||avt([...(m.en||'?')][0],m.id),aAv=m=>m.aimg||avt(((m.aEn||'').match(/[A-Z]/g)||['?']).slice(0,2).join(''),m.id+1);
const mas=id=>M.find(m=>m.id==id);
const PERM={owner:['dash','ev','prod','entry','ord','pay','cust','masc','opt','users','set'],staff:['entry','prod','ord','pay'],customer:[]};
const can=t=>!!me&&(PERM[me.role]||[]).includes(t),isAdm=()=>!!me&&(PERM[me.role]||[]).length>0;
const ph=n=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#ddd"/><text x="100" y="115" font-size="60" text-anchor="middle">🛍️</text></svg>`);
const img=p=>esc(p.img||ph());
const toast=t=>{window._tt=Date.now();const e=$('#toast');e.textContent=TT(t);e.className='s';setTimeout(()=>e.className='',1600)};
const go=r=>{location.hash=r};
const prod=id=>P.find(p=>p.id==id);
const cnt=()=>C.reduce((a,l)=>a+l.qty,0);
const sum=()=>C.reduce((a,l)=>a+l.qty*(prod(l.id)?.price||0),0);
function fit(file,max,cb){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.8))};i.src=r.result};r.readAsDataURL(file)}

const skuOf=p=>p.sku||'P'+String(p.id).padStart(3,'0').slice(-4);

const okSave=(m='บันทึกเรียบร้อยแล้ว')=>{const t=Date.now();setTimeout(()=>{if((window._tt||0)<t)toast('✓ '+m)},400)};

const az=(arr,f)=>[...arr].sort((a,b)=>String(f(a)||'').localeCompare(String(f(b)||''),undefined,{sensitivity:'base',numeric:true}));

let EV=[],CU=[];
const evId=p=>p.ev||(EV[0]?EV[0].id:''),evOf=id=>EV.find(e=>e.id==id),evN=e=>e?(lang=='en'&&e.en?e.en:e.name):'',pEvN=p=>evN(evOf(evId(p))),
 oEv=o=>o.ev||(EV.find(e=>o.id&&String(o.id).startsWith(e.code))||{}).id||'',evCnt=id=>P.filter(p=>evId(p)==id).length;
