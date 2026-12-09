// สินค้าตัวอย่าง 15 ชิ้น (ชื่อมาสคอต/ศิลปินเป็นชื่อสมมติ แก้ได้ในหลังบ้าน)
const mi=(e,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${c}"/><text x="150" y="195" font-size="130" text-anchor="middle">${e}</text></svg>`);
const MOCK=[
['โปสเตอร์ A3 ข้าวปั้น (Poster)','mascot','ข้าวปั้น Khaopan','ready',290,25,'🖼️','#ffd6e7'],
['พวงกุญแจอะคริลิค ข้าวปั้น (Keychain)','mascot','ข้าวปั้น Khaopan','ready',150,0,'🔑','#ffe8cc'],
['ตุ๊กตาข้าวปั้น 12 นิ้ว (Plush)','mascot','ข้าวปั้น Khaopan','pre',890,40,'🧸','#fff3bf'],
['สติกเกอร์ไดคัท ส้มโอ (Sticker Set)','mascot','ส้มโอ Somo','ready',120,60,'✨','#d3f9d8'],
['กระเป๋าผ้า ส้มโอ (Tote Bag)','mascot','ส้มโอ Somo','ready',350,30,'👜','#c5f6fa'],
['แก้วน้ำ มะม่วง (Tumbler)','mascot','มะม่วง Mamuang','pre',490,50,'🥤','#ffec99'],
['หมอนผ้าห่ม มะม่วง (Blanket Pillow)','mascot','มะม่วง Mamuang','pre',790,35,'🛏️','#fcc2d7'],
['สมุดโน้ต+ปากกา ข้าวปั้น (Notebook Set)','mascot','ข้าวปั้น Khaopan','ready',220,45,'📓','#e5dbff'],
['อัลบั้มพิเศษ นนท์ (Special Album)','artist','นนท์ Non','pre',890,80,'💿','#d0ebff'],
['โฟโต้การ์ดเซ็ต ฟ้าใส (Photocard Set)','artist','ฟ้าใส Fasai','ready',250,70,'📸','#ffdeeb'],
['ไลท์สติ๊ก Star Duo (Lightstick)','artist','Star Duo','pre',1290,60,'💡','#e599f7'],
['เสื้อยืดคอนเสิร์ต Star Duo (Concert Tee)','artist','Star Duo','pre',590,100,'👕','#a5d8ff'],
['พัดอะคริลิค นนท์ (Acrylic Fan)','artist','นนท์ Non','ready',180,55,'🎀','#b2f2bb'],
['ผ้าขนหนูคอนเสิร์ต ฟ้าใส (Concert Towel)','artist','ฟ้าใส Fasai','ready',450,40,'🧣','#ffd8a8'],
['โปสการ์ดลายเซ็น Star Duo (Signed Postcard)','artist','Star Duo','pre',199,150,'💌','#fff0f6']
].map((a,i)=>({id:i+1,sku:'P'+String(i+1).padStart(3,'0'),name:a[0],cat:a[1],who:a[2],type:a[3],price:a[4],stock:a[5],img:mi(a[6],a[7]),eta:a[3]=='pre'?'ก.พ. 2027':''}));
