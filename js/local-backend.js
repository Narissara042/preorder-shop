// โหมดทดลอง: จำลอง Firebase ด้วย localStorage ข้อมูลอยู่ในเบราว์เซอร์เครื่องนี้เท่านั้น
window.LOCAL=true;window.firebaseConfig={};
(()=>{const K='fs3:',OWNER='techa.narissara@gmail.com',J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const rd=c=>J(K+c,{}),wr=(c,o)=>localStorage.setItem(K+c,JSON.stringify(o)),subs=[],notify=()=>subs.forEach(f=>f());
const SEEDP=typeof ITEMS!='undefined'?ITEMS:(typeof MOCK!='undefined'?MOCK:[]);if(localStorage.getItem(K+'products')===null)wr('products',Object.fromEntries(SEEDP.map(p=>[p.id,p])));
if(typeof OPTLISTS!='undefined'&&localStorage.getItem(K+'optlists')===null)wr('optlists',Object.fromEntries(OPTLISTS.map(l=>[l.id,l])));
if(localStorage.getItem(K+'events')===null)wr('events',{ev1:{id:'ev1',code:'HF',name:'FANIVAL Happy Family 2026',en:'FANIVAL Happy Family 2026',img:'img/events/fanival-card.jpg',poster:'img/events/fanival-poster.jpg',hide:false,ord:1}});
if(typeof MASCOTS!='undefined'&&localStorage.getItem(K+'mascots')===null)wr('mascots',Object.fromEntries(MASCOTS.map(m=>[m.id,m])));
{const p=rd('products');let ch=0;for(const k in p)if(p[k].cost===undefined&&typeof MOCK!='undefined'){const m=MOCK.find(x=>x.id==p[k].id);if(m){p[k].cost=m.cost;ch=1}}if(ch)wr('products',p)}
const apply=(old,d)=>{const o={...old};for(const k in d)o[k]=d[k]&&d[k].__inc!==undefined?(old[k]||0)+d[k].__inc:d[k];return o};
const listen=h=>{subs.push(h);setTimeout(h,0);return()=>{const i=subs.indexOf(h);i>=0&&subs.splice(i,1)}};
const ref=(c,id)=>({
 get:async()=>{const v=rd(c)[id];return{exists:!!v,data:()=>v}},
 set:async d=>{if(c=='users'&&d.role=='owner'&&d.email!=OWNER&&d.email!='admin')throw Error('denied');const o=rd(c);o[id]=apply({},d);wr(c,o);notify()},
 update:async d=>{const o=rd(c);if(!o[id])throw Error('not found');if(c=='users'&&d.role=='owner'&&o[id].email!=OWNER&&o[id].email!='admin')throw Error('denied');o[id]=apply(o[id],d);wr(c,o);notify()},
 delete:async()=>{const o=rd(c);delete o[id];wr(c,o);notify()},
 onSnapshot:f=>listen(()=>{const v=rd(c)[id];f({exists:!!v,data:()=>v})})});
const col=(c,flt)=>({doc:id=>ref(c,id),where:(f,_,v)=>col(c,x=>x[f]==v),
 onSnapshot:f=>listen(()=>f({docs:Object.entries(rd(c)).filter(([i,x])=>!flt||flt(x)).map(([i,x])=>({id:i,data:()=>x}))}))});
const batch=()=>{const q=[];return{set:(r,d)=>q.push(()=>r.set(d)),update:(r,d)=>q.push(()=>r.update(d)),commit:async()=>{for(const f of q)await f()}}};
const accts=()=>J('fs:acct',{}),mk=a=>({uid:a.uid,email:a.email,displayName:'',emailVerified:true,reload:async()=>{},getIdToken:async()=>'',sendEmailVerification:async()=>{}});
{const a=accts();a.admin={uid:'u-admin',email:'admin',pw:'1234'};localStorage.setItem('fs:acct',JSON.stringify(a))}
let cur=null;const lis=[],sid=localStorage.getItem('fs:sid'),f0=Object.values(accts()).find(a=>a.uid==sid);if(f0)cur=mk(f0);
const setCur=u=>{cur=u;localStorage.setItem('fs:sid',u?u.uid:'');lis.forEach(f=>f(cur))};
const auth={get currentUser(){return cur},onAuthStateChanged:f=>{lis.push(f);setTimeout(()=>f(cur),0)},
 createUserWithEmailAndPassword:async(e,p)=>{e=e.toLowerCase();const a=accts();if(a[e])throw{code:'auth/email-already-in-use'};if(p.length<6)throw{code:'auth/weak-password'};
  a[e]={uid:'u'+Date.now(),email:e,pw:p};localStorage.setItem('fs:acct',JSON.stringify(a));const u=mk(a[e]);setCur(u);return{user:u}},
 signInWithEmailAndPassword:async(e,p)=>{const a=accts()[e.toLowerCase()];if(!a||a.pw!=p)throw{code:'auth/invalid-credential'};setCur(mk(a))},
 signInWithPopup:async()=>{throw{code:'local'}},signOut:async()=>setCur(null)};
addEventListener('storage',e=>{if(e.key&&e.key.startsWith(K))notify()});
window.firebase={initializeApp(){},auth:Object.assign(()=>auth,{GoogleAuthProvider:function(){}}),firestore:Object.assign(()=>({collection:c=>col(c),batch}),{FieldValue:{increment:n=>({__inc:n})}})};
})();
