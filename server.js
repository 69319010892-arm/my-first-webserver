const http = require('http');

// กำหนด Port ที่ Server จะเปิดใช้งาน (Render จะกำหนดค่านี้ให้ผ่าน process.env.PORT)
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    // 1. ตั้งค่า Header ให้ตอบกลับเป็นตัวอักษรแบบ UTF-8 (เพื่อให้อ่านภาษาไทยได้)
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    
    // 2. ข้อมูลที่จะส่งกลับไป (Response) เมื่อมีการส่ง Request เข้ามา
    res.write('<h1>ยินดีต้อนรับสู่ Web Server ของฉัน</h1>');
    res.write('<p><b>รหัสนักศึกษา:</b> 69319010892</p>'); // <-- เปลี่ยนตรงนี้
    res.write('<p><b>ชื่อ-นามสกุล:</b> นายเรืองรพี จินารักษ์</p>');   // <-- เปลี่ยนตรงนี้
    
    // 3. สิ้นสุดการทำงานและส่งข้อมูลออกไป
    res.end();
});

// สั่งให้ Server รันตาม Port ที่กำหนด
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
