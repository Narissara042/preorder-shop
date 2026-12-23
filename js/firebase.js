firebase.initializeApp(firebaseConfig);
const auth=firebase.auth(),db=firebase.firestore();
let pendName='',unsubO=null,unsubU=null,unsubC=null;
const wl=l=>{okSave();return db.collection('optlists').doc(l.id).set(l)};
const we=e=>{okSave();return db.collection('events').doc(e.id).set(e)};
const wm=m=>{okSave();return db.collection('mascots').doc(String(m.id)).set(m)};
const wp=p=>{okSave();return db.collection('products').doc(String(p.id)).set(p)},tlBase=o=>(o.tl&&o.tl.length)?[...o.tl]:[{k:'created',d:o.date||new Date().toISOString()}],
 wo=o=>{okSave();const old=(typeof O!='undefined'?O:[]).find(x=>x.id==o.id),now=new Date().toISOString();let tl=tlBase({...o,tl:o.tl||(old&&old.tl)});
 if(old){if(old.status!=o.status&&o.status)tl.push({k:'st',s:o.status,d:now});if(!old.slip&&o.slip)tl.push({k:'slip',d:now});else if(old.slip&&!o.slip)tl.push({k:'slipx',d:now})}
 return db.collection('orders').doc(o.id).set({...o,tl})};
function saveS(){okSave();const s=db.collection('settings');s.doc('shop').set({title:S.title,tag:S.tag||'',chart:S.chart||{pal:'pastel',n:6},bank:S.bank,theme:S.theme||{},evCode:S.evCode||'HF',music:S.music||{on:false,tracks:[]}});s.doc('qr').set({d:S.qr||''});s.doc('banner').set({d:S.banner||''})}
function refresh(){if(typeof render!='function'||!document.getElementById('app'))return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&$('#app').contains(a))return;render()}
db.collection('products').onSnapshot(s=>{P=s.docs.map(d=>{const p=d.data();return{...p,type:p.type||'ready'}});refresh()},console.error);
db.collection('optlists').onSnapshot(s=>{OL=s.docs.map(d=>{const l=d.data();return{...l,items:az(l.items||[],x=>x.n)}}).sort((a,b)=>(a.id=='artist'?0:a.id=='mascot'?1:2)-(b.id=='artist'?0:b.id=='mascot'?1:2));refresh()},console.error);
db.collection('events').onSnapshot(s=>{EV=s.docs.map(d=>{const e=d.data();return e.id=='ev1'&&!e.img?{...e,img:'img/events/fanival-card.jpg',poster:e.poster||'img/events/fanival-poster.jpg'}:e}).sort((a,b)=>(a.ord||0)-(b.ord||0)||String(a.id).localeCompare(String(b.id)));refresh()},console.error);
db.collection('mascots').onSnapshot(s=>{M=s.docs.map(d=>d.data()).sort((a,b)=>a.id-b.id);refresh()},console.error);
const sd=(n,f)=>db.collection('settings').doc(n).onSnapshot(s=>{if(s.exists)f(s.data());refresh()},console.error);
sd('shop',d=>{S.title=d.title||S.title;if(d.tag!==undefined)S.tag=d.tag;if(d.chart)S.chart=d.chart;S.bank=d.bank||S.bank;S.theme=d.theme||{};S.evCode=d.evCode||'HF';S.music=d.music||S.music;if(S.music&&S.music.tracks)S.music.tracks=S.music.tracks.map(x=>/mNA2Gy_0alk|lTRZX6owdf8/.test(x.u||'')?{...x,u:'https://www.youtube.com/playlist?list=PLVzEsuDYDGkw'}:x)});sd('qr',d=>{S.qr=d.d||''});sd('banner',d=>{S.banner=d.d||''});
auth.onAuthStateChanged(async u=>{
 unsubO&&unsubO();unsubU&&unsubU();unsubC&&unsubC();O=[];U=[];CU=[];if(typeof resetNotif=='function')resetNotif();
 if(!u){me=null;amode='in';return refresh()}
 const ref=db.collection('users').doc(u.uid);let s=await ref.get().catch(()=>null);
 if(!s||!s.exists){const b={email:u.email,name:pendName||u.displayName||u.email};
  try{await ref.set({...b,role:'owner'})}catch(e){await ref.set({...b,role:'customer'}).catch(()=>{})}
  s=await ref.get().catch(()=>null)}
 const d=s&&s.exists?s.data():{};
 me={user:u.uid,email:u.email,name:d.name||u.email,role:d.role||'customer',verified:u.emailVerified,phone:d.phone||'',addr:d.addr||'',handle:d.handle||'',fname:d.fname,lname:d.lname,adr:d.adr};
 const c=db.collection('orders');
 unsubO=(isAdm()?c:c.where('user','==',u.uid)).onSnapshot(q=>{O=q.docs.map(x=>x.data()).sort((a,b)=>b.date.localeCompare(a.date));if(typeof notifyNew=='function')notifyNew();refresh()},console.error);
 if(me.role=='owner')unsubU=db.collection('users').onSnapshot(q=>{U=q.docs.map(x=>({id:x.id,...x.data()}));refresh()},console.error);
 if(me.role=='owner')unsubC=db.collection('customers').onSnapshot(q=>{CU=q.docs.map(x=>({id:x.id,...x.data()}));refresh()},console.error);
 if((location.hash||'#shop')=='#login'){amode='in';const t=nextR=='checkout'?'checkout':isAdm()?'admin':'shop';nextR='shop';go(t)}else refresh()});
