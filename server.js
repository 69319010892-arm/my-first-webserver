const http = require('http');

// กำหนด Port ที่ Server จะเปิดใช้งาน (Render จะกำหนดค่านี้ให้ผ่าน process.env.PORT)
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    // 1. ตั้งค่า Header ให้ตอบกลับเป็นตัวอักษรแบบ UTF-8
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    
    // 2. ข้อมูลที่จะส่งกลับไป (Response) พร้อมตกแต่ง CSS สไตล์ Dark Cyberpunk
    res.write(`
        <!DOCTYPE html>
        <html lang="th">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>My Web Server</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Sarabun:wght@300;600&display=swap');
                
                body {
                    background-color: #0d1117;
                    color: #c9d1d9;
                    font-family: 'Fira Code', 'Sarabun', monospace, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    overflow: hidden;
                }

                /* ตกแต่งการ์ดแสดงข้อมูล */
                .card {
                    background: rgba(22, 27, 34, 0.8);
                    border: 1px solid #58a6ff;
                    border-radius: 12px;
                    padding: 30px;
                    box-shadow: 0 8px 32px 0 rgba(88, 166, 255, 0.2);
                    backdrop-filter: blur(4px);
                    max-width: 450px;
                    width: 100%;
                    text-align: center;
                    transition: transform 0.3s ease;
                }

                .card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 12px 40px 0 rgba(88, 166, 255, 0.35);
                }

                /* ตกแต่งหัวข้อ */
                h1 {
                    color: #58a6ff;
                    font-size: 1.8rem;
                    margin-bottom: 25px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    border-bottom: 2px dashed #30363d;
                    padding-bottom: 15px;
                }

                /* ตกแต่งรายละเอียด */
                .info-group {
                    text-align: left;
                    background: #161b22;
                    padding: 15px 20px;
                    border-radius: 8px;
                    margin-bottom: 12px;
                    border-left: 4px solid #58a6ff;
                }

                .label {
                    color: #8b949e;
                    font-size: 0.85rem;
                    display: block;
                    margin-bottom: 5px;
                    text-transform: uppercase;
                }

                .value {
                    color: #f0f6fc;
                    font-size: 1.1rem;
                    font-weight: 600;
                }

                /* เอฟเฟกต์ไฟกระพริบดวงเล็กๆ บ่งบอกว่า Server ยังทำงานอยู่ */
                .status-container {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-top: 25px;
                    font-size: 0.85rem;
                    color: #3fb950;
                }

                .pulse-dot {
                    width: 10px;
                    height: 10px;
                    background-color: #3fb950;
                    border-radius: 50%;
                    margin-right: 8px;
                    box-shadow: 0 0 0 0 rgba(63, 185, 80, 0.7);
                    animation: pulse 1.6s infinite;
                }

                @keyframes pulse {
                    0% {
                        transform: scale(0.95);
                        box-shadow: 0 0 0 0 rgba(63, 185, 80, 0.7);
                    }
                    70% {
                        transform: scale(1);
                        box-shadow: 0 0 0 8px rgba(63, 185, 80, 0);
                    }
                    100% {
                        transform: scale(0.95);
                        box-shadow: 0 0 0 0 rgba(63, 185, 80, 0);
                    }
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>⚡ Welcome to My Server</h1>
                
                <div class="info-group">
                    <span class="label">Student ID</span>
                    <span class="value">69319010892</span>
                </div>

                <div class="info-group">
                    <span class="label">Full Name</span>
                    <span class="value">นายเรืองรพี จินารักษ์</span>
                </div>

                <div class="status-container">
                    <div class="pulse-dot"></div>
                    <span>SERVER ACTIVE</span>
                </div>
            </div>
        </body>
        </html>
    `);
    
    // 3. สิ้นสุดการทำงานและส่งข้อมูลออกไป
    res.end();
});

// สั่งให้ Server รันตาม Port ที่กำหนด
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
