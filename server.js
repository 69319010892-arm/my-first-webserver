const http = require('http');

// กำหนด Port ที่ Server จะเปิดใช้งาน (Render จะกำหนดค่านี้ให้ผ่าน process.env.PORT)
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    // 1. ตั้งค่า Header ให้ตอบกลับเป็นตัวอักษรแบบ UTF-8
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    
    // 2. ข้อมูลที่จะส่งกลับไป (Response) พร้อมตกแต่ง CSS สไตล์ Dark Cyberpunk + เอฟเฟกต์
    res.write(`
        <!DOCTYPE html>
        <html lang="th">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>My Web Server</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Sarabun:wght@300;600&display=swap');

                /* พื้นหลังไล่เฉดสีเคลื่อนไหว + เส้นแสง */
                :root{
                    --bg1: #071028;
                    --bg2: #0d1117;
                    --accent: #58a6ff;
                    --accent2: #ff4d6d;
                    --glass: rgba(22,27,34,0.6);
                }

                html,body{
                    height:100%;
                    margin:0;
                }

                body {
                    font-family: 'Sarabun', 'Fira Code', system-ui, -apple-system, sans-serif;
                    background: radial-gradient(ellipse at 10% 10%, rgba(88,166,255,0.06), transparent 15%),
                                radial-gradient(ellipse at 90% 90%, rgba(255,77,109,0.04), transparent 15%),
                                linear-gradient(120deg, var(--bg1), var(--bg2));
                    color: #c9d1d9;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    overflow: hidden;
                }

                /* เคลื่อนไหวพื้นหลัง */
                body::before{
                    content: '';
                    position: absolute;
                    inset: -20%;
                    background: conic-gradient(from 120deg at 50% 50%, rgba(88,166,255,0.06), transparent 10%, rgba(255,77,109,0.04));
                    filter: blur(40px) saturate(120%);
                    animation: bg-rotate 12s linear infinite;
                    z-index:0;
                }

                @keyframes bg-rotate{
                    from{ transform: rotate(0deg) scale(1); }
                    to{ transform: rotate(360deg) scale(1.05); }
                }

                /* แคนวาสสำหรับอนิเมชันอนุภาค (อยู่ด้านหลังเนื้อหา) */
                #particle-canvas{
                    position:absolute;
                    top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;
                }

                /* การ์ดหลัก */
                .card-wrapper{
                    position:relative;z-index:2;width: min(720px, 92%);
                    display:flex;justify-content:center;align-items:center;
                    perspective: 1200px; /* ให้การ์ดมีมิติ */
                }

                .card{
                    position:relative;
                    width:100%;max-width:640px;
                    padding:32px 36px;
                    border-radius:16px;
                    background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
                    box-shadow: 0 8px 40px rgba(6,9,16,0.6), 0 0 60px rgba(88,166,255,0.04) inset;
                    border: 1px solid rgba(88,166,255,0.12);
                    backdrop-filter: blur(8px) saturate(120%);
                    transform-origin:center;transition:transform 0.5s cubic-bezier(.2,.9,.3,1);
                    display:block;overflow:hidden;
                }

                .card::before{
                    /* ขอบนีออนเคลื่อนไหว */
                    content:'';position:absolute;inset:-2px;background:linear-gradient(90deg,var(--accent),#9bffec, var(--accent2));
                    filter:blur(10px);opacity:0.55;z-index:0;mix-blend-mode:screen;transform:translateZ(-1px);
                    animation: neon 4s linear infinite;
                }

                @keyframes neon{
                    0%{ transform: translateX(-30%); }
                    50%{ transform: translateX(30%); }
                    100%{ transform: translateX(-30%); }
                }

                .card-content{ position:relative;z-index:3; }

                .header{
                    display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px;
                }

                h1{
                    margin:0;color:var(--accent);font-size:1.8rem;letter-spacing:1px;text-transform:uppercase;
                    display:inline-block;position:relative;padding-right:8px;font-weight:700;
                    -webkit-text-stroke: 0.2px rgba(0,0,0,0.2);
                    transform-origin:left center;
                    animation: float-title 6s ease-in-out infinite;
                }

                /* เอฟเฟกต์ glitch / flicker */
                h1::after,h1::before{
                    content: attr(data-text);
                    position:absolute;left:0;top:0;opacity:0.6;
                    clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
                }

                h1::before{color:#ff4d6d;transform:translate(2px,-1px);mix-blend-mode:screen;opacity:0.25;}
                h1::after{color:#9bffec;transform:translate(-2px,1px);mix-blend-mode:screen;opacity:0.22;}

                @keyframes float-title{
                    0%{ transform: translateY(0);}
                    50%{ transform: translateY(-4px) scale(1.01);}
                    100%{ transform: translateY(0);}
                }

                .info-grid{ display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:center; }

                .info-box{ background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
                    padding:14px 16px;border-radius:10px;border-left:4px solid rgba(88,166,255,0.12);
                    box-shadow: 0 6px 18px rgba(2,6,23,0.5);
                }

                .label{ font-size:0.78rem;color:#8b949e;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:6px;display:block }
                .value{ font-size:1.05rem;color:#f0f6fc;font-weight:700 }

                /* สถานะ server แบบมี ripple */
                .status{
                    margin-top:18px;display:flex;align-items:center;gap:10px;justify-content:center;color:#c9f7d8;font-weight:600
                }
                .dot{ width:12px;height:12px;border-radius:50%;background:#3fb950;position:relative;box-shadow:0 0 12px rgba(63,185,80,0.6);}
                .dot::after{ content:'';position:absolute;inset:-6px;border-radius:50%;animation:ripple 1.8s infinite;opacity:0.7;background:radial-gradient(circle, rgba(63,185,80,0.18), rgba(63,185,80,0));}
                @keyframes ripple{0%{transform:scale(0.6);opacity:0.9}70%{transform:scale(1.6);opacity:0}100%{transform:scale(0.6);opacity:0}}

                /* hover effect ให้การ์ดเอียงเล็กๆ */
                .card:hover{ transform: translateY(-8px) rotateX(6deg) rotateY(-3deg); }

                /* responsive */
                @media (max-width:520px){ .info-grid{ grid-template-columns:1fr; } h1{ font-size:1.4rem } }

                /* คำเล็ก ๆ ด้านล่าง */
                .footer-note{ margin-top:14px;text-align:center;color:#8b949e;font-size:0.78rem }

            </style>
        </head>
        <body>
            <canvas id="particle-canvas"></canvas>

            <div class="card-wrapper">
                <div class="card">
                    <div class="card-content">
                        <div class="header">
                            <h1 data-text="⚡ Welcome to My Server">⚡ Welcome to My Server</h1>
                            <div style="text-align:right;color:#8b949e;font-size:0.9rem">Port: ${PORT}</div>
                        </div>

                        <div class="info-grid">
                            <div class="info-box">
                                <span class="label">Student ID</span>
                                <span class="value">69319010892</span>
                            </div>

                            <div class="info-box">
                                <span class="label">Full Name</span>
                                <span class="value">นายเรืองรพี จินารักษ์</span>
                            </div>
                        </div>

                        <div class="status">
                            <div class="dot"></div>
                            <div style="letter-spacing:1px;color:#c9f7d8">SERVER ACTIVE</div>
                        </div>

                        <div class="footer-note">Dark cyberpunk theme • Animated particles • Built with Node.js</div>
                    </div>
                </div>
            </div>

            <script>
                // Canvas particle animation (เบา ไม่หนักหน้า CPU)
                (function(){
                    const canvas = document.getElementById('particle-canvas');
                    const ctx = canvas.getContext('2d');
                    let w = canvas.width = innerWidth;
                    let h = canvas.height = innerHeight;
                    const particles = [];

                    function rand(min,max){ return Math.random()*(max-min)+min }

                    function createParticle(){
                        return {
                            x: Math.random()*w,
                            y: Math.random()*h,
                            vx: (Math.random()-0.5)*0.2,
                            vy: (Math.random()-0.5)*0.2,
                            r: Math.random()*1.6+0.6,
                            hue: Math.random()*360
                        }
                    }

                    for(let i=0;i<80;i++) particles.push(createParticle());

                    function draw(){
                        ctx.clearRect(0,0,w,h);
                        for(let p of particles){
                            p.x += p.vx; p.y += p.vy;
                            if(p.x<0) p.x = w; if(p.x> w) p.x = 0;
                            if(p.y<0) p.y = h; if(p.y> h) p.y = 0;

                            // glow
                            const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*8);
                            g.addColorStop(0, 'hsla('+p.hue+', 90%, 70%, 0.12)');
                            g.addColorStop(1, 'rgba(0,0,0,0)');
                            ctx.fillStyle = g;
                            ctx.beginPath(); ctx.arc(p.x,p.y,p.r*6,0,Math.PI*2); ctx.fill();

                            // small core
                            ctx.fillStyle = 'hsla('+ (p.hue+200)%360 +', 70%, 70%, 0.9)';
                            ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
                        }

                        // draw subtle connecting lines
                        for(let i=0;i<particles.length;i++){
                            for(let j=i+1;j<i+4 && j<particles.length;j++){
                                const a = particles[i], b = particles[j];
                                const dx = a.x-b.x, dy = a.y-b.y;
                                const d = Math.sqrt(dx*dx+dy*dy);
                                if(d<120){
                                    ctx.strokeStyle = 'rgba(88,166,255,'+ (0.06 - d/2000) +')';
                                    ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
                                }
                            }
                        }

                        requestAnimationFrame(draw);
                    }

                    window.addEventListener('resize', ()=>{ w = canvas.width = innerWidth; h = canvas.height = innerHeight });
                    draw();
                })();
            </script>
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
