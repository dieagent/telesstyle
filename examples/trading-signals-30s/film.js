/* TELES ADS — Trading Signals Case Study, 30.6s story-driven agency breakdown (1080x1920, 30fps)
   Real screenshots & verified metrics from https://telesads.com/work-trading-signals/
   Built with skills/director/ + assets/custom/ + official transparent outro logo.
*/
film({
  title: 'TELES ADS — Trading Signals Case Study Breakdown (+7,800 Members in 12 Days)',
  stage: '2d',
  size: [1080, 1920],
  fps: 30,
  seconds: 30.6,

  look: {
    light: 'day',
    edge: 0.96,
    accent: '#229ED9',
    font: '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif',
  },
  lens: { vignette: 0.05, bloom: 0.10, grain: 0.012, saturation: 1.04, exposure: 1.0 },

  camera: [
    { t: 0.0,   pos: [540, 960], zoom: 1.03 },
    { t: 3.0,   pos: [540, 958], zoom: 1.00, ease: 'out' },
    { t: 3.3,   pos: [540, 960], zoom: 1.02, ease: 'io' },
    { t: 6.4,   pos: [540, 958], zoom: 1.00, ease: 'out' },
    { t: 6.8,   pos: [540, 960], zoom: 1.02, ease: 'io' },
    { t: 11.7,  pos: [540, 956], zoom: 1.00, ease: 'out' },
    { t: 12.1,  pos: [540, 960], zoom: 1.015, ease: 'io' },
    { t: 18.8,  pos: [540, 958], zoom: 1.00, ease: 'out' },
    { t: 19.2,  pos: [540, 960], zoom: 1.02, ease: 'io' },
    { t: 23.1,  pos: [540, 958], zoom: 1.00, ease: 'out' },
    { t: 23.4,  pos: [540, 960], zoom: 1.02, ease: 'io' },
    { t: 26.0,  pos: [540, 958], zoom: 1.00, ease: 'out' },
    { t: 26.4,  pos: [540, 960], zoom: 1.015, ease: 'io' },
    { t: 30.6,  pos: [540, 960], zoom: 1.00, ease: 'out' },
  ],

  focus: [
    { t: 0.0,  on: 'hook' },
    { t: 6.6,  on: 'before' },
    { t: 12.0, on: 'strategy' },
    { t: 19.0, on: 'after' },
    { t: 23.3, on: 'climax' },
    { t: 26.2, on: 'outro' },
  ],

  light: { key: [ { t: 0.0, v: 1.0 }, { t: 23.3, v: 1.02 }, { t: 26.2, v: 1.0 } ] },

  moves: {
    'a1.l1':      [{ t: 0, v: 0 }, { t: 0.08, v: 0 }, { t: 0.55, v: 1, ease: 'out', sound: 'riser', db: -9, len: 2.6, at: 'start' }],
    'a1.burn':    [{ t: 0, v: 0 }, { t: 1.45, v: 0 }, { t: 1.95, v: 1, ease: 'out', sound: 'hit', db: -5 }],
    'a1.flip':    [{ t: 0, v: 0 }, { t: 2.95, v: 0 }, { t: 3.35, v: 1, ease: 'io',  sound: 'whoosh-big', db: -4 }],
    'a1.count':   [{ t: 0, v: 0 }, { t: 3.55, v: 0 }, { t: 4.75, v: 1, ease: 'out', sound: 'chime', db: -5, at: 'land' }],
    'whip.2':     [{ t: 0, v: 0 }, { t: 6.42, v: 0 }, { t: 6.82, v: 1, ease: 'io',  sound: 'whoosh', db: -4 }],
    'a2.phone':   [{ t: 0, v: 0 }, { t: 6.70, v: 0 }, { t: 7.35, v: 1, ease: 'out', sound: 'slide', db: -7 }],
    'a2.mag':     [{ t: 0, v: 0 }, { t: 7.45, v: 0 }, { t: 8.00, v: 1, ease: 'out', sound: 'pop', db: -5 }],
    'a2.chal':    [{ t: 0, v: 0 }, { t: 9.45, v: 0 }, { t: 10.05, v: 1, ease: 'out', sound: 'thud', db: -6 }],
    'whip.3':     [{ t: 0, v: 0 }, { t: 11.78, v: 0 }, { t: 12.18, v: 1, ease: 'io',  sound: 'whoosh-big', db: -4 }],
    'a3.c1':      [{ t: 0, v: 0 }, { t: 12.45, v: 0 }, { t: 12.95, v: 1, ease: 'out', sound: 'pop', db: -5 }],
    'a3.c2':      [{ t: 0, v: 0 }, { t: 13.55, v: 0 }, { t: 14.05, v: 1, ease: 'out', sound: 'click', db: -5 }],
    'a3.c3':      [{ t: 0, v: 0 }, { t: 14.55, v: 0 }, { t: 15.05, v: 1, ease: 'out', sound: 'pop', db: -5 }],
    'a3.c4':      [{ t: 0, v: 0 }, { t: 16.80, v: 0 }, { t: 17.30, v: 1, ease: 'out', sound: 'click', db: -5 }],
    'a3.ads':     [{ t: 0, v: 0 }, { t: 17.55, v: 0 }, { t: 18.10, v: 1, ease: 'out', sound: 'slide', db: -7 }],
    'whip.4':     [{ t: 0, v: 0 }, { t: 18.82, v: 0 }, { t: 19.22, v: 1, ease: 'io',  sound: 'whoosh', db: -4 }],
    'a4.mag':     [{ t: 0, v: 0 }, { t: 19.75, v: 0 }, { t: 20.30, v: 1, ease: 'out', sound: 'pop', db: -5 }],
    'a4.compare': [{ t: 0, v: 0 }, { t: 20.95, v: 0 }, { t: 21.45, v: 1, ease: 'out', sound: 'slide', db: -6 }],
    'a4.curve':   [{ t: 0, v: 0 }, { t: 21.40, v: 0 }, { t: 22.70, v: 1, ease: 'out', sound: 'chime', db: -4, at: 'land' }],
    'climax.cut': [{ t: 0, v: 0 }, { t: 23.12, v: 0 }, { t: 23.45, v: 1, ease: 'out', sound: 'thud', db: -3 }],
    'climax.cpa': [{ t: 0, v: 0 }, { t: 23.55, v: 0 }, { t: 24.15, v: 1, ease: 'out', sound: 'clunk', db: -4 }],
    'climax.line':[{ t: 0, v: 0 }, { t: 24.65, v: 0 }, { t: 25.20, v: 1, ease: 'out', sound: 'shimmer', db: -8 }],
    'outro.wipe': [{ t: 0, v: 0 }, { t: 25.98, v: 0 }, { t: 26.50, v: 1, ease: 'out', sound: 'whoosh', db: -5 }],
    'outro.land': [{ t: 0, v: 0 }, { t: 26.30, v: 0 }, { t: 26.90, v: 1, ease: 'out', sound: 'thud', db: -2 }],
  },

  async setup(D) {
    D.mark('hook',     [540, 860, 900, 1200]);
    D.mark('before',   [540, 900, 900, 1300]);
    D.mark('strategy', [540, 900, 960, 1400]);
    D.mark('after',    [540, 920, 960, 1400]);
    D.mark('climax',   [540, 900, 900, 1000]);
    D.mark('outro',    [540, 920, 820, 1100]);

    const loadImg = (src) => new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load ' + src));
      img.src = src;
    });
    const names = {
      beforeScreen: 'assets/screens/trading-signals-before.jpg',
      afterScreen: 'assets/screens/trading-signals-after.jpg',
      officialLogo: 'assets/telesads-logo-transparent.png',
      bgGridCross: 'assets/bg-grid-crosshair.jpg',
      bgGridShadow: 'assets/bg-grid-shadow.jpg',
      bgDarkPurple: 'assets/bg-dark-purple.jpg',
      bgNeonWaves: 'assets/bg-neon-waves.jpg',
      bgPastel: 'assets/bg-pastel-blobs.jpg',
      verifiedBadge: 'assets/verified-badge.png',
      sparkleWhite: 'assets/sparkle-white.png',
      megaphone: 'assets/megaphone.png',
      magnifier: 'assets/magnifier.png',
      folderBlue: 'assets/folder-blue.png',
      stickThinking: 'assets/stick-thinking.png',
    };
    const keys = Object.keys(names);
    const imgs = await Promise.all(keys.map((k) => loadImg(names[k])));
    D.A = {};
    keys.forEach((k, i) => { D.A[k] = imgs[i]; });
  },

  draw(t, m, D) {
    const g = D.g;
    const W = 1080, H = 1920;
    const A = D.A;
    const F = '"Inter","Helvetica Neue",Arial,sans-serif';

    const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const easeOut = (x) => 1 - Math.pow(1 - cl(x), 3);
    const easeOutBack = (x) => { const c1 = 1.45, c3 = c1 + 1, u = cl(x); return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
    const easeInOut = (x) => { const u = cl(x); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
    const prog = (a, b) => cl((t - a) / (b - a));

    function roundRectPath(x, y, w, h, r) {
      const rr = Math.max(0, Math.min(r, w / 2, h / 2));
      g.beginPath();
      g.moveTo(x + rr, y);
      g.lineTo(x + w - rr, y);
      g.quadraticCurveTo(x + w, y, x + w, y + rr);
      g.lineTo(x + w, y + h - rr);
      g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
      g.lineTo(x + rr, y + h);
      g.quadraticCurveTo(x, y + h, x, y + h - rr);
      g.lineTo(x, y + rr);
      g.quadraticCurveTo(x, y, x + rr, y);
      g.closePath();
    }

    function drawCover(img, x, y, w, h, alpha = 1) {
      g.save();
      g.globalAlpha = alpha;
      const ir = img.width / img.height, br = w / h;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (ir > br) { sw = img.height * br; sx = (img.width - sw) / 2; }
      else { sh = img.width / br; sy = (img.height - sh) / 2; }
      g.drawImage(img, sx, sy, sw, sh, x, y, w, h);
      g.restore();
    }

    // Draw an image contained in a box, keeping aspect
    function drawContain(img, cx, cy, maxW, maxH, rot = 0, alpha = 1) {
      const s = Math.min(maxW / img.width, maxH / img.height);
      const w = img.width * s, h = img.height * s;
      g.save();
      g.globalAlpha = alpha;
      g.translate(cx, cy);
      g.rotate(rot);
      g.drawImage(img, -w / 2, -h / 2, w, h);
      g.restore();
    }

    function drawEditorialBg(tint = '#F7F7F5', shadowAlpha = 0.20) {
      g.fillStyle = tint;
      g.fillRect(0, 0, W, H);
      drawCover(A.bgGridCross, 0, 0, W, H, 0.72);
      g.save();
      g.globalCompositeOperation = 'multiply';
      drawCover(A.bgGridShadow, 0, 0, W, H, shadowAlpha);
      g.restore();
    }

    function drawDarkBg(waveAlpha = 0.55) {
      g.fillStyle = '#0B0B0F';
      g.fillRect(0, 0, W, H);
      drawCover(A.bgDarkPurple, 0, 0, W, H, 0.55);
      g.save();
      g.globalCompositeOperation = 'screen';
      drawCover(A.bgNeonWaves, 0, 0, W, H, waveAlpha);
      g.restore();
      g.save();
      g.strokeStyle = 'rgba(255,255,255,0.05)';
      g.lineWidth = 1.5;
      for (let x = 0; x <= W; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
      for (let y = 0; y <= H; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      g.restore();
    }

    function drawCard(x, y, w, h, r, fill = '#FFFFFF', shadowBlur = 36, shadowY = 18, shadowAlpha = 0.12, stroke = 'rgba(15, 23, 42, 0.07)') {
      g.save();
      g.shadowColor = 'rgba(15, 23, 42, ' + shadowAlpha + ')';
      g.shadowBlur = shadowBlur;
      g.shadowOffsetY = shadowY;
      roundRectPath(x, y, w, h, r);
      g.fillStyle = fill;
      g.fill();
      g.restore();
      if (stroke) {
        g.save();
        roundRectPath(x, y, w, h, r);
        g.strokeStyle = stroke;
        g.lineWidth = 2;
        g.stroke();
        g.restore();
      }
    }

    function pillWidth(text, fontSize = 24, px = 28, dot = false) {
      g.save();
      g.font = '700 ' + fontSize + 'px ' + F;
      const tw = g.measureText(text).width;
      g.restore();
      return tw + px * 2 + (dot ? 22 : 0);
    }

    function drawPill(cx, cy, text, bg, fg, fontSize = 24, px = 28, py = 14, dotColor = null) {
      g.save();
      g.font = '700 ' + fontSize + 'px ' + F;
      const tw = g.measureText(text).width;
      const dotW = dotColor ? 22 : 0;
      const pw = tw + px * 2 + dotW;
      const ph = fontSize + py * 2;
      roundRectPath(cx - pw / 2, cy - ph / 2, pw, ph, ph / 2);
      g.fillStyle = bg;
      g.fill();
      if (dotColor) {
        g.beginPath();
        g.arc(cx - pw / 2 + px + 6, cy, 6, 0, Math.PI * 2);
        g.fillStyle = dotColor;
        g.fill();
      }
      g.fillStyle = fg;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, cx + dotW / 2, cy + 1);
      g.restore();
    }

    function txt(text, x, y, font, color, align = 'left') {
      g.font = font;
      g.fillStyle = color;
      g.textAlign = align;
      g.textBaseline = 'middle';
      g.fillText(text, x, y);
    }

    function drawPhoneScreen(img, cx, cy, w, h, tiltDeg = 0, borderGlow = null, dim = 0) {
      g.save();
      g.translate(cx, cy);
      g.rotate(tiltDeg * Math.PI / 180);
      g.save();
      g.shadowColor = borderGlow || 'rgba(15, 23, 42, 0.28)';
      g.shadowBlur = borderGlow ? 54 : 48;
      g.shadowOffsetX = 10;
      g.shadowOffsetY = 26;
      roundRectPath(-w / 2, -h / 2, w, h, w * 0.11);
      g.fillStyle = '#0F131A';
      g.fill();
      g.restore();
      roundRectPath(-w / 2, -h / 2, w, h, w * 0.11);
      g.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      g.lineWidth = 3;
      g.stroke();
      const pad = Math.max(8, w * 0.025);
      const sw = w - pad * 2, sh = h - pad * 2;
      g.save();
      roundRectPath(-sw / 2, -sh / 2, sw, sh, w * 0.085);
      g.clip();
      const ir = img.width / img.height, br = sw / sh;
      let sx = 0, sy = 0, srcW = img.width, srcH = img.height;
      if (ir > br) { srcW = img.height * br; sx = (img.width - srcW) / 2; }
      else { srcH = img.width / br; sy = 0; }
      g.drawImage(img, sx, sy, srcW, srcH, -sw / 2, -sh / 2, sw, sh);
      if (dim > 0) { g.fillStyle = 'rgba(15, 23, 42, ' + dim + ')'; g.fillRect(-sw / 2, -sh / 2, sw, sh); }
      const sheen = g.createLinearGradient(-sw / 2, -sh / 2, sw / 2, sh / 2);
      sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
      sheen.addColorStop(0.32, 'rgba(255,255,255,0.0)');
      sheen.addColorStop(1, 'rgba(255,255,255,0.04)');
      g.fillStyle = sheen;
      g.fillRect(-sw / 2, -sh / 2, sw, sh);
      g.restore();
      g.restore();
    }

    function drawHeaderMagnifier(img, x, y, w, h, tagText, tagBg, tagFg, scaleP = 1) {
      if (scaleP <= 0.01) return;
      g.save();
      const cx = x + w / 2, cy = y + h / 2;
      g.translate(cx, cy);
      const s = 0.8 + 0.2 * scaleP;
      g.scale(s, s);
      g.globalAlpha = cl(scaleP * 1.4);
      g.translate(-cx, -cy);
      drawCard(x, y, w, h, 24, '#0E1218', 36, 16, 0.25, null);
      const pad = 10;
      g.save();
      roundRectPath(x + pad, y + pad, w - pad * 2, h - pad * 2, 16);
      g.clip();
      const cropY = Math.round(img.height * 0.040);
      const cropH = Math.round(img.height * 0.092);
      const cropX = Math.round(img.width * 0.12);
      const cropW = Math.round(img.width * 0.74);
      // fit crop into inner box preserving aspect
      const iw = w - pad * 2, ih = h - pad * 2;
      const sc = Math.min(iw / cropW, ih / cropH);
      const dw = cropW * sc, dh = cropH * sc;
      g.fillStyle = '#0E1218';
      g.fillRect(x + pad, y + pad, iw, ih);
      g.drawImage(img, cropX, cropY, cropW, cropH, x + pad + (iw - dw) / 2, y + pad + (ih - dh) / 2, dw, dh);
      g.restore();
      g.save();
      roundRectPath(x, y, w, h, 24);
      g.strokeStyle = tagBg;
      g.lineWidth = 4;
      g.stroke();
      g.restore();
      drawPill(x + w - 110, y - 2, tagText, tagBg, tagFg, 20, 18, 8);
      g.restore();
    }

    // Telegram "Sponsored" ad preview mock (illustrative UI, labelled as a preview)
    function drawAdPreview(x, y, w, h, label, angle, accent, p) {
      g.save();
      g.globalAlpha = cl(p * 1.4);
      drawCard(x, y + (1 - p) * 40, w, h, 26, '#FFFFFF', 30, 14, 0.14);
      const yy = y + (1 - p) * 40;
      // channel avatar
      g.beginPath();
      g.arc(x + 52, yy + 54, 28, 0, Math.PI * 2);
      g.fillStyle = accent;
      g.fill();
      txt('TS', x + 52, yy + 55, '800 22px ' + F, '#FFFFFF', 'center');
      txt('Trading Signals', x + 94, yy + 42, '800 24px ' + F, '#111318');
      txt('Sponsored', x + 94, yy + 72, '600 19px ' + F, '#229ED9');
      // ad body lines
      txt(angle, x + 28, yy + 122, '700 23px ' + F, '#1F2937');
      roundRectPath(x + 28, yy + 146, w - 56, 12, 6);
      g.fillStyle = '#E5E7EB'; g.fill();
      roundRectPath(x + 28, yy + 168, (w - 56) * 0.62, 12, 6);
      g.fillStyle = '#E5E7EB'; g.fill();
      // CTA
      roundRectPath(x + 28, yy + h - 58, w - 56, 40, 12);
      g.fillStyle = '#EAF5FC'; g.fill();
      txt('VIEW CHANNEL', x + w / 2, yy + h - 37, '800 19px ' + F, '#1D7ED6', 'center');
      // variant label
      drawPill(x + w - 62, yy + 2, label, '#14213D', '#FFFFFF', 18, 14, 7);
      g.restore();
    }

    // =====================================================================
    // ACT 1 — HOOK / PROBLEM (0.00 – 6.62)
    // =====================================================================
    const A2 = 6.42, A3 = 11.78, A4 = 18.82, A5 = 23.12, A6 = 25.98;
    if (t < A2 + 0.40) {
      const out = t > A2 ? easeInOut(prog(A2, A2 + 0.40)) : 0;
      g.save();
      g.translate(0, -out * H);

      // --- dark problem half ---
      drawDarkBg(0.5);
      const flip = easeInOut(prog(2.95, 3.35));

      if (flip < 1) {
        g.save();
        g.globalAlpha = 1 - easeOut(prog(2.95, 3.18));
        g.translate(0, -flip * 260);
        const pPill = 0.5 + 0.5 * easeOut(prog(0, 0.3));
        g.save(); g.globalAlpha = pPill;
        drawPill(W / 2, 250, 'TELEGRAM ADS  ·  THE PROBLEM', 'rgba(255,255,255,0.10)', '#E5E7EB', 24, 30, 14, '#EF4444');
        g.restore();

        const l1 = 0.3 + 0.7 * easeOut(prog(0.05, 0.5));
        const l2 = easeOut(prog(0.45, 0.95));
        const l3 = easeOutBack(prog(1.45, 1.95));
        const l4 = easeOut(prog(1.95, 2.45));
        g.save(); g.globalAlpha = l1; g.translate(0, (1 - l1) * 40);
        txt('Most trading', W / 2, 560, '800 104px ' + F, '#F7F7F5', 'center'); g.restore();
        g.save(); g.globalAlpha = l2; g.translate(0, (1 - l2) * 40);
        txt('channels', W / 2, 680, '800 104px ' + F, '#F7F7F5', 'center'); g.restore();
        if (l3 > 0.01) {
          g.save(); g.globalAlpha = cl(l3 * 1.4);
          g.translate(W / 2, 830); const s = 0.86 + 0.14 * l3; g.scale(s, s);
          txt('burn ad budget', 0, 0, 'italic 700 112px Georgia, "Times New Roman", serif', '#F87171', 'center');
          // strike line drawing across
          const sp = easeOut(prog(1.85, 2.35));
          g.fillStyle = '#EF4444';
          roundRectPath(-330, -4, 660 * sp, 9, 4); g.fill();
          g.restore();
        }
        g.save(); g.globalAlpha = l4; g.translate(0, (1 - l4) * 30);
        txt('for weak returns.', W / 2, 960, '700 72px ' + F, '#D1D5DB', 'center'); g.restore();

        // megaphone sticker + confused stick figure accents
        const pm = easeOutBack(prog(0.7, 1.3));
        if (pm > 0.01) {
          g.save(); g.globalAlpha = cl(pm);
          drawContain(A.megaphone, 215, 1290 + Math.sin(t * 2.1) * 8, 330 * pm, 330 * pm, -0.18 + Math.sin(t * 3) * 0.03);
          g.restore();
        }
        const ps = easeOut(prog(1.2, 1.8));
        if (ps > 0.01) {
          g.save(); g.globalAlpha = ps * 0.95;
          drawContain(A.stickThinking, 850, 1300 + Math.sin(t * 1.8 + 1) * 8, 250, 300 * ps);
          g.restore();
        }
        // falling "budget" chips
        const chips = [['$', 420, 1180], ['TON', 560, 1260], ['$', 470, 1400]];
        chips.forEach((c, i) => {
          const pc = easeOut(prog(1.6 + i * 0.15, 2.2 + i * 0.15));
          if (pc <= 0.01) return;
          g.save(); g.globalAlpha = pc * 0.9;
          const yy = c[2] + (t - 1.6) * 40;
          drawPill(c[1], yy, c[0], 'rgba(239,68,68,0.18)', '#FCA5A5', 26, 20, 10);
          g.restore();
        });
        const pf = easeOut(prog(2.2, 2.6));
        g.save(); g.globalAlpha = pf * 0.8;
        txt('Spend goes up. Joins don’t follow.', W / 2, 1600, '600 34px ' + F, '#9CA3AF', 'center');
        g.restore();
        g.restore();
      }

      // --- light answer half, revealed by upward wipe ---
      if (flip > 0) {
        g.save();
        g.beginPath();
        g.rect(0, H * (1 - flip), W, H * flip + 2);
        g.clip();
        drawEditorialBg('#F7F7F5', 0.2);
        g.save();
        g.globalCompositeOperation = 'multiply';
        drawCover(A.bgPastel, 0, 0, W, H, 0.55);
        g.restore();

        const q1 = easeOut(prog(3.15, 3.6));
        g.save(); g.globalAlpha = q1;
        drawPill(W / 2, 250, 'VERIFIED CASE STUDY  ·  TELESADS.COM', '#14213D', '#FFFFFF', 23, 30, 14, '#229ED9');
        g.restore();

        g.save(); g.globalAlpha = q1; g.translate(0, (1 - q1) * 40);
        txt('TELES ADS added', W / 2, 470, '800 84px ' + F, '#111318', 'center');
        g.restore();

        const cp = easeOut(prog(3.55, 4.75));
        const q2 = easeOutBack(prog(3.4, 4.0));
        if (q2 > 0.01) {
          g.save(); g.globalAlpha = cl(q2 * 1.4);
          g.translate(W / 2, 680); const s = 0.85 + 0.15 * q2; g.scale(s, s);
          const n = Math.round(7800 * cp);
          txt('+' + n.toLocaleString('en-US'), 0, 0, '900 210px ' + F, '#16A34A', 'center');
          g.restore();
        }
        const q3 = easeOut(prog(4.3, 4.8));
        g.save(); g.globalAlpha = q3; g.translate(0, (1 - q3) * 30);
        txt('real subscribers in 12 days', W / 2, 850, 'italic 700 70px Georgia, "Times New Roman", serif', '#1D7ED6', 'center');
        g.restore();

        // teaser card: real before header -> after header
        const qc = easeOutBack(prog(4.6, 5.25));
        if (qc > 0.01) {
          g.save(); g.globalAlpha = cl(qc * 1.4);
          const cy = 1180 + (1 - qc) * 70;
          drawCard(90, cy - 150, 900, 300, 36, '#FFFFFF', 44, 20, 0.13);
          const hw = 380, hh = 120;
          const cropHdr = (img, x, y) => {
            g.save();
            roundRectPath(x, y, hw, hh, 20); g.fillStyle = '#11161F'; g.fill(); g.clip();
            g.drawImage(img, Math.round(img.width * 0.12), Math.round(img.height * 0.040), Math.round(img.width * 0.74), Math.round(img.height * 0.092), x, y, hw, hh);
            g.restore();
          };
          cropHdr(A.beforeScreen, 130, cy - 60);
          cropHdr(A.afterScreen, 570, cy - 60);
          txt('SEP 30  ·  BEFORE', 130 + hw / 2, cy + 100, '700 22px ' + F, '#B45309', 'center');
          txt('OCT 11  ·  AFTER', 570 + hw / 2, cy + 100, '700 22px ' + F, '#15803D', 'center');
          // arrow badge
          g.save(); g.translate(540, cy);
          g.beginPath(); g.arc(0, 0, 40, 0, Math.PI * 2); g.fillStyle = '#16A34A'; g.fill();
          txt('→', 0, 2, '900 44px ' + F, '#FFFFFF', 'center');
          g.restore();
          g.drawImage(A.verifiedBadge, 900, cy - 200, 110, 110);
          g.restore();
        }
        const qf = easeOut(prog(5.3, 5.8));
        g.save(); g.globalAlpha = qf * 0.85;
        txt('How? Let’s break down the system behind it.', W / 2, 1500, '600 34px ' + F, '#4B5563', 'center');
        g.restore();
        const qsp = easeOut(prog(4.9, 5.5));
        g.save(); g.globalAlpha = qsp * 0.7; g.translate(150, 640); g.rotate(t * 0.5);
        g.drawImage(A.sparkleWhite, -40, -40, 80, 80); g.restore();
        g.restore();
      }
      g.restore();
    }

    // =====================================================================
    // ACT 2 — STARTING POINT / CHALLENGE (6.42 – 12.18)
    // =====================================================================
    if (t >= A2 && t < A3 + 0.40) {
      const inn = t < A2 + 0.40 ? 1 - easeInOut(prog(A2, A2 + 0.40)) : 0;
      const out = t > A3 ? easeInOut(prog(A3, A3 + 0.40)) : 0;
      g.save();
      g.translate(-out * W, inn * H);
      drawEditorialBg('#F7F7F5', 0.16);
      const wash = g.createRadialGradient(W / 2, 260, 40, W / 2, 260, 680);
      wash.addColorStop(0, 'rgba(34, 158, 217, 0.11)');
      wash.addColorStop(1, 'rgba(34, 158, 217, 0)');
      g.fillStyle = wash; g.fillRect(0, 0, W, 900);

      const ph = easeOut(prog(6.6, 7.05));
      g.save(); g.globalAlpha = ph;
      txt('ACT 02  ·  THE STARTING POINT', W / 2, 150, '700 24px ' + F, '#229ED9', 'center');
      txt('Trading Signals', W / 2, 225, '800 72px ' + F, '#111318', 'center');
      g.restore();
      const pd = easeOutBack(prog(6.9, 7.4));
      if (pd > 0.01) { g.save(); g.globalAlpha = cl(pd * 1.4); drawPill(W / 2, 305, 'SEP 30, 2026  ·  DAY 1 OF 12', '#FEF3C7', '#B45309', 23, 26, 12); g.restore(); }

      // phone
      const pp = easeOut(prog(6.7, 7.35));
      const floatY = Math.sin((t - 6.7) * 2.2) * 6;
      const phoneCx = 350, phoneCy = 850 + (1 - pp) * 90 + floatY;
      g.save(); g.globalAlpha = pp;
      drawPhoneScreen(A.beforeScreen, phoneCx, phoneCy, 470, 960, -2.0);
      g.restore();
      g.save(); g.globalAlpha = pp;
      drawPill(phoneCx, phoneCy + 520, 'REAL SCREENSHOT  ·  BEFORE', '#1F2937', '#E5E7EB', 20, 20, 9);
      g.restore();

      // magnifier callout on right
      const pm = easeOutBack(prog(7.45, 8.0));
      if (pm > 0.01) {
        g.save(); g.globalAlpha = cl(pm);
        g.setLineDash([8, 8]); g.strokeStyle = '#EF4444'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(phoneCx + 120, phoneCy - 400); g.lineTo(640, 470); g.stroke();
        g.restore();
        drawHeaderMagnifier(A.beforeScreen, 600, 400, 420, 140, 'BEFORE', '#EF4444', '#FFFFFF', pm);
        drawContain(A.magnifier, 960, 560, 120 * cl(pm), 120 * cl(pm), 0.2, cl(pm));
      }

      // starting audience card
      const pa = easeOutBack(prog(8.0, 8.55));
      if (pa > 0.01) {
        g.save(); g.globalAlpha = cl(pa * 1.4);
        const y = 640 + (1 - pa) * 40;
        drawCard(620, y, 400, 230, 30, '#FFFFFF', 32, 16, 0.13);
        txt('STARTING AUDIENCE', 650, y + 50, '700 21px ' + F, '#6B7280');
        txt('132.7K', 648, y + 130, '900 92px ' + F, '#111318');
        txt('subscribers already', 650, y + 195, '600 24px ' + F, '#4B5563');
        g.restore();
      }

      // challenge card
      const pc = easeOut(prog(9.45, 10.05));
      if (pc > 0.01) {
        g.save(); g.globalAlpha = pc;
        const y = 1430 + (1 - pc) * 50;
        drawCard(60, y, 960, 330, 34, '#111318', 40, 18, 0.22, 'rgba(255,255,255,0.08)');
        txt('THE CHALLENGE', 110, y + 58, '800 24px ' + F, '#F87171');
        txt('Scale a 132.7K channel', 110, y + 130, '800 54px ' + F, '#FFFFFF');
        txt('without cost per join exploding.', 110, y + 196, '800 44px ' + F, '#FBBF24');
        txt('At this size, growth needs fresh, relevant audiences.', 110, y + 270, '600 28px ' + F, '#D1D5DB');
        drawContain(A.stickThinking, 940, y + 120, 110, 140, 0, pc);
        g.restore();
      }
      g.restore();
    }

    // =====================================================================
    // ACT 3 — STRATEGY LECTURE (11.78 – 19.22)
    // =====================================================================
    if (t >= A3 && t < A4 + 0.40) {
      const inn = t < A3 + 0.40 ? 1 - easeInOut(prog(A3, A3 + 0.40)) : 0;
      const out = t > A4 ? easeInOut(prog(A4, A4 + 0.40)) : 0;
      g.save();
      g.translate(inn * W - out * W, 0);
      drawEditorialBg('#F8FAFC', 0.14);

      const ph = easeOut(prog(11.95, 12.4));
      g.save(); g.globalAlpha = ph;
      txt('ACT 03  ·  MINI-LECTURE', W / 2, 140, '700 24px ' + F, '#229ED9', 'center');
      txt('The TELES ADS Playbook', W / 2, 215, '800 70px ' + F, '#111318', 'center');
      g.restore();

      // budget strip
      const pb = easeOutBack(prog(12.2, 12.7));
      if (pb > 0.01) {
        g.save(); g.globalAlpha = cl(pb * 1.4);
        drawCard(90, 270, 900, 110, 28, '#14213D', 30, 14, 0.2, null);
        txt('BUDGET', 130, 325, '700 22px ' + F, '#93C5FD');
        txt('$5,607', 270, 326, '900 52px ' + F, '#FFFFFF');
        txt('3 × Elite Telegram Ads (TON) packages', 465, 326, '700 26px ' + F, '#E5E7EB');
        g.restore();
      }

      // four pillar cards 2x2 with numbered steps, connected by flow line
      const cards = [
        { at: 12.45, n: '01', title: '3 × Elite Packages', l1: 'Fixed-scope TON packages', l2: 'Budget stays verifiable', x: 60, y: 420, accent: '#229ED9' },
        { at: 13.55, n: '02', title: 'Mixed Ad Formats', l1: 'Test multiple angles,', l2: 'not one tired creative', x: 555, y: 420, accent: '#7C3AED' },
        { at: 14.55, n: '03', title: 'Landing Pages +', l1: 'Multi-account campaigns', l2: 'Beat audience fatigue', x: 60, y: 900, accent: '#EA580C' },
        { at: 16.80, n: '04', title: 'Daily Reports', l1: 'Cut losers fast,', l2: 'scale winners every 24h', x: 555, y: 900, accent: '#16A34A' },
      ];
      const cw = 465, ch = 440;

      // flow connectors behind cards
      const flow = easeOut(prog(13.0, 17.3));
      g.save();
      g.strokeStyle = 'rgba(34,158,217,0.55)'; g.lineWidth = 6; g.lineCap = 'round';
      g.setLineDash([16, 14]); g.lineDashOffset = -t * 40;
      const segs = [
        [[525, 640], [555, 640]],
        [[787, 860], [787, 900]],
        [[555, 1120], [525, 1120]],
      ];
      segs.forEach((s, i) => {
        const ps = cl(flow * 3 - i);
        if (ps <= 0) return;
        g.beginPath(); g.moveTo(s[0][0], s[0][1]);
        g.lineTo(s[0][0] + (s[1][0] - s[0][0]) * ps, s[0][1] + (s[1][1] - s[0][1]) * ps);
        g.stroke();
      });
      g.restore();

      cards.forEach((c, i) => {
        const p = easeOutBack(prog(c.at, c.at + 0.5));
        if (p <= 0.01) return;
        g.save();
        g.globalAlpha = cl(p * 1.4);
        const dy = (1 - p) * 60;
        const x = c.x, y = c.y + dy;
        // active highlight when its VO phrase is spoken
        drawCard(x, y, cw, ch, 32, '#FFFFFF', 36, 16, 0.13);
        // accent top bar
        g.save(); roundRectPath(x, y, cw, ch, 32); g.clip();
        g.fillStyle = c.accent; g.fillRect(x, y, cw, 12);
        g.restore();
        // number
        g.beginPath(); g.arc(x + 62, y + 76, 34, 0, Math.PI * 2); g.fillStyle = c.accent; g.fill();
        txt(c.n, x + 62, y + 78, '900 28px ' + F, '#FFFFFF', 'center');

        if (i === 2) {
          txt('Multiple', x + 34, y + 160, '800 44px ' + F, '#111318');
          txt('Landing Pages', x + 34, y + 212, '800 44px ' + F, '#111318');
        } else {
          txt(c.title, x + 34, y + 165, '800 42px ' + F, '#111318');
        }
        txt(c.l1, x + 34, y + (i === 2 ? 262 : 225), '600 27px ' + F, '#4B5563');
        txt(c.l2, x + 34, y + (i === 2 ? 300 : 263), '600 27px ' + F, '#4B5563');

        // icon area
        const icx = x + cw / 2, icy = y + 360;
        if (i === 0) {
          for (let k = 0; k < 3; k++) {
            const pk = easeOutBack(prog(c.at + 0.25 + k * 0.12, c.at + 0.65 + k * 0.12));
            if (pk <= 0.01) continue;
            g.save(); g.globalAlpha = cl(pk);
            const bx = x + 70 + k * 115, by = y + 318 + (1 - pk) * 30;
            roundRectPath(bx, by, 100, 84, 16); g.fillStyle = k === 2 ? '#14213D' : '#E0F2FE'; g.fill();
            txt('ELITE', bx + 50, by + 32, '800 20px ' + F, k === 2 ? '#FFFFFF' : '#1D4ED8', 'center');
            txt('TON', bx + 50, by + 60, '700 18px ' + F, k === 2 ? '#93C5FD' : '#3B82F6', 'center');
            g.restore();
          }
        } else if (i === 1) {
          // three mini ad-format tiles
          const labels = ['TEXT', 'IMAGE', 'VIDEO'];
          labels.forEach((lb, k) => {
            const pk = easeOutBack(prog(c.at + 0.25 + k * 0.12, c.at + 0.65 + k * 0.12));
            if (pk <= 0.01) return;
            g.save(); g.globalAlpha = cl(pk);
            const bx = x + 48 + k * 128, by = y + 312 + (1 - pk) * 30;
            roundRectPath(bx, by, 112, 92, 14); g.fillStyle = '#F3E8FF'; g.fill();
            g.strokeStyle = '#C4B5FD'; g.lineWidth = 2; g.stroke();
            if (k === 0) { for (let q = 0; q < 3; q++) { g.fillStyle = '#7C3AED'; g.fillRect(bx + 18, by + 16 + q * 12, 76 - q * 18, 6); } }
            if (k === 1) { roundRectPath(bx + 18, by + 12, 76, 36, 6); g.fillStyle = '#A78BFA'; g.fill(); }
            if (k === 2) { g.beginPath(); g.moveTo(bx + 46, by + 14); g.lineTo(bx + 72, by + 30); g.lineTo(bx + 46, by + 46); g.closePath(); g.fillStyle = '#7C3AED'; g.fill(); }
            txt(lb, bx + 56, by + 72, '800 17px ' + F, '#6D28D9', 'center');
            g.restore();
          });
        } else if (i === 2) {
          drawContain(A.folderBlue, x + 120, y + 372, 130, 110);
          // landing page thumbnails
          for (let k = 0; k < 3; k++) {
            const pk = easeOutBack(prog(c.at + 0.3 + k * 0.12, c.at + 0.7 + k * 0.12));
            if (pk <= 0.01) continue;
            g.save(); g.globalAlpha = cl(pk);
            const bx = x + 215 + k * 72, by = y + 326 + (1 - pk) * 24;
            roundRectPath(bx, by, 62, 88, 10); g.fillStyle = '#FFFFFF'; g.fill();
            g.strokeStyle = '#FDBA74'; g.lineWidth = 3; g.stroke();
            g.fillStyle = '#FDBA74'; g.fillRect(bx + 10, by + 12, 42, 8);
            g.fillStyle = '#FED7AA'; g.fillRect(bx + 10, by + 28, 42, 6); g.fillRect(bx + 10, by + 40, 30, 6);
            roundRectPath(bx + 10, by + 62, 42, 14, 7); g.fillStyle = '#EA580C'; g.fill();
            g.restore();
          }
        } else {
          // mini daily bars with one loser cut and winner scaled
          const days = [0.45, 0.62, 0.38, 0.75, 0.55, 0.9];
          days.forEach((v, k) => {
            const pk = easeOut(prog(c.at + 0.25 + k * 0.08, c.at + 0.6 + k * 0.08));
            const bx = x + 60 + k * 60, base = y + 405;
            const bh = 90 * v * pk;
            const loser = k === 2;
            roundRectPath(bx, base - bh, 40, bh, 8);
            g.fillStyle = loser ? '#FCA5A5' : (k === 5 ? '#16A34A' : '#86EFAC');
            g.fill();
            if (loser && pk > 0.9) txt('✕', bx + 20, base - bh - 18, '900 24px ' + F, '#DC2626', 'center');
          });
        }
        g.restore();
      });

      // bottom: Telegram ad preview variants + lesson line
      const pads = easeOut(prog(17.55, 18.1));
      if (pads > 0.01) {
        const variants = [
          ['AD A', 'Signal alerts for traders', '#229ED9'],
          ['AD B', 'Daily market setups', '#7C3AED'],
          ['AD C', 'Join Trading Signals', '#16A34A'],
        ];
        variants.forEach((v, k) => {
          const pk = easeOut(prog(17.55 + k * 0.12, 18.1 + k * 0.12));
          if (pk <= 0.01) return;
          drawAdPreview(60 + k * 325, 1385, 310, 250, v[0], v[1], v[2], pk);
        });
        const pl = easeOut(prog(18.0, 18.45));
        g.save(); g.globalAlpha = pl;
        txt('AD PREVIEW VARIANTS  ·  TESTED SIDE BY SIDE', W / 2, 1690, '700 24px ' + F, '#6B7280', 'center');
        g.restore();
      }
      // lesson caption appears with daily reports
      const ples = easeOut(prog(16.9, 17.4));
      if (pads < 0.05) {
        g.save(); g.globalAlpha = ples;
        drawPill(W / 2, 1450, 'LESSON: OPTIMIZE WHILE THE NUMBERS COME IN', '#DCFCE7', '#15803D', 26, 30, 16, '#16A34A');
        g.restore();
      }
      g.restore();
    }

    // =====================================================================
    // ACT 4 — PROOF / AFTER REVEAL (18.82 – 23.45)
    // =====================================================================
    if (t >= A4 && t < A5 + 0.33) {
      const inn = t < A4 + 0.40 ? 1 - easeInOut(prog(A4, A4 + 0.40)) : 0;
      g.save();
      g.translate(inn * W, 0);
      drawEditorialBg('#F8FAFC', 0.14);
      const glow = g.createRadialGradient(540, 700, 40, 540, 700, 560);
      glow.addColorStop(0, 'rgba(22, 163, 74, 0.15)');
      glow.addColorStop(1, 'rgba(22, 163, 74, 0)');
      g.fillStyle = glow; g.fillRect(0, 0, W, 1300);

      // phase A: after reveal (until 20.95), phase B: comparison
      const toB = easeInOut(prog(20.85, 21.35));

      const pTop = easeOut(prog(19.0, 19.45));
      g.save(); g.globalAlpha = pTop;
      drawPill(W / 2, 150, '12 DAYS LATER  ·  OCT 11, 2026  ·  VERIFIED AFTER', '#DCFCE7', '#15803D', 23, 28, 13, '#16A34A');
      g.restore();

      if (toB < 1) {
        g.save();
        g.globalAlpha = 1 - toB;
        g.translate(-toB * W, 0);
        const pp = easeOut(prog(19.0, 19.65));
        const fy = Math.sin((t - 19) * 2.3) * 6;
        drawPhoneScreen(A.afterScreen, 330, 900 + (1 - pp) * 90 + fy, 470, 960, 1.5, 'rgba(22,163,74,0.30)');
        const pb = easeOutBack(prog(19.6, 20.1));
        if (pb > 0.01) { g.save(); g.globalAlpha = cl(pb); g.drawImage(A.verifiedBadge, 500, 380, 120, 120); g.restore(); }
        const pm = easeOutBack(prog(19.75, 20.3));
        if (pm > 0.01) {
          drawHeaderMagnifier(A.afterScreen, 590, 520, 440, 145, 'AFTER', '#16A34A', '#FFFFFF', pm);
          g.save(); g.globalAlpha = cl(pm);
          const y = 740;
          drawCard(610, y, 420, 250, 30, '#FFFFFF', 34, 16, 0.14);
          txt('NOW AT', 640, y + 52, '700 22px ' + F, '#6B7280');
          txt('140.5K', 638, y + 135, '900 96px ' + F, '#16A34A');
          txt('subscribers', 640, y + 210, '600 26px ' + F, '#4B5563');
          g.restore();
        }
        g.restore();
      }

      if (toB > 0) {
        g.save();
        g.globalAlpha = toB;
        g.translate((1 - toB) * W, 0);
        txt('BEFORE  vs  AFTER', W / 2, 235, '800 60px ' + F, '#111318', 'center');
        const fy = Math.sin((t - 21) * 2.2) * 5;
        drawPhoneScreen(A.beforeScreen, 285, 700 + fy, 380, 780, -3);
        drawPhoneScreen(A.afterScreen, 795, 700 - fy, 380, 780, 3, 'rgba(22,163,74,0.28)');
        drawPill(285, 1125, 'BEFORE · 132.7K', '#1F2937', '#E5E7EB', 22, 22, 10);
        drawPill(795, 1125, 'AFTER · 140.5K', '#16A34A', '#FFFFFF', 22, 22, 10);
        const pa = easeOutBack(prog(21.2, 21.65));
        if (pa > 0.01) {
          g.save(); g.translate(540, 690); g.scale(pa, pa);
          g.beginPath(); g.arc(0, 0, 46, 0, Math.PI * 2); g.fillStyle = '#FFFFFF'; g.fill();
          g.strokeStyle = '#16A34A'; g.lineWidth = 4; g.stroke();
          txt('→', 0, 2, '900 50px ' + F, '#16A34A', 'center');
          g.restore();
        }

        // growth curve card
        const pc = easeOut(prog(21.35, 21.8));
        if (pc > 0.01) {
          g.save(); g.globalAlpha = pc;
          const y = 1210 + (1 - pc) * 50;
          drawCard(60, y, 960, 540, 36, '#FFFFFF', 42, 18, 0.13);
          txt('SUBSCRIBER GROWTH  ·  SEP 30 → OCT 11', 110, y + 60, '700 23px ' + F, '#15803D');
          const cp = easeOut(prog(21.45, 22.25));
          const n = Math.round(7800 * cp);
          txt('+' + n.toLocaleString('en-US'), 106, y + 160, '900 120px ' + F, '#16A34A');
          txt('members', 560, y + 175, '700 40px ' + F, '#111318');

          // curve
          const sx0 = 130, sy0 = y + 470, sw = 520, sh = 200;
          g.save();
          g.strokeStyle = 'rgba(15,23,42,0.08)'; g.lineWidth = 2;
          for (let k = 0; k <= 3; k++) { const yy = sy0 - (sh / 3) * k; g.beginPath(); g.moveTo(sx0, yy); g.lineTo(sx0 + sw, yy); g.stroke(); }
          g.restore();
          const pts = [[0, 0.06], [0.16, 0.14], [0.32, 0.27], [0.48, 0.40], [0.64, 0.58], [0.80, 0.76], [1, 0.96]];
          const dp = easeInOut(prog(21.4, 22.7));
          const maxIdx = dp * (pts.length - 1);
          g.save();
          g.beginPath();
          g.moveTo(sx0, sy0 - pts[0][1] * sh);
          let lx = sx0, ly = sy0 - pts[0][1] * sh;
          for (let i = 1; i < pts.length; i++) {
            if (i <= maxIdx) { lx = sx0 + pts[i][0] * sw; ly = sy0 - pts[i][1] * sh; g.lineTo(lx, ly); }
            else { const f = maxIdx - (i - 1); if (f > 0) { lx = sx0 + (pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f) * sw; ly = sy0 - (pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f) * sh; g.lineTo(lx, ly); } break; }
          }
          g.strokeStyle = '#16A34A'; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
          g.lineTo(lx, sy0 + 10); g.lineTo(sx0, sy0 + 10); g.closePath();
          const ag = g.createLinearGradient(0, sy0 - sh, 0, sy0 + 10);
          ag.addColorStop(0, 'rgba(22,163,74,0.28)'); ag.addColorStop(1, 'rgba(22,163,74,0)');
          g.fillStyle = ag; g.fill();
          g.beginPath(); g.arc(lx, ly, 12, 0, Math.PI * 2); g.fillStyle = '#16A34A'; g.fill();
          g.beginPath(); g.arc(lx, ly, 22, 0, Math.PI * 2); g.fillStyle = 'rgba(22,163,74,0.22)'; g.fill();
          g.restore();
          txt('132.7K', sx0, sy0 + 42, '700 24px ' + F, '#6B7280', 'center');
          txt('140.5K', sx0 + sw - 10, sy0 + 42, '700 24px ' + F, '#15803D', 'center');

          // right stat chips
          const chips = [['+5.9%', 'GROWTH', '#DCFCE7', '#15803D'], ['12 DAYS', 'SEP 30 – OCT 11', '#E0F2FE', '#1D4ED8']];
          chips.forEach((c, k) => {
            const pk = easeOutBack(prog(22.0 + k * 0.2, 22.45 + k * 0.2));
            if (pk <= 0.01) return;
            g.save(); g.globalAlpha = cl(pk * 1.4);
            const cy = y + 40 + k * 146 + (1 - pk) * 30;
            roundRectPath(745, cy, 235, 130, 24); g.fillStyle = c[2]; g.fill();
            txt(c[0], 862, cy + 52, '900 46px ' + F, c[3], 'center');
            txt(c[1], 862, cy + 100, '700 20px ' + F, c[3], 'center');
            g.restore();
          });
          g.restore();
        }
      }
      g.restore();
    }

    // =====================================================================
    // ACT 5 — THE MATH / TAKEAWAY (23.12 – 26.50)
    // =====================================================================
    if (t >= A5 && t < A6 + 0.52) {
      const out = t > A6 ? easeInOut(prog(A6, A6 + 0.52)) : 0;
      g.save();
      g.globalAlpha = 1;
      drawDarkBg(0.45);
      // flash in
      const fin = easeOut(prog(A5, A5 + 0.33));

      g.save(); g.globalAlpha = fin;
      drawPill(W / 2, 250, 'ACT 05  ·  THE MATH', 'rgba(255,255,255,0.08)', '#D1D5DB', 23, 28, 13, '#229ED9');
      txt('The unit economics', W / 2, 360, '800 72px ' + F, '#F7F7F5', 'center');
      g.restore();

      // equation row: $5,607  ÷  +7,800  =  ~$0.72
      const items = [
        { at: 23.25, big: '$5,607', small: 'PACKAGE VALUE', x: 150, fill: 'rgba(255,255,255,0.07)', fg: '#FFFFFF', sub: '#9CA3AF' },
        { at: 23.45, big: '+7,800', small: 'REAL JOINS', x: 640, fill: 'rgba(22,163,74,0.16)', fg: '#4ADE80', sub: '#86EFAC' },
      ];
      items.forEach((c) => {
        const p = easeOutBack(prog(c.at, c.at + 0.45));
        if (p <= 0.01) return;
        g.save(); g.globalAlpha = cl(p * 1.4);
        const y = 500 + (1 - p) * 40;
        roundRectPath(c.x, y, 290, 300, 32); g.fillStyle = c.fill; g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 2; g.stroke();
        txt(c.big, c.x + 145, y + 135, '900 76px ' + F, c.fg, 'center');
        txt(c.small, c.x + 145, y + 225, '700 24px ' + F, c.sub, 'center');
        g.restore();
      });
      const pop1 = easeOut(prog(23.4, 23.7));
      g.save(); g.globalAlpha = pop1; txt('÷', 540, 650, '700 72px ' + F, '#9CA3AF', 'center'); g.restore();

      const p3 = easeOutBack(prog(23.55, 24.15));
      if (p3 > 0.01) {
        g.save(); g.globalAlpha = cl(p3 * 1.4);
        const y = 860 + (1 - p3) * 50;
        g.save();
        g.shadowColor = 'rgba(37, 99, 235, 0.45)'; g.shadowBlur = 50; g.shadowOffsetY = 18;
        roundRectPath(60, y, 960, 330, 36); g.fillStyle = '#2563EB'; g.fill();
        g.restore();
        txt('COST PER ADDED MEMBER', 110, y + 64, '700 26px ' + F, '#BFDBFE');
        // Locked string: never derived from a counter, so it can never show ~$0.71
        txt('~$0.72', 106, y + 200, '900 170px ' + F, '#FFFFFF');
        txt('across', 745, y + 150, '700 32px ' + F, '#DBEAFE');
        txt('$5,607', 745, y + 196, '800 40px ' + F, '#FFFFFF');
        txt('(3 × Elite)', 745, y + 244, '600 28px ' + F, '#BFDBFE');
        g.restore();
      }

      // takeaway line
      const pl = easeOut(prog(24.65, 25.2));
      if (pl > 0.01) {
        g.save(); g.globalAlpha = pl;
        g.translate(0, (1 - pl) * 30);
        txt('Real Telegram growth isn’t luck —', W / 2, 1340, '700 54px ' + F, '#F7F7F5', 'center');
        const p2 = easeOut(prog(25.0, 25.5));
        g.save(); g.globalAlpha = p2;
        txt('it’s systemized testing.', W / 2, 1425, 'italic 700 66px Georgia, "Times New Roman", serif', '#60A5FA', 'center');
        g.restore();
        g.restore();
      }
      const pr = easeOut(prog(25.2, 25.6));
      g.save(); g.globalAlpha = pr;
      roundRectPath(95, 1540, 890, 92, 46); g.fillStyle = 'rgba(255,255,255,0.07)'; g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.14)'; g.lineWidth = 2; g.stroke();
      txt('132.7K → 140.5K   ·   +7,800 MEMBERS   ·   ~$0.72 / MEMBER', W / 2, 1587, '700 26px ' + F, '#E5E7EB', 'center');
      g.restore();

      g.save(); g.globalAlpha = 0.18; g.translate(930, 300); g.rotate(t * 0.5);
      g.drawImage(A.sparkleWhite, -80, -80, 160, 160); g.restore();

      if (out > 0) { g.fillStyle = 'rgba(236,239,243,' + out + ')'; g.fillRect(0, 0, W, H); }
      g.restore();
    }

    // =====================================================================
    // ACT 6 — MANDATORY OFFICIAL LOGO OUTRO (25.98 – 30.60)
    // =====================================================================
    if (t >= A6) {
      const pIn = easeOut(prog(A6 + 0.1, A6 + 0.7));
      const pText = easeOut(prog(A6 + 0.45, A6 + 1.05));
      const pCta = easeOutBack(prog(A6 + 0.75, A6 + 1.35));

      const bgGrad = g.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#EAEEF2');
      bgGrad.addColorStop(0.45, '#EFF1F4');
      bgGrad.addColorStop(1, '#E5E9EE');
      g.fillStyle = bgGrad; g.fillRect(0, 0, W, H);
      drawCover(A.bgGridCross, 0, 0, W, H, 0.18);
      const halo = g.createRadialGradient(W / 2, 760, 120, W / 2, 760, 480);
      halo.addColorStop(0, 'rgba(239, 241, 244, 0.96)');
      halo.addColorStop(0.65, 'rgba(239, 241, 244, 0.72)');
      halo.addColorStop(1, 'rgba(239, 241, 244, 0)');
      g.fillStyle = halo; g.fillRect(0, 220, W, 1080);

      g.save();
      const logoS = 0.84 + 0.16 * pIn;
      const tileW = 440;
      const tileH = tileW * (A.officialLogo.height / A.officialLogo.width);
      g.translate(W / 2, 760 + (1 - pIn) * 35);
      g.scale(logoS, logoS);
      g.globalAlpha = cl(pIn * 1.4);
      g.save();
      g.shadowColor = 'rgba(15, 23, 42, 0.30)';
      g.shadowBlur = 54;
      g.shadowOffsetY = 28;
      g.drawImage(A.officialLogo, -tileW / 2, -tileH / 2, tileW, tileH);
      g.restore();
      g.drawImage(A.officialLogo, -tileW / 2, -tileH / 2, tileW, tileH);
      g.restore();

      g.save();
      g.globalAlpha = pText;
      txt('TELES ADS', W / 2, 1185 + (1 - pText) * 28, '900 84px ' + F, '#111318', 'center');
      txt('TELEGRAM-FIRST ADVERTISING & GROWTH', W / 2, 1255 + (1 - pText) * 28, '700 26px ' + F, '#4B5563', 'center');
      g.restore();

      if (pCta > 0.01) {
        g.save();
        g.globalAlpha = cl(pCta * 1.4);
        g.translate(W / 2, 1405);
        const s = 0.88 + 0.12 * pCta; g.scale(s, s);
        g.save();
        g.shadowColor = 'rgba(20, 33, 61, 0.28)'; g.shadowBlur = 34; g.shadowOffsetY = 14;
        roundRectPath(-260, -48, 520, 96, 48); g.fillStyle = '#14213D'; g.fill();
        g.restore();
        txt('telesads.com', 0, 2, '800 40px ' + F, '#FFFFFF', 'center');
        g.restore();

        g.save(); g.globalAlpha = pText * 0.85;
        txt('@TelesAdsx  ·  Telegram: @TeIeAd', W / 2, 1515, '700 28px ' + F, '#4B5563', 'center');
        g.restore();
      }
    }
  },
});
