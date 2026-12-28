// TELES ADS — 15-Second Reverse-Engineered Vertical Promo (1080x1920, 30fps)
// Pure-code Director film: Editorial Grid -> Data Proof -> SaaS Bento UI -> Dark Kinetic -> Brand Outro

function clamp(v, a = 0, b = 1) { return Math.max(a, Math.min(b, v)); }
function easeOutCubic(p) { p = clamp(p); return 1 - Math.pow(1 - p, 3); }
function easeInOutCubic(p) { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
function springPop(p) {
  p = clamp(p);
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  return 1 - Math.exp(-7.2 * p) * Math.cos(10.5 * p);
}

function roundRect(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function drawArchGrid(g, offsetY, dark = false) {
  const W = 1080, H = 1920, step = 64;
  g.fillStyle = dark ? '#0B0B0D' : '#EAEAE3';
  g.fillRect(0, 0, W, H);

  g.strokeStyle = dark ? 'rgba(255,255,255,0.055)' : '#E0E0D8';
  g.lineWidth = 1;
  const startY = ((offsetY % step) + step) % step;
  g.beginPath();
  for (let x = 0; x <= W; x += step) {
    g.moveTo(x + 0.5, 0);
    g.lineTo(x + 0.5, H);
  }
  for (let y = startY; y <= H; y += step) {
    g.moveTo(0, y + 0.5);
    g.lineTo(W, y + 0.5);
  }
  g.stroke();

  // Engineering crosshairs every 256px
  g.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : '#C6C6BC';
  g.lineWidth = 1.5;
  const major = 256;
  const my0 = ((offsetY % major) + major) % major;
  for (let x = 128; x < W; x += major) {
    for (let y = my0; y < H; y += major) {
      g.beginPath();
      g.moveTo(x - 7, y); g.lineTo(x + 7, y);
      g.moveTo(x, y - 7); g.lineTo(x, y + 7);
      g.stroke();
    }
  }
}

function drawCornerAnchors(g, t, color = '#141820', alpha = 0.85) {
  g.save();
  g.globalAlpha = alpha;
  g.fillStyle = color;
  const sway = Math.sin(t * 2.2) * 4;
  // Top-left stylized leaf/geometric anchor
  g.beginPath();
  g.moveTo(54, 140);
  g.bezierCurveTo(85, 118 + sway, 128, 126, 138, 152);
  g.bezierCurveTo(106, 166, 74, 162, 54, 140);
  g.fill();
  // Bottom-right stylized leaf/geometric anchor
  g.beginPath();
  g.moveTo(1026, 1740);
  g.bezierCurveTo(995, 1762 - sway, 952, 1754, 942, 1728);
  g.bezierCurveTo(974, 1714, 1006, 1718, 1026, 1740);
  g.fill();
  g.restore();
}

function drawTelegramPlane(g, cx, cy, size, fill = '#FFFFFF') {
  g.save();
  g.translate(cx, cy);
  const s = size / 100;
  g.scale(s, s);
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(46, -34);
  g.lineTo(-48, 2);
  g.lineTo(-14, 14);
  g.lineTo(30, -18);
  g.lineTo(-4, 20);
  g.lineTo(-2, 42);
  g.lineTo(14, 26);
  g.lineTo(34, 38);
  g.closePath();
  g.fill();
  g.restore();
}

function drawCursor(g, x, y, press = 0) {
  g.save();
  g.translate(x, y);
  const sc = 1 - press * 0.14;
  g.scale(sc, sc);
  g.shadowColor = 'rgba(15,23,42,0.28)';
  g.shadowBlur = 16;
  g.shadowOffsetX = 4;
  g.shadowOffsetY = 8;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(0, 56);
  g.lineTo(15, 42);
  g.lineTo(27, 66);
  g.lineTo(36, 61);
  g.lineTo(24, 37);
  g.lineTo(43, 37);
  g.closePath();
  g.fillStyle = '#111318';
  g.fill();
  g.lineWidth = 3.5;
  g.strokeStyle = '#FFFFFF';
  g.stroke();
  g.restore();
}

function drawSparkles(g, cx, cy, p, color = '#16A34A') {
  if (p <= 0 || p >= 1) return;
  g.save();
  g.strokeStyle = color;
  g.lineWidth = 4.5 * (1 - p * 0.6);
  g.lineCap = 'round';
  g.globalAlpha = clamp(1 - p);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.25;
    const r0 = 56 + 26 * easeOutCubic(p);
    const r1 = r0 + 26 * (1 - p * 0.5);
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    g.stroke();
  }
  g.restore();
}

film({
  title: 'TELES ADS 15s Promo',
  seconds: 15,
  stage: '2d',
  size: [1080, 1920],
  look: { light: 'day', floor: '#EAEAE3', accent: '#229ED9' },
  lens: { blur: 0.25, bloom: 0.12, exposure: 0.96, grain: 0.014, vignette: 0.16, saturation: 1.04 },
  follows: {
    'orb.sway': { of: 'hook.slam', swing: 1.6, damp: 0.24, gain: 18 },
    'card.settle': { of: 'bento.live', swing: 2.0, damp: 0.28, gain: 10 }
  },
  light: {
    key: [{ t: 0, v: 0.95 }, { t: 6.7, v: 0.95 }, { t: 10.8, v: 1.05 }, { t: 13.2, v: 1.0 }]
  },
  focus: [{ t: 0, on: 'hero' }],
  moves: {
    'hook.slam': [
      { t: 0, v: 0 },
      { t: 0.62, v: 0 },
      { t: 0.96, v: 1, ease: 'launch', pull: 0.1, sound: 'thud', db: -2 }
    ],
    'hook.sub': [
      { t: 0, v: 0 },
      { t: 1.35, v: 0 },
      { t: 1.72, v: 1, ease: 'out', sound: 'pop', db: -4 }
    ],
    'pan.y': [
      { t: 0, v: 0 },
      { t: 3.02, v: 0 },
      { t: 3.44, v: 1, ease: 'io', sound: 'whoosh-big', db: -2 }
    ],
    'data.count': [
      { t: 0, v: 0 },
      { t: 3.42, v: 0 },
      { t: 4.78, v: 1, ease: 'out', sound: 'pop', db: -5, at: 'land' }
    ],
    'data.bars': [
      { t: 0, v: 0 },
      { t: 4.15, v: 0 },
      { t: 5.35, v: 1, ease: 'out', sound: 'slide', db: -6 }
    ],
    'bento.wipe': [
      { t: 0, v: 0 },
      { t: 6.70, v: 0 },
      { t: 7.08, v: 1, ease: 'io', sound: 'whoosh', db: -3 }
    ],
    'cursor.move': [
      { t: 0, v: 0 },
      { t: 7.12, v: 0 },
      { t: 7.56, v: 1, ease: 'io', quiet: 'leads into click' }
    ],
    'cursor.click': [
      { t: 0, v: 0 },
      { t: 7.56, v: 0 },
      { t: 7.66, v: 1, ease: 'snap', sound: 'click', db: 0 },
      { t: 7.78, v: 0, ease: 'out', quiet: 'button release' }
    ],
    'bento.live': [
      { t: 0, v: 0 },
      { t: 7.68, v: 0 },
      { t: 8.05, v: 1, ease: 'out', sound: 'chime', db: -3 }
    ],
    'bento.kpi': [
      { t: 0, v: 0 },
      { t: 8.35, v: 0 },
      { t: 9.75, v: 1, ease: 'out', sound: 'pop', db: -4, at: 'land' }
    ],
    'climax.cut': [
      { t: 0, v: 0 },
      { t: 10.80, v: 0 },
      { t: 10.84, v: 1, ease: 'hold', sound: 'hit', db: 0 }
    ],
    'climax.red': [
      { t: 0, v: 0 },
      { t: 12.16, v: 0 },
      { t: 12.48, v: 1, ease: 'launch', pull: 0.12, sound: 'thud', db: 1 }
    ],
    'outro.in': [
      { t: 0, v: 0 },
      { t: 13.22, v: 0 },
      { t: 13.68, v: 1, ease: 'out', sound: 'chime', db: -2 }
    ]
  },
  camera: [
    { t: 0, pos: [540, 960], zoom: 1.0 },
    { t: 3.0, pos: [540, 960], zoom: 1.02 },
    { t: 6.7, pos: [540, 960], zoom: 1.0 },
    { t: 10.8, pos: [540, 960], zoom: 1.02 },
    { t: 13.2, pos: [540, 960], zoom: 1.04 },
    { t: 15.0, pos: [540, 960], zoom: 1.0 }
  ],
  sound: {
    bed: { s: 'air', db: -14 },
    hush: [[10.72, 10.86]],
    cues: [
      { t: 0.12, s: 'whoosh', db: -6, for: 'opening hook entrance' },
      { t: 3.65, s: 'tick', db: -7, pitch: 1.1, for: 'counter tick 1' },
      { t: 3.90, s: 'tick', db: -7, pitch: 1.2, for: 'counter tick 2' },
      { t: 4.15, s: 'tick', db: -7, pitch: 1.3, for: 'counter tick 3' },
      { t: 4.40, s: 'tick', db: -6, pitch: 1.4, for: 'counter tick 4' },
      { t: 5.55, s: 'pop', db: -6, pitch: 1.05, for: 'badge 1 Targeted' },
      { t: 5.72, s: 'pop', db: -6, pitch: 1.20, for: 'badge 2 Trackable' },
      { t: 5.90, s: 'pop', db: -5, pitch: 1.35, for: 'badge 3 Instant' },
      { t: 12.16, s: 'riser', db: -6, len: 0.55, for: 'riser into STRATEGY punch' }
    ]
  },
  setup() {},
  draw(t, m, D) {
    const W = 1080, H = 1920;

    // ==================== ACTS 1 & 2 (Continuous Vertical Whip-Pan Architectural Canvas) ====================
    if (t < 7.08) {
      const panY = m['pan.y'] * H;
      const panVel = (t > 3.04 && t < 3.42) ? Math.sin(clamp((t - 3.04) / 0.38) * Math.PI) : 0;

      D.layer(0.2, (g) => {
        drawArchGrid(g, -panY, false);
        drawCornerAnchors(g, t, '#141820', 0.85);
      });

      // ACT 1 CONTENT (scrolls upward as panY goes 0 -> 1920)
      D.layer(1.0, (g) => {
        if (panY >= H - 20) return;
        g.save();
        g.translate(0, -panY);

        // Top meta tag
        g.fillStyle = '#6B7280';
        g.font = '600 26px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'center';
        g.fillText('TELES ADS  •  TELEGRAM GROWTH ENGINE', W / 2, 235);

        // Hero 2.5D Emblem Circle (immediately visible on frame 0!)
        const orbY = 535 + Math.sin(t * 2.5) * 8 + (m['orb.sway'] || 0);
        g.save();
        g.shadowColor = 'rgba(20, 33, 61, 0.22)';
        g.shadowBlur = 42;
        g.shadowOffsetX = 14;
        g.shadowOffsetY = 22;
        const grad = g.createLinearGradient(W / 2 - 120, orbY - 120, W / 2 + 120, orbY + 120);
        grad.addColorStop(0, '#29B6F6');
        grad.addColorStop(1, '#1464A5');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(W / 2, orbY, 124, 0, Math.PI * 2);
        g.fill();
        g.restore();

        // Subtle dashed ring around emblem
        g.save();
        g.strokeStyle = 'rgba(20, 33, 61, 0.24)';
        g.lineWidth = 2.5;
        g.setLineDash([10, 10]);
        g.beginPath();
        g.arc(W / 2, orbY, 156, t * 0.4, t * 0.4 + Math.PI * 2);
        g.stroke();
        g.restore();

        drawTelegramPlane(g, W / 2 - 4, orbY + 2, 118, '#FFFFFF');

        // Navy Hook Pill "STOP GUESSING" (visible at t=0, subtle settle)
        const pillScale = 0.94 + 0.06 * easeOutCubic(clamp(t / 0.35));
        g.save();
        g.translate(W / 2, 795);
        g.scale(pillScale, pillScale);
        g.shadowColor = 'rgba(15, 23, 42, 0.20)';
        g.shadowBlur = 28;
        g.shadowOffsetX = 8;
        g.shadowOffsetY = 14;
        roundRect(g, -230, -46, 460, 92, 46);
        g.fillStyle = '#14213D';
        g.fill();
        g.shadowColor = 'transparent';
        // Lime accent dot
        g.fillStyle = '#84CC16';
        g.beginPath();
        g.arc(-176, 0, 11, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#F8FAFC';
        g.font = '800 38px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('STOP GUESSING', 14, 2);
        g.restore();

        // Main Headline Slam: "Telegram Ads"
        const s1 = clamp(m['hook.slam']);
        if (s1 > 0.001) {
          g.save();
          const yOff = (1 - s1) * 90;
          g.globalAlpha = clamp(s1 * 1.4);
          g.shadowColor = 'rgba(15, 23, 42, 0.14)';
          g.shadowBlur = 24;
          g.shadowOffsetX = 8;
          g.shadowOffsetY = 12;
          g.fillStyle = '#111318';
          g.font = '900 124px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('Telegram Ads', W / 2, 1020 + yOff);
          g.restore();
        }

        // Sub-headline Editorial Serif Italic: "That Actually Scale."
        const s2 = clamp(m['hook.sub']);
        if (s2 > 0.001) {
          g.save();
          const yOff = (1 - s2) * 55;
          g.globalAlpha = clamp(s2 * 1.3);
          g.fillStyle = '#14213D';
          g.font = 'italic 700 84px Georgia, "Times New Roman", serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('That Actually Scale.', W / 2, 1170 + yOff);

          // Animated underline bar
          const uw = 540 * easeOutCubic(clamp((t - 1.65) / 0.45));
          g.fillStyle = '#229ED9';
          roundRect(g, W / 2 - uw / 2, 1236 + yOff, uw, 10, 5);
          g.fill();
          g.restore();
        }

        // Bottom Editorial Hint Pill
        g.save();
        g.fillStyle = '#4B5563';
        g.font = '600 30px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'center';
        g.fillText('950M+ Users  •  Zero Ad Fatigue', W / 2, 1480);
        g.restore();

        g.restore();
      });

      // ACT 2 CONTENT (sits at y = +1920, scrolls into center as panY -> 1920)
      D.layer(1.0, (g) => {
        if (panY < 20) return;
        g.save();
        g.translate(0, H - panY);

        // Top Eyebrow
        g.fillStyle = '#4B5563';
        g.font = '700 30px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'center';
        g.fillText('MASSIVE UNTOUCHED REACH', W / 2, 230);

        // Glowing Orange Ticking Counter 0 -> 950M+
        const cp = easeOutCubic(m['data.count']);
        const val = Math.round(cp * 950);
        g.save();
        // Dashed architectural circle behind counter
        g.strokeStyle = 'rgba(249, 115, 22, 0.35)';
        g.lineWidth = 3;
        g.setLineDash([12, 10]);
        roundRect(g, 110, 290, 860, 280, 44);
        g.stroke();
        g.setLineDash([]);

        // Soft orange glow
        const rg = g.createRadialGradient(W / 2, 420, 20, W / 2, 420, 320);
        rg.addColorStop(0, 'rgba(249, 115, 22, 0.22)');
        rg.addColorStop(1, 'rgba(249, 115, 22, 0)');
        g.fillStyle = rg;
        g.fillRect(110, 290, 860, 280);

        g.shadowColor = 'rgba(249, 115, 22, 0.38)';
        g.shadowBlur = 32;
        g.fillStyle = '#F97316';
        g.font = '900 176px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(val + 'M+', W / 2, 412);

        g.shadowColor = 'transparent';
        g.fillStyle = '#111318';
        g.font = 'italic 600 44px Georgia, "Times New Roman", serif';
        g.fillText('Active Telegram Users Worldwide', W / 2, 520);
        g.restore();

        // Animated 2D Bar Chart + Self-Drawing Upward Trend Arrow Card
        g.save();
        g.shadowColor = 'rgba(15, 23, 42, 0.12)';
        g.shadowBlur = 36;
        g.shadowOffsetX = 10;
        g.shadowOffsetY = 18;
        roundRect(g, 100, 640, 880, 560, 34);
        g.fillStyle = '#F6F7F4';
        g.fill();
        g.restore();

        g.save();
        g.strokeStyle = '#E5E7EB';
        g.lineWidth = 2;
        roundRect(g, 100, 640, 880, 560, 34);
        g.stroke();

        // Chart title
        g.fillStyle = '#111318';
        g.font = '800 34px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'left';
        g.fillText('Campaign Scale Velocity', 150, 710);
        g.fillStyle = '#16A34A';
        g.font = '800 32px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'right';
        g.fillText('+340% YoY', 930, 710);

        // Horizontal baseline & gridlines
        const baseLineY = 1110;
        g.strokeStyle = '#F1F5F9';
        g.lineWidth = 2;
        for (let k = 0; k < 4; k++) {
          const gy = baseLineY - k * 90;
          g.beginPath();
          g.moveTo(150, gy); g.lineTo(930, gy);
          g.stroke();
        }

        // 5 Staggered Bars
        const bars = [
          { h: 120, color: '#14213D', label: 'W1' },
          { h: 185, color: '#229ED9', label: 'W2' },
          { h: 240, color: '#7C3AED', label: 'W3' },
          { h: 300, color: '#F97316', label: 'W4' },
          { h: 355, color: '#16A34A', label: 'W5' }
        ];
        const peaks = [];
        bars.forEach((b, i) => {
          const bp = springPop(clamp(m['data.bars'] * 1.45 - i * 0.11));
          const bh = b.h * bp;
          const bx = 185 + i * 150;
          const by = baseLineY - bh;
          roundRect(g, bx, by, 96, Math.max(8, bh), 16);
          g.fillStyle = b.color;
          g.fill();
          g.fillStyle = '#6B7280';
          g.font = '700 26px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.fillText(b.label, bx + 48, baseLineY + 42);
          peaks.push([bx + 48, baseLineY - b.h - 24]);
        });

        // Self-drawing bold black trend arrow across peaks
        const ap = easeOutCubic(clamp((t - 4.65) / 0.75));
        if (ap > 0.01) {
          g.strokeStyle = '#111318';
          g.lineWidth = 7;
          g.lineCap = 'round';
          g.lineJoin = 'round';
          const totalSegs = peaks.length - 1;
          const scaled = ap * totalSegs;
          const full = Math.floor(scaled);
          const frac = scaled - full;
          g.beginPath();
          g.moveTo(peaks[0][0], peaks[0][1]);
          let tipX = peaks[0][0], tipY = peaks[0][1], prevX = peaks[0][0], prevY = peaks[0][1];
          for (let i = 0; i < Math.min(full, totalSegs); i++) {
            g.lineTo(peaks[i + 1][0], peaks[i + 1][1]);
            prevX = peaks[i][0]; prevY = peaks[i][1];
            tipX = peaks[i + 1][0]; tipY = peaks[i + 1][1];
          }
          if (full < totalSegs) {
            prevX = peaks[full][0]; prevY = peaks[full][1];
            tipX = prevX + (peaks[full + 1][0] - prevX) * frac;
            tipY = prevY + (peaks[full + 1][1] - prevY) * frac;
            g.lineTo(tipX, tipY);
          }
          g.stroke();

          // Arrowhead
          const ang = Math.atan2(tipY - prevY, tipX - prevX);
          g.fillStyle = '#111318';
          g.beginPath();
          g.moveTo(tipX + Math.cos(ang) * 14, tipY + Math.sin(ang) * 14);
          g.lineTo(tipX + Math.cos(ang + 2.45) * 26, tipY + Math.sin(ang + 2.45) * 26);
          g.lineTo(tipX + Math.cos(ang - 2.45) * 26, tipY + Math.sin(ang - 2.45) * 26);
          g.closePath();
          g.fill();
        }
        g.restore();

        // 3 Staggered Dashed Callout Badges: "Targeted", "Trackable", "Instant"
        const badges = [
          { text: 'Targeted', color: '#229ED9', t0: 5.45 },
          { text: 'Trackable', color: '#7C3AED', t0: 5.65 },
          { text: 'Instant', color: '#16A34A', t0: 5.85 }
        ];
        badges.forEach((b, i) => {
          const p = springPop(clamp((t - b.t0) / 0.36));
          if (p <= 0.01) return;
          const bx = 206 + i * 334;
          const by = 1350;
          g.save();
          g.translate(bx, by);
          g.scale(p, p);
          roundRect(g, -144, -46, 288, 92, 46);
          g.fillStyle = '#F6F7F4';
          g.fill();
          g.strokeStyle = b.color;
          g.lineWidth = 3.5;
          g.setLineDash([10, 8]);
          g.stroke();
          g.setLineDash([]);
          g.fillStyle = '#111318';
          g.font = '800 34px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(b.text, 0, 2);
          g.restore();
        });

        g.restore();
      });

      // Vertical Whip-Pan Motion Blur Streaks
      if (panVel > 0.05) {
        D.layer(1.4, (g) => {
          g.save();
          g.strokeStyle = `rgba(20, 33, 61, ${0.18 * panVel})`;
          g.lineWidth = 3;
          for (let i = 0; i < 18; i++) {
            const lx = 60 + D.rnd(i + 11) * 960;
            const ly = D.rnd(i + 53) * H;
            g.beginPath();
            g.moveTo(lx, ly - 180 * panVel);
            g.lineTo(lx, ly + 180 * panVel);
            g.stroke();
          }
          g.restore();
        });
      }
    }

    // ==================== ACT 3: SAAS BENTO UI (6.70s – 10.82s) ====================
    if (t >= 6.70 && t < 10.82) {
      const wp = easeInOutCubic(m['bento.wipe']);
      D.layer(1.1, (g) => {
        g.save();
        // Diagonal wipe clip on entrance
        if (wp < 0.999) {
          g.beginPath();
          const diag = (W + H) * wp * 1.15;
          g.moveTo(0, 0);
          g.lineTo(diag, 0);
          g.lineTo(0, diag);
          g.closePath();
          g.clip();
        }

        // Clean SaaS light workspace + subtle dot matrix
        g.fillStyle = '#E5EBF2';
        g.fillRect(0, 0, W, H);
        g.fillStyle = '#CBD5E1';
        for (let x = 48; x < W; x += 56) {
          for (let y = 48; y < H; y += 56) {
            g.beginPath();
            g.arc(x, y, 2, 0, Math.PI * 2);
            g.fill();
          }
        }

        // Top Bento Title
        g.fillStyle = '#475569';
        g.font = '700 28px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'center';
        g.fillText('TELES ADS  •  CAMPAIGN CONSOLE', W / 2, 225);

        // Hero Telegram Ad Campaign Bento Card
        const cardPop = springPop(clamp((t - 6.82) / 0.42));
        g.save();
        g.translate(W / 2, 540 + (m['card.settle'] || 0));
        g.scale(0.92 + 0.08 * cardPop, 0.92 + 0.08 * cardPop);
        g.shadowColor = 'rgba(15, 23, 42, 0.14)';
        g.shadowBlur = 46;
        g.shadowOffsetX = 0;
        g.shadowOffsetY = 20;
        roundRect(g, -455, -245, 910, 490, 36);
        g.fillStyle = '#F6F7F4';
        g.fill();
        g.shadowColor = 'transparent';
        g.strokeStyle = '#E2E8F0';
        g.lineWidth = 2;
        g.stroke();

        // Card header icon + title
        roundRect(g, -405, -195, 94, 94, 24);
        g.fillStyle = '#229ED9';
        g.fill();
        drawTelegramPlane(g, -360, -148, 56, '#FFFFFF');

        g.fillStyle = '#0F172A';
        g.font = '800 38px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'left';
        g.fillText('Telegram Channel Blast', -285, -156);
        g.fillStyle = '#64748B';
        g.font = '600 26px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.fillText('420 Verified Channels  •  Tier-1 Geo', -285, -116);

        // Divider
        g.strokeStyle = '#F1F5F9';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-405, -62); g.lineTo(405, -62);
        g.stroke();

        // Campaign targeting pills
        const tags = ['Crypto & Web3', 'SaaS Founders', 'EN / Global'];
        tags.forEach((tg, i) => {
          const tx = -405 + i * 255;
          roundRect(g, tx, -26, 235, 56, 28);
          g.fillStyle = '#F1F5F9';
          g.fill();
          g.fillStyle = '#334155';
          g.font = '700 24px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(tg, tx + 117, 3);
        });

        // Interactive Launch Button -> transforms into Emerald LIVE Badge on click!
        const liveP = springPop(m['bento.live']);
        const press = m['cursor.click'];
        const btnScale = 1 - press * 0.06;
        g.save();
        g.translate(0, 130);
        g.scale(btnScale, btnScale);
        if (liveP < 0.05) {
          roundRect(g, -260, -52, 520, 104, 52);
          g.fillStyle = '#14213D';
          g.fill();
          g.fillStyle = '#F6F7F4';
          g.font = '800 36px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('Launch Campaign →', 0, 2);
        } else {
          roundRect(g, -260, -52, 520, 104, 52);
          g.fillStyle = '#DCFCE7';
          g.fill();
          g.strokeStyle = '#16A34A';
          g.lineWidth = 4;
          g.stroke();
          // Pulsing green live dot
          g.fillStyle = '#16A34A';
          g.beginPath();
          g.arc(-186, 0, 13, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#15803D';
          g.font = '900 40px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('CAMPAIGN LIVE', 24, 2);
        }
        g.restore();

        // Sparkle burst around LIVE badge
        const sp = clamp((t - 7.68) / 0.55);
        drawSparkles(g, 0, 130, sp, '#16A34A');
        g.restore(); // end hero card

        // Stacked KPI Card 1: 3.8x ROAS
        const kpi1Pop = springPop(clamp((t - 8.18) / 0.42));
        const rollP = easeOutCubic(m['bento.kpi']);
        if (kpi1Pop > 0.01) {
          g.save();
          g.translate(W / 2, 1040);
          g.scale(0.9 + 0.1 * kpi1Pop, 0.9 + 0.1 * kpi1Pop);
          g.globalAlpha = clamp(kpi1Pop * 1.4);
          g.shadowColor = 'rgba(15, 23, 42, 0.11)';
          g.shadowBlur = 36;
          g.shadowOffsetY = 16;
          roundRect(g, -455, -140, 910, 280, 32);
          g.fillStyle = '#F6F7F4';
          g.fill();
          g.shadowColor = 'transparent';

          g.fillStyle = '#64748B';
          g.font = '700 28px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'left';
          g.fillText('AVERAGE RETURN ON AD SPEND', -400, -75);

          const roas = (1.0 + 2.8 * rollP).toFixed(1) + 'x';
          g.fillStyle = '#0F172A';
          g.font = '900 118px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.fillText(roas, -400, 48);

          // Green delta pill
          roundRect(g, -400, 74, 240, 44, 22);
          g.fillStyle = '#DCFCE7';
          g.fill();
          g.fillStyle = '#15803D';
          g.font = '800 24px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.fillText('▲ +142% vs Meta', -280, 104);

          // Mini self-drawing emerald sparkline
          const pts = [[40, 68], [115, 42], [185, 52], [260, -4], [335, -36], [405, -78]];
          const sp1 = clamp((t - 8.45) / 0.85);
          g.strokeStyle = '#16A34A';
          g.lineWidth = 7;
          g.lineCap = 'round';
          g.lineJoin = 'round';
          g.beginPath();
          pts.forEach((pt, i) => {
            const frac = clamp(sp1 * (pts.length - 1) - (i - 1));
            if (i === 0) g.moveTo(pt[0], pt[1]);
            else if (frac > 0) {
              const prev = pts[i - 1];
              g.lineTo(prev[0] + (pt[0] - prev[0]) * frac, prev[1] + (pt[1] - prev[1]) * frac);
            }
          });
          g.stroke();
          g.restore();
        }

        // Stacked KPI Card 2: $0.02 CPC
        const kpi2Pop = springPop(clamp((t - 8.55) / 0.42));
        if (kpi2Pop > 0.01) {
          g.save();
          g.translate(W / 2, 1380);
          g.scale(0.9 + 0.1 * kpi2Pop, 0.9 + 0.1 * kpi2Pop);
          g.globalAlpha = clamp(kpi2Pop * 1.4);
          g.shadowColor = 'rgba(15, 23, 42, 0.11)';
          g.shadowBlur = 36;
          g.shadowOffsetY = 16;
          roundRect(g, -455, -140, 910, 280, 32);
          g.fillStyle = '#F6F7F4';
          g.fill();
          g.shadowColor = 'transparent';

          g.fillStyle = '#64748B';
          g.font = '700 28px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'left';
          g.fillText('VERIFIED COST PER CLICK', -400, -75);

          const cpcVal = (0.18 - 0.16 * rollP).toFixed(2);
          g.fillStyle = '#229ED9';
          g.font = '900 118px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.fillText('$' + cpcVal, -400, 48);

          roundRect(g, -400, 74, 260, 44, 22);
          g.fillStyle = '#E0F2FE';
          g.fill();
          g.fillStyle = '#0369A1';
          g.font = '800 24px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.fillText('100% Real Subscribers', -270, 104);

          // Mini self-drawing blue efficiency line
          const pts2 = [[40, -54], [115, -36], [190, -10], [265, 18], [335, 38], [405, 62]];
          const sp2 = clamp((t - 8.85) / 0.85);
          g.strokeStyle = '#229ED9';
          g.lineWidth = 7;
          g.lineCap = 'round';
          g.lineJoin = 'round';
          g.beginPath();
          pts2.forEach((pt, i) => {
            const frac = clamp(sp2 * (pts2.length - 1) - (i - 1));
            if (i === 0) g.moveTo(pt[0], pt[1]);
            else if (frac > 0) {
              const prev = pts2[i - 1];
              g.lineTo(prev[0] + (pt[0] - prev[0]) * frac, prev[1] + (pt[1] - prev[1]) * frac);
            }
          });
          g.stroke();
          g.restore();
        }

        // Animated Cursor gliding to Launch Button & clicking
        const cm = m['cursor.move'];
        const cursorAlpha = t < 8.4 ? 1 : clamp(1 - (t - 8.4) / 0.25);
        if (cursorAlpha > 0.01) {
          g.save();
          g.globalAlpha = cursorAlpha;
          const cx = 860 + (620 - 860) * cm;
          const cy = 920 + (670 - 920) * cm;
          drawCursor(g, cx, cy, m['cursor.click']);
          g.restore();
        }

        g.restore();
      });
    }

    // ==================== ACT 4: HIGH-CONTRAST RED/BLACK KINETIC CLIMAX (10.82s – 13.24s) ====================
    if (m['climax.cut'] > 0.5 && t < 13.24) {
      D.layer(0.3, (g) => {
        drawArchGrid(g, (t - 10.82) * 38, true);

        // Perspective 3D floor grid accent at bottom
        g.save();
        g.strokeStyle = 'rgba(239, 68, 68, 0.16)';
        g.lineWidth = 1.5;
        for (let i = -6; i <= 6; i++) {
          g.beginPath();
          g.moveTo(W / 2 + i * 70, 1340);
          g.lineTo(W / 2 + i * 260, 1920);
          g.stroke();
        }
        for (let r = 0; r < 6; r++) {
          const y = 1380 + Math.pow(r / 5, 1.5) * 520;
          g.beginPath();
          g.moveTo(0, y); g.lineTo(W, y);
          g.stroke();
        }
        g.restore();
      });

      D.layer(1.2, (g) => {
        // Word-by-word illumination synced to timing.json:
        // 10.89 "Zero", 11.18 "Wasted", 11.50 "Spend.", 11.96 "Pure", 12.18 "STRATEGY."
        const words = [
          { text: 'ZERO', t0: 10.86, y: 610 },
          { text: 'WASTED', t0: 11.16, y: 745 },
          { text: 'SPEND.', t0: 11.48, y: 880 }
        ];
        words.forEach((w) => {
          const lit = clamp((t - w.t0) / 0.14);
          g.save();
          const sc = 0.94 + 0.06 * easeOutCubic(lit);
          g.translate(W / 2, w.y);
          g.scale(sc, sc);
          g.fillStyle = lit > 0.1 ? `rgba(248, 250, 252, ${0.2 + 0.8 * lit})` : 'rgba(248,250,252,0.14)';
          if (lit > 0.5) {
            g.shadowColor = 'rgba(255,255,255,0.28)';
            g.shadowBlur = 24;
          }
          g.font = '900 116px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(w.text, 0, 0);
          g.restore();
        });

        // "PURE"
        const pureP = clamp((t - 11.92) / 0.18);
        if (pureP > 0.01) {
          g.save();
          g.globalAlpha = pureP;
          g.fillStyle = '#94A3B8';
          g.font = 'italic 600 68px Georgia, "Times New Roman", serif';
          g.textAlign = 'center';
          g.fillText('Pure', W / 2, 1065);
          g.restore();
        }

        // Massive Glowing Crimson "STRATEGY."
        const redP = clamp(m['climax.red']);
        if (redP > 0.01) {
          g.save();
          const sc = 0.72 + 0.28 * springPop(redP);
          // Red radial ambient bloom
          const rg = g.createRadialGradient(W / 2, 1210, 30, W / 2, 1210, 440);
          rg.addColorStop(0, `rgba(239, 68, 68, ${0.36 * redP})`);
          rg.addColorStop(1, 'rgba(239, 68, 68, 0)');
          g.fillStyle = rg;
          g.fillRect(0, 820, W, 760);

          g.translate(W / 2, 1210);
          g.scale(sc, sc);
          g.shadowColor = 'rgba(239, 68, 68, 0.72)';
          g.shadowBlur = 46;
          g.fillStyle = '#EF4444';
          g.font = '900 144px "Inter", "Helvetica Neue", Arial, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('STRATEGY.', 0, 0);

          // Razor crimson accent bar
          g.shadowColor = 'transparent';
          roundRect(g, -290 * redP, 96, 580 * redP, 8, 4);
          g.fillStyle = '#EF4444';
          g.fill();
          g.restore();
        }
      });
    }

    // ==================== ACT 5: CLEAN BRAND OUTRO LOCKUP (13.24s – 15.00s) ====================
    if (t >= 13.24) {
      const op = easeOutCubic(m['outro.in']);
      D.layer(0.3, (g) => {
        const bg = g.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#090C12');
        bg.addColorStop(0.5, '#0F172A');
        bg.addColorStop(1, '#070A0F');
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);

        // Subtle Telegram-blue radial ambient halo
        const halo = g.createRadialGradient(W / 2, 820, 40, W / 2, 820, 560);
        halo.addColorStop(0, `rgba(34, 158, 217, ${0.26 * op})`);
        halo.addColorStop(1, 'rgba(34, 158, 217, 0)');
        g.fillStyle = halo;
        g.fillRect(0, 0, W, H);

        // Fine dark architectural ticks
        drawCornerAnchors(g, t, 'rgba(255,255,255,0.22)', 0.9);
      });

      D.layer(1.2, (g) => {
        g.save();
        g.globalAlpha = clamp(op * 1.3);
        const sc = 0.90 + 0.10 * springPop(op);
        g.translate(W / 2, 820);
        g.scale(sc, sc);

        // Brand emblem container
        g.shadowColor = 'rgba(34, 158, 217, 0.45)';
        g.shadowBlur = 44;
        roundRect(g, -98, -260, 196, 196, 48);
        const eg = g.createLinearGradient(-98, -260, 98, -64);
        eg.addColorStop(0, '#29B6F6');
        eg.addColorStop(1, '#1D4ED8');
        g.fillStyle = eg;
        g.fill();
        g.shadowColor = 'transparent';
        drawTelegramPlane(g, -4, -162, 102, '#FFFFFF');

        // Wordmark: TELES ADS
        g.fillStyle = '#F8FAFC';
        g.font = '900 124px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('TELES ADS', 0, 26);

        // Tagline
        g.fillStyle = '#94A3B8';
        g.font = 'italic 600 42px Georgia, "Times New Roman", serif';
        g.fillText('Scale Smarter on Telegram.', 0, 118);

        // CTA Pill: telesads.com
        roundRect(g, -225, 196, 450, 94, 47);
        g.fillStyle = '#F8FAFC';
        g.fill();
        g.fillStyle = '#0F172A';
        g.font = '800 40px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.fillText('telesads.com', 0, 245);

        // Handle: @TelesAdsx
        g.fillStyle = '#38BDF8';
        g.font = '700 32px "Inter", "Helvetica Neue", Arial, sans-serif';
        g.fillText('@TelesAdsx', 0, 348);

        g.restore();
      });
    }

    // Mark focal hero region so Director's QA checker knows our centered composition
    D.mark('hero', [W / 2, H / 2, 860, 1100]);
  }
});
