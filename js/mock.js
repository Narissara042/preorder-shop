// รายชื่อคู่ หลานๆ + ศิลปิน จากไฟล์ GMMTV_artist_and_mascot_list.pdf  [ชื่อหลานๆ ไทย, EN, ชื่อคู่ศิลปิน ไทย, EN]
const MASCOTS=[
['โพก้าซัง','POLCASAN','เต–นิว','TayNew'],['คิงแมน','KING MAN','คริส–สิงโต','KristSingto'],['เบบี๋','BABII','ออฟ–กัน','OffGun'],
['อะโวเชี่ยน','AVOCEAN','จิมมี่–ซี','JimmySea'],['ลูกคุณหนู','LOOK KHUNNOO','เจมีไนน์–โฟร์ท','GeminiFourth'],['เพิ่มพูน','PERMPOON','ปอนด์–ภูวินทร์','PondPhuwin'],
['มิสเตอร์แซทเทิร์นเวิลด์','MR. SATURNWORLD','เอิร์ท–มิกซ์','EarthMix'],['ยูซุมมุ','YUZU MUMU','เฟิร์ส–ข้าวตัง','FirstKhaotung'],['ใจดี','JAIDEE','จุง–ดัง','JoongDunk'],
['โทมาฟ็อกซ์','TOMAFOX','ฟอส–บุ๊ค','ForceBook'],['สำรวย','SAMRUAY','วินนี่–สตางค์','WinnySatang'],['เปาดี้','PAODY','บุ๋น–เปรม','BounPrem'],
['เมิฟเมิฟ','MUVMUV','มิลค์–เลิฟ','MilkLove'],['ลูน่า','LUNAR','น้ำตาล–ฟิล์ม','NamtanFilm'],['เอนี่','ANY','เอมี่–บอนนี่','EmiBonnie'],
['น้องนุ่ง','NONG NOOONG','ซี–คีน','SeaKeen'],['โดเมียร์','DOMIIA','เพิร์ธ–ซานต้า','PerthSanta'],['เวสลีย์','WESLEY','เอส–วิลเลี่ยม','EstWilliam'],
['จัมโม่','JUMMO','จูเนียร์–มาร์ค','JuniorMark'],['กวินซ์ลี่','GUINZLY','จอส–กวิน','JossGawin'],['โมโม่','MOMO','มาร์ค–โอม','MarkOhm'],
['เซรี่','CERI','อู๋–บูม','AouBoom'],['เร็กซ์ซ่า','REXXA','เซิร์ฟ–จาว่า','SurfJava'],['วิมมี่','VIMMY','วิว–มิ้ม','ViewMim'],
['จิวเวล','JEWEL','แจน–จิงจิง','JanJingJing'],['ปอนปอน','PONPON','อัลมอนด์–โปรเกรส','AlmondProgress']
].map((a,i)=>({id:i+1,th:a[0],en:a[1],aTh:a[2],aEn:a[3],img:'',aimg:''}));
const mi=(e,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${c}"/><text x="150" y="195" font-size="130" text-anchor="middle">${e}</text></svg>`);
// สินค้าตัวอย่าง 15 ชิ้น [ชื่อไทย, EN, id คู่, ประเภท, ราคา, สต็อก, emoji, สี]
const MOCK=[
['โปสเตอร์ A3','Poster A3',9,'ready',290,25,'🖼️','#ffd6e7'],['พวงกุญแจอะคริลิค','Acrylic Keychain',20,'ready',150,0,'🔑','#ffe8cc'],
['ตุ๊กตา 12 นิ้ว','Plush 12 inch',1,'pre',890,40,'🧸','#fff3bf'],['สติกเกอร์ไดคัท','Die-cut Sticker Set',2,'ready',120,60,'✨','#d3f9d8'],
['กระเป๋าผ้า','Tote Bag',3,'ready',350,30,'👜','#c5f6fa'],['แก้วน้ำ','Tumbler',4,'pre',490,50,'🥤','#ffec99'],
['หมอนผ้าห่ม','Blanket Pillow',5,'pre',790,35,'🛏️','#fcc2d7'],['สมุดโน้ต+ปากกา','Notebook Set',14,'ready',220,45,'📓','#e5dbff'],
['อัลบั้มพิเศษ','Special Album',19,'pre',890,80,'💿','#d0ebff'],['โฟโต้การ์ดเซ็ต','Photocard Set',22,'ready',250,70,'📸','#ffdeeb'],
['ไลท์สติ๊ก','Lightstick',6,'pre',1290,60,'💡','#e599f7'],['เสื้อยืดคอนเสิร์ต','Concert Tee',8,'pre',590,100,'👕','#a5d8ff'],
['พัดอะคริลิค','Acrylic Fan',25,'ready',180,55,'🎀','#b2f2bb'],['ผ้าขนหนูคอนเสิร์ต','Concert Towel',10,'ready',450,40,'🧣','#ffd8a8'],
['โปสการ์ดลายเซ็น','Signed Postcard',26,'pre',199,150,'💌','#fff0f6']
].map((a,i)=>({id:i+1,sku:'P'+String(i+1).padStart(3,'0'),name:a[0],en:a[1],mid:a[2],type:a[3],price:a[4],cost:Math.round(a[4]*0.6),stock:a[5],img:mi(a[6],a[7]),eta:a[3]=='pre'?'ก.พ. 2027':''}));
