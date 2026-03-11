
/* ── PRELOADER ── */
const plBar = document.getElementById('pl-bar');
const plNum = document.getElementById('pl-num');
const pl = document.getElementById('preloader');
let prog = 0;
const iv = setInterval(() => {
    prog += Math.random() * 18 + 4;
    if (prog >= 100) { prog = 100; clearInterval(iv); setTimeout(() => pl.classList.add('hide'), 300); }
    plBar.style.width = prog + '%';
    plNum.textContent = Math.floor(prog) + '%';
}, 80);

/* ── CURSOR ── */
const cDot = document.getElementById('c-dot');
const cRing = document.getElementById('c-ring');
const cH = document.getElementById('c-h');
const cV = document.getElementById('c-v');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cDot.style.left = mx + 'px'; cDot.style.top = my + 'px';
    cH.style.top = my + 'px'; cV.style.left = mx + 'px';
});
(function loop() { rx += (mx - rx) * .12; ry += (my - ry) * .12; cRing.style.left = rx + 'px'; cRing.style.top = ry + 'px'; requestAnimationFrame(loop); })();
document.querySelectorAll('a,button,.theme-btn,input,textarea').forEach(el => {
    el.addEventListener('mouseenter', () => { cDot.style.width = '20px'; cDot.style.height = '20px'; cRing.style.width = '52px'; cRing.style.height = '52px'; cRing.style.opacity = '.8'; });
    el.addEventListener('mouseleave', () => { cDot.style.width = '5px'; cDot.style.height = '5px'; cRing.style.width = '32px'; cRing.style.height = '32px'; cRing.style.opacity = '.5'; });
});

/* ── TYPING ── */
const phrases = ['build --quality=premium', 'git commit -m "ship it 🚀"', 'npm run deploy', 'curl -X GET /api/greatness'];
let pi = 0, ci = 0, del = false;
const tel = document.getElementById('typed-el');
function type() {
    const p = phrases[pi];
    if (!del) { tel.textContent = p.slice(0, ++ci); if (ci === p.length) { setTimeout(() => del = true, 2200); setTimeout(type, 90); return; } }
    else { tel.textContent = p.slice(0, --ci); if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; setTimeout(type, 500); return; } }
    setTimeout(type, del ? 35 : 95);
}
setTimeout(type, 1800);

/* ── THEME TOGGLE ── */
document.getElementById('theme-btn').addEventListener('click', () => {
    const h = document.documentElement;
    h.setAttribute('data-theme', h.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

/* ── SCROLL PROGRESS ── */
const bar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = pct + '%';
});

/* ── REVEAL ── */
const revs = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('on');
            e.target.querySelectorAll('.sk-pct-fill').forEach(f => f.classList.add('go'));
        }
    });
}, { threshold: .08 });
revs.forEach(el => obs.observe(el));

/* ── PARTICLE CANVAS ── */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
resize();
window.addEventListener('resize', resize);

const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + .2,
    vx: (Math.random() - .5) * .3,
    vy: (Math.random() - .5) * .3,
    a: Math.random() * .5 + .1
}));

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.a * (isDark ? .6 : .3)})`;
        ctx.fill();
    });
    // draw connecting lines
    particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 100) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = `rgba(201,168,76,${(.08 * (1 - d / 100)) * (isDark ? 1 : .5)})`;
                ctx.lineWidth = .5;
                ctx.stroke();
            }
        });
    });
    requestAnimationFrame(drawParticles);
}
drawParticles();
