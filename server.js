const http = require('http');
// 1. เรียกใช้งาน Pool จากไลบรารี pg สําหรับจัดการการเชื่อมต่อฐานข้อมูล
const { Pool } = require('pg');
// 2. ตั้งค่าการเชื่อมต่อ โดยดึง URL มาจาก Environment Variable ของ Railway
const pool = new Pool({
connectionString: process.env.DATABASE_URL,
});
const port = process.env.PORT || 3000;
const server = http.createServer(async (req, res) => {
res.statusCode = 200;
res.setHeader('Content-Type', 'text/html; charset=utf-8');

try {
// 3. ขอเชื่อมต่อและสดงคําสั่ง SQL ไปดึงข้อมูลจากตาราง students
const client = await pool.connect();
const result = await client.query('SELECT * FROM students');
client.release(); // คนืการเชื่อมต่อเมื่อใช้งานเสร็จ

// 4. นําข้อมูลที่ได้(result.rows) มาประกอบเป็นตาราง HTML พร้อมสไตล์สวยงาม
let html = `
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ระบบข้อมูลนักศึกษา</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .container {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      padding: 40px;
      max-width: 900px;
      width: 100%;
      animation: slideIn 0.6s ease-out;
      backdrop-filter: blur(10px);
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    h1 {
      color: #1e3c72;
      text-align: center;
      margin-bottom: 10px;
      font-size: 2.5em;
      background: linear-gradient(135deg, #1e3c72, #2a5298);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      text-align: center;
      color: #666;
      margin-bottom: 30px;
      font-size: 1.1em;
    }

    .table-wrapper {
      overflow-x: auto;
      border-radius: 15px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      background: white;
    }

    thead {
      background: linear-gradient(135deg, #1e3c72, #2a5298);
      color: white;
      font-weight: 600;
    }

    th {
      padding: 18px;
      text-align: left;
      font-size: 1.05em;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    td {
      padding: 16px 18px;
      border-bottom: 1px solid #e8e8e8;
      color: #333;
      font-size: 1em;
    }

    tbody tr {
      transition: all 0.3s ease;
      animation: fadeIn 0.5s ease-out backwards;
    }

    tbody tr:nth-child(1) { animation-delay: 0.1s; }
    tbody tr:nth-child(2) { animation-delay: 0.2s; }
    tbody tr:nth-child(3) { animation-delay: 0.3s; }
    tbody tr:nth-child(4) { animation-delay: 0.4s; }
    tbody tr:nth-child(5) { animation-delay: 0.5s; }
    tbody tr:nth-child(n+6) { animation-delay: 0.6s; }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateX(-10px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    tbody tr:hover {
      background-color: #f0f7ff;
      transform: translateX(5px);
      box-shadow: inset 3px 0 0 #2a5298;
    }

    .record-count {
      text-align: center;
      margin-top: 20px;
      color: #2a5298;
      font-weight: 600;
      font-size: 1.1em;
    }

    .icon {
      margin-right: 8px;
    }

    @media (max-width: 600px) {
      .container {
        padding: 20px;
      }

      h1 {
        font-size: 1.8em;
      }

      th, td {
        padding: 12px;
        font-size: 0.9em;
      }

      table {
        font-size: 0.85em;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📚 ระบบข้อมูลนักศึกษา</h1>
    <p class="subtitle">ฐานข้อมูลนักศึกษาจากระบบ</p>
    
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th><span class="icon">🆔</span>รหัสนักศึกษา</th>
            <th><span class="icon">👤</span>ชื่อ-นามสกุล</th>
          </tr>
        </thead>
        <tbody>
`;

// วนลูปนําข้อมูลแต่ละแถวมาแสดง
result.rows.forEach(row => {
  html += `
          <tr>
            <td>${row.student_id}</td>
            <td>${row.student_name}</td>
          </tr>
`;
});

html += `
        </tbody>
      </table>
    </div>
    
    <div class="record-count">
      ✅ พบข้อมูลทั้งหมด ${result.rows.length} รายการ
    </div>
  </div>
</body>
</html>
`;

res.end(html);
} catch (err) {
// กรณีเชื่อมต่อไม่ได้หรือเขียนชื่อตารางผิด
console.error(err);
res.end(`
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>เกิดข้อผิดพลาด</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #c1440f 0%, #e74c3c 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .error-container {
      background: white;
      border-radius: 20px;
      padding: 40px;
      max-width: 600px;
      text-align: center;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: shake 0.5s ease-in-out;
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-10px); }
      75% { transform: translateX(10px); }
    }

    h1 {
      color: #e74c3c;
      font-size: 2.5em;
      margin-bottom: 20px;
    }

    .error-icon {
      font-size: 4em;
      margin-bottom: 20px;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    p {
      color: #555;
      font-size: 1.1em;
      line-height: 1.6;
      margin-bottom: 20px;
      background: #f8f9fa;
      padding: 15px;
      border-radius: 10px;
      border-left: 4px solid #e74c3c;
      word-break: break-all;
    }

    .help-text {
      color: #999;
      font-size: 0.9em;
      margin-top: 20px;
      font-style: italic;
    }
  </style>
</head>
<body>
  <div class="error-container">
    <div class="error-icon">⚠️</div>
    <h1>เกิดข้อผิดพลาด!</h1>
    <p><strong>รายละเอียด:</strong><br>${err.message}</p>
    <div class="help-text">
      ⚡ กรุณาตรวจสอบการเชื่อมต่อฐานข้อมูล หรือชื่อตารางว่าถูกต้องหรือไม่
    </div>
  </div>
</body>
</html>
`);
}
});

server.listen(port, () => {
console.log(`Server is running on port: ${port}`);
});
