const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fmt=n=>'฿'+Number(n||0).toLocaleString('th-TH');
const seed=[
{id:1,name:'โปสเตอร์ A3 (ตัวอย่าง)',price:290,stock:20,type:'ready',img:'',eta:''},
{id:2,name:'อัลบั้มพรีออเดอร์ (ตัวอย่าง)',price:890,stock:50,type:'pre',img:'',eta:'ม.ค. 2027'},
{id:3,name:'พวงกุญแจอะคริลิค (ตัวอย่าง)',price:150,stock:0,type:'ready',img:'',eta:''},
{id:4,name:'ผ้าขนหนูคอนเสิร์ต (ตัวอย่าง)',price:450,stock:100,type:'pre',img:'',eta:'ก.พ. 2027'}];
let P=LS('p',seed),O=LS('o',[]),C=LS('c',[]),S=LS('s',{bank:'ธนาคาร/เลขบัญชี/ชื่อบัญชี (แก้ไขในหน้าหลังบ้าน)',qr:'',title:'dot(h)ingforyou ❣️',banner:''}),U=LS('u',[{user:'admin',pw:'1234',role:'owner',name:'เจ้าของร้าน'}]),me=LS('me',null),D=LS('d',{method:'promptpay'});
let flt='all',tab='stock',editId=null,lastId=null,amode='in',nextR='shop';
const PERM={owner:['stock','prod','ord','users','set'],staff:['stock','ord'],customer:[]};
const can=t=>!!me&&(PERM[me.role]||[]).includes(t),isAdm=()=>!!me&&(PERM[me.role]||[]).length>0;
const ph=n=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#ddd"/><text x="100" y="115" font-size="60" text-anchor="middle">🛍️</text></svg>`);
const img=p=>esc(p.img||ph());
const toast=t=>{const e=$('#toast');e.textContent=t;e.className='s';setTimeout(()=>e.className='',1600)};
const go=r=>{location.hash=r};
const prod=id=>P.find(p=>p.id==id);
const cnt=()=>C.reduce((a,l)=>a+l.qty,0);
const sum=()=>C.reduce((a,l)=>a+l.qty*(prod(l.id)?.price||0),0);
function fit(file,max,cb){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.8))};i.src=r.result};r.readAsDataURL(file)}

const skuOf=p=>p.sku||'P'+String(p.id).padStart(3,'0').slice(-4);
if(S.title==='GMM TV Shop · พรีออเดอร์'){S.title='dot(h)ingforyou ❣️';sv('s',S)}
