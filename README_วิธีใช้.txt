วิธีนำขึ้น GitHub Pages (ทำครั้งเดียว)
1. สมัคร/เข้าสู่ระบบ github.com แล้วกด New repository ตั้งชื่อเช่น ems-pk6 (ถ้าไม่ต้องการให้ค้นหาเจอ ตั้งชื่อยาก ๆ) เลือก Public แล้วกด Create
2. แตกไฟล์ ZIP นี้ แล้วเข้า repo กด Add file > Upload files ลากไฟล์และโฟลเดอร์ทั้งหมด (index.html, manifest.webmanifest, sw.js, .nojekyll, โฟลเดอร์ lib และ icons) ลงไป กด Commit changes
3. ไปที่ Settings > Pages > Source เลือก Deploy from a branch > Branch: main > โฟลเดอร์ / (root) > Save รอ 1-2 นาที จะได้ลิงก์ https://ชื่อผู้ใช้.github.io/ems-pk6/

ติดตั้งเป็นแอป
- Android: เปิดลิงก์ใน Chrome > เมนูสามจุด > ติดตั้งแอป (หรือ เพิ่มไปยังหน้าจอหลัก)
- Windows: เปิดลิงก์ใน Edge หรือ Chrome > กดไอคอนติดตั้งที่ขวาของแถบที่อยู่ (หรือเมนู > Apps > Install this site as an app)

อัปเดตทุกเช้า: นำไฟล์ index.html ใหม่ที่ได้ไปอัปโหลดทับใน repo (Add file > Upload files > Commit) ไฟล์อื่นไม่ต้องอัปโหลดซ้ำ แอปจะดึงข้อมูลใหม่เองเมื่อเปิดตอนมีอินเทอร์เน็ต
หมายเหตุ: repo Public = ทุกคนที่มีลิงก์ (และใครเปิด repo ดู) เห็นไฟล์และข้อมูลทั้งหมดรวมเลขพัสดุ
