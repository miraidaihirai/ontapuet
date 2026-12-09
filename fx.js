/* hiệu ứng dùng chung: pháo giấy, chuỗi đúng liên tiếp, lời cổ vũ */
(function () {
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cv, ctx, parts = [], raf = 0;
  function ensure() {
    if (cv) return;
    cv = document.createElement('canvas'); cv.id = 'fx'; document.body.appendChild(cv); ctx = cv.getContext('2d');
    const rs = () => { const d = window.devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    rs(); addEventListener('resize', rs);
  }
  const COLORS = ['#ffe14d', '#1e3888', '#10a37f', '#ef4565', '#5f7dcf', '#38bdf8'];
  function tick(t) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => t - p.b < 1400);
    parts.forEach((p) => {
      p.vy += .38; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - (t - p.b) / 1400); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    });
    if (parts.length) raf = requestAnimationFrame(tick); else { raf = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  window.confetti = function (power) {
    if (RM) return; ensure(); power = power || 1;
    const n = Math.round(70 * power), now = performance.now();
    for (let i = 0; i < n; i++) {
      const left = i % 2 === 0;
      parts.push({ x: left ? 0 : innerWidth, y: innerHeight * .7, vx: (left ? 1 : -1) * (6 + Math.random() * 9), vy: -(10 + Math.random() * 10),
        r: Math.random() * 6, vr: (Math.random() - .5) * .3, s: 7 + Math.random() * 6, c: COLORS[i % COLORS.length], b: now + Math.random() * 120 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  };
  window.CHEERS_OK = ['Chuẩn luôn!', 'Quá đỉnh!', 'Chính xác!', 'Giỏi lắm!', 'Đúng rồi, tiếp nào!', 'Ngon lành!', 'Không trượt phát nào!'];
  window.CHEERS_BAD = ['Suýt nữa thôi!', 'Không sao, xem lại một chút nhé.', 'Sai để nhớ lâu hơn.', 'Lần sau sẽ đúng!', 'Bình tĩnh, đọc kĩ đề nhé.'];
  window.pickCheer = (ok) => { const a = ok ? CHEERS_OK : CHEERS_BAD; return a[Math.floor(Math.random() * a.length)]; };
  let combo = 0;
  /* gọi sau mỗi câu trả lời; trả về độ dài chuỗi hiện tại */
  window.fxAnswer = function (ok, opt) {
    opt = opt || {};
    combo = ok ? combo + 1 : 0;
    if (opt.levelUp) confetti(1.4);
    else if (opt.goal) { confetti(1); if (window.toast) toast('Đạt mục tiêu hôm nay rồi!', 'ok'); }
    else if (ok && combo >= 5 && combo % 5 === 0) { confetti(combo >= 10 ? 1 : .6); if (window.toast) toast('Đúng ' + combo + ' câu liên tiếp!', 'ok'); }
    return combo;
  };
  window.fxCombo = () => combo;
  window.comboChip = (n) => n >= 2 ? '<span class="combo-chip">🔥 ' + n + '</span>' : '';
  window.starsHtml = (n) => '<div class="stars" aria-label="' + n + ' sao">' + [1, 2, 3].map((i) => '<span class="' + (i <= n ? 'on' : '') + '" style="animation-delay:' + (i * .15) + 's">★</span>').join('') + '</div>';
})();
