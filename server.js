const http = require('http');
// 1. เรียกใชงาน Pool จากไลบรารี pg สําหรับจัดการการเชื่อมตอฐานขอมูล
const { Pool } = require('pg');
// 2. ตั้งคาการเชื่อมตอ โดยดึง URL มาจาก Environment Variable ของ Railway
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const port = process.env.PORT || 3000;
const server = http.createServer(async (req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  try {
    // 3. ขอเชื่อมตอและสงคําสั่ง SQL ไปดึงขอมูลจากตาราง students
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM students');
    client.release(); // ปิดการเชื่อมต่อเมื่อใช้งานเสร็จ

    // 4. นําขอมูลที่ได(result.rows) มาประกอบเปนตาราง HTML พร้อมสไตล์สวยงามและภาพเคลื่อนไหว
    let html = `<!doctype html>
<html lang="th">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>ฐานขอมูลนักศึกษา</title>
  <style>
    :root{
      --bg-1: #f6f9fc;
      --bg-2: #eef6f9;
      --card: rgba(255,255,255,0.8);
      --accent: #6aa6d6;
      --muted: #556374;
      --glass: rgba(255,255,255,0.6);
    }
    *{box-sizing:border-box}
    body{
      margin:0;
      font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      background: linear-gradient(135deg,var(--bg-1),var(--bg-2));
      color:var(--muted);
      -webkit-font-smoothing:antialiased;
      -moz-osx-font-smoothing:grayscale;
      padding:40px 16px;
    }
    .wrap{
      max-width:960px;
      margin:0 auto;
      background: linear-gradient(180deg, rgba(255,255,255,0.7), rgba(250,250,250,0.85));
      border-radius:14px;
      padding:28px;
      box-shadow: 0 10px 30px rgba(90,110,130,0.08);
      backdrop-filter: blur(6px) saturate(120%);
      border:1px solid rgba(120,140,160,0.08);
      animation: fadeIn 600ms ease both;
    }
    header{
      display:flex;
      align-items:center;
      gap:16px;
      margin-bottom:18px;
    }
    .logo{
      width:56px;height:56px;border-radius:12px;
      background: linear-gradient(135deg,var(--accent), #9ed0f6);
      display:flex;align-items:center;justify-content:center;
      color:white;font-weight:700;font-size:20px;box-shadow:0 6px 18px rgba(102,140,170,0.12);
    }
    h1{margin:0;font-size:20px;color:#144058}
    p.lead{margin:4px 0 0;color:#375b6f}

    .table-wrap{overflow:auto;margin-top:18px;border-radius:10px}
    table{width:100%;border-collapse:collapse;background:transparent}
    thead th{
      text-align:left;padding:14px 12px;background:linear-gradient(90deg, rgba(255,255,255,0.6), rgba(250,250,250,0.6));
      color:#12343f;font-weight:600;font-size:13px;position:sticky;top:0;
    }
    tbody td{padding:12px;border-bottom:1px solid rgba(100,120,140,0.06)}
    tbody tr{background:transparent;transform:translateY(6px);opacity:0;animation:rowIn 420ms ease forwards}
    tbody tr:nth-child(odd){background:linear-gradient(90deg, rgba(255,255,255,0.0), rgba(255,255,255,0.02));}
    tbody tr:hover{background:linear-gradient(90deg, rgba(240,250,255,0.6), rgba(250,255,255,0.8));}

    .empty{padding:36px;text-align:center;color:#2b4e5f}

    @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
    @keyframes rowIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

    /* Responsive */
    @media (max-width:600px){
      h1{font-size:18px}
      thead th:nth-child(1),tbody td:nth-child(1){width:30%}
    }

    /* subtle shimmer for header */
    .shimmer{position:relative;overflow:hidden}
    .shimmer::after{content:"";position:absolute;left:-120%;top:0;width:60%;height:100%;background:linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0));transform:skewX(-18deg);animation:shimmer 2.8s linear infinite}
    @keyframes shimmer{to{left:120%}}
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="logo">DB</div>
      <div>
        <h1 class="shimmer">ฐานขอมูลนักศึกษา (ทดสอบการเชื่อมตอ)</h1>
        <p class="lead">รายการนักศึกษาที่ดึงจากฐานข้อมูลของคุณ — เลื่อนลงเพื่อดูรายละเอียด</p>
      </div>
    </header>

    <div class="table-wrap">
`;

    if (!result.rows || result.rows.length === 0) {
      html += `      <div class="empty">ไม่พบข้อมูลนักศึกษา</div>`;
    } else {
      html += `      <table aria-label="รายชื่อนักศึกษา">
        <thead>
          <tr><th>รหัสนักศึกษา</th><th>ชื่อ-นามสกุล</th></tr>
        </thead>
        <tbody>`;

      result.rows.forEach((row, i) => {
        // ปรับ animation-delay ให้แต่ละแถวเลื่อนเข้าทีละน้อย
        const id = row.student_id === null || row.student_id === undefined ? '' : String(row.student_id);
        const name = row.student_name === null || row.student_name === undefined ? '' : String(row.student_name);
        html += `
          <tr style="animation-delay:${i * 80}ms">
            <td>${id}</td>
            <td>${name}</td>
          </tr>`;
      });

      html += `
        </tbody>
      </table>`;
    }

    html += `
    </div>
    <footer style="margin-top:18px;color:#2f5364;font-size:13px">แสดงผล ${result.rows ? result.rows.length : 0} รายการ — เซิร์ฟเวอร์พอร์ต ${port}</footer>
  </div>
</body>
</html>`;

    res.end(html);
  } catch (err) {
    // กรณีเชื่อมต่อไม่ได้หรือเขียนชื่อตารางผิด
    console.error(err);
    res.end(`<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>เกิดขอผิดพลาด</title></head><body style="font-family:system-ui;padding:32px"><h1>เกิดขอผิดพลาด!</h1><p>${err.message}</p></body></html>`);
  }
});
server.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
