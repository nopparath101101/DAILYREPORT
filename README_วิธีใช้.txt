ชุดไฟล์นี้ป้องกันด้วยรหัสผ่าน (ข้อมูลถูกเข้ารหัสใน index.html)
สำคัญ: ถ้าเคยอัปโหลดเวอร์ชันก่อนหน้า (ไม่มีรหัสผ่าน) ขึ้น repo ไว้แล้ว ประวัติของ GitHub ยังเก็บไฟล์เก่าที่อ่านได้ ให้ลบ repo เดิมทั้งหมด (Settings > Danger Zone > Delete this repository) แล้วสร้าง repo ใหม่ชื่อใหม่ อัปโหลดชุดนี้ลงไปแทน

ขั้นตอน (ทำครั้งเดียว)
1. github.com > New repository ตั้งชื่อใหม่ > Public > Create
2. แตก ZIP แล้ว Add file > Upload files ลากไฟล์/โฟลเดอร์ทั้งหมด (index.html, manifest.webmanifest, sw.js, .nojekyll, lib, icons) > Commit changes
3. Settings > Pages > Deploy from a branch > main > / (root) > Save รอ 1-2 นาที ได้ลิงก์ https://ชื่อผู้ใช้.github.io/ชื่อrepo/
4. ติดตั้งแอป: Android = Chrome > เมนูสามจุด > ติดตั้งแอป | Windows = Edge/Chrome > ไอคอนติดตั้งที่แถบที่อยู่

การใช้งาน: ใส่ชื่อผู้ใช้และรหัสผ่าน (USER = ผู้ใช้, admin = Admin) (ติ๊ก "จำไว้ในเครื่องนี้" ถ้าเป็นเครื่องส่วนตัว จะไม่ต้องใส่ซ้ำ)
- ผู้ใช้: ดูอย่างเดียว ปุ่ม Capture/Excel ใช้ดาวน์โหลดข้อมูลไปแก้ในไฟล์ของตัวเอง
- Admin: เหมือนผู้ใช้ + ปุ่ม "🛠️ Admin" มุมขวาล่าง (ดาวน์โหลด Excel ทุกหัวข้อ)
อัปเดตทุกเช้า: อัปโหลด index.html ใหม่ทับ (ไฟล์อื่นไม่ต้องอัป)
