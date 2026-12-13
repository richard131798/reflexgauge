import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const OG_DIR = path.join(PUB, 'og');

fs.mkdirSync(OG_DIR, { recursive: true });

function renderSvgToPng(svg, outPath, width, height) {
  const pngBuf = execFileSync(
    'rsvg-convert',
    ['-w', String(width), '-h', String(height), '-f', 'png'],
    { input: Buffer.from(svg, 'utf8'), maxBuffer: 20 * 1024 * 1024 }
  );
  fs.writeFileSync(outPath, pngBuf);
  return pngBuf;
}

function wrapPngAsIco(pngBuf, width = 32, height = 32) {
  // Standard ICONDIR (6 bytes) + ICONDIRENTRY (16 bytes) + PNG payload
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = 1 (ICO)
  header.writeUInt16LE(1, 4); // image count = 1
  header.writeUInt8(width >= 256 ? 0 : width, 6);
  header.writeUInt8(height >= 256 ? 0 : height, 7);
  header.writeUInt8(0, 8); // palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // color planes
  header.writeUInt16LE(32, 12); // bpp
  header.writeUInt32LE(pngBuf.length, 14); // bytes in resource
  header.writeUInt32LE(22, 18); // offset to image data
  return Buffer.concat([header, pngBuf]);
}

function buildBrandIconSvg() {
  // 512x512 pure geometric pulse/gauge emblem, zero tiny text
  const ticks = [];
  for (let deg = -140; deg <= 140; deg += 14) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const r1 = 176;
    const r2 = deg % 28 === 0 ? 150 : 162;
    const x1 = (256 + r1 * Math.cos(rad)).toFixed(1);
    const y1 = (256 + r1 * Math.sin(rad)).toFixed(1);
    const x2 = (256 + r2 * Math.cos(rad)).toFixed(1);
    const y2 = (256 + r2 * Math.sin(rad)).toFixed(1);
    const stroke = deg <= 56 ? '#00E5A0' : '#334155';
    const sw = deg % 28 === 0 ? 7 : 4;
    ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="35%" r="68%">
      <stop offset="0%" stop-color="#17243A"/>
      <stop offset="60%" stop-color="#0E1522"/>
      <stop offset="100%" stop-color="#070B12"/>
    </radialGradient>
    <linearGradient id="mintCyan" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00E5A0"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="ringShade" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0B0F17"/>
    </linearGradient>
    <filter id="neon" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect x="0" y="0" width="512" height="512" rx="108" fill="url(#bgGlow)"/>
  <rect x="16" y="16" width="480" height="480" rx="96" fill="none" stroke="#1F2937" stroke-width="6"/>

  <!-- Subtle blueprint concentric rings -->
  <circle cx="256" cy="256" r="204" fill="none" stroke="#1E293B" stroke-width="3" stroke-dasharray="10 10"/>
  <circle cx="256" cy="256" r="134" fill="url(#ringShade)" stroke="#1F2937" stroke-width="4"/>

  <!-- Precision gauge ticks -->
  ${ticks.join('\n  ')}

  <!-- Active telemetry sweep arc -->
  <path d="M 118 370 A 184 184 0 1 1 404 146" fill="none" stroke="url(#mintCyan)" stroke-width="20" stroke-linecap="round" filter="url(#neon)"/>

  <!-- High-precision reflex pulse waveform -->
  <polyline
    points="126,266 178,266 206,222 238,314 276,178 308,292 336,246 386,246"
    fill="none"
    stroke="#00E5A0"
    stroke-width="20"
    stroke-linecap="round"
    stroke-linejoin="round"
    filter="url(#neon)"
  />

  <!-- Center telemetry crosshair accent -->
  <circle cx="276" cy="178" r="14" fill="#38BDF8" stroke="#0B0F17" stroke-width="5"/>
  <circle cx="386" cy="246" r="10" fill="#00E5A0"/>
</svg>`;
}

function buildFaviconSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0B0F17"/>
  <rect x="2" y="2" width="60" height="60" rx="12" fill="none" stroke="#1F2937" stroke-width="2"/>
  <path d="M 14 48 A 23 23 0 1 1 51 19" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
  <polyline points="12,35 21,35 26,25 32,43 38,18 43,38 48,32 54,32" fill="none" stroke="#00E5A0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

function buildGridLines(width, height, step = 48) {
  const lines = [];
  for (let x = 0; x <= width; x += step) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="#1E293B" stroke-opacity="0.45" stroke-width="1"/>`);
  }
  for (let y = 0; y <= height; y += step) {
    lines.push(`<line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="#1E293B" stroke-opacity="0.45" stroke-width="1"/>`);
  }
  return lines.join('\n  ');
}

function buildOgCardSvg({
  badge,
  titleLine1,
  titleLine2,
  subtitle,
  metricValue,
  metricUnit,
  metricLabel,
  rankTag,
  accentA = '#00E5A0',
  accentB = '#38BDF8',
  panelSvg,
  footerTags,
}) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="topGlow" cx="22%" cy="10%" r="75%">
      <stop offset="0%" stop-color="${accentA}" stop-opacity="0.22"/>
      <stop offset="45%" stop-color="#0E1624" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0B0F17" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="rightGlow" cx="84%" cy="52%" r="48%">
      <stop offset="0%" stop-color="${accentB}" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#0B0F17" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentA}"/>
      <stop offset="100%" stop-color="${accentB}"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#162032"/>
      <stop offset="100%" stop-color="#0F1522"/>
    </linearGradient>
    <filter id="glow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="5" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Base Carbon Background -->
  <rect width="1200" height="630" fill="#0B0F17"/>
  ${buildGridLines(1200, 630, 48)}
  <rect width="1200" height="630" fill="url(#topGlow)"/>
  <rect width="1200" height="630" fill="url(#rightGlow)"/>

  <!-- Outer Precision Frame -->
  <rect x="24" y="24" width="1152" height="582" rx="22" fill="none" stroke="#1F2937" stroke-width="2"/>
  <rect x="24" y="24" width="1152" height="6" rx="3" fill="url(#accentGrad)"/>

  <!-- Brand Header -->
  <g transform="translate(64, 68)">
    <rect x="0" y="0" width="44" height="44" rx="10" fill="#131A26" stroke="${accentA}" stroke-width="2"/>
    <polyline points="8,24 14,24 18,16 22,31 27,12 31,27 36,22" fill="none" stroke="${accentA}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="60" y="23" fill="#F3F4F6" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="22" font-weight="800" letter-spacing="0.5">REFLEXGAUGE</text>
    <text x="60" y="42" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="13" font-weight="600" letter-spacing="2">ESPORTS TELEMETRY LAB · REFLEXGAUGE.COM</text>
  </g>

  <!-- Badge Pill -->
  <g transform="translate(64, 146)">
    <rect x="0" y="0" width="330" height="36" rx="18" fill="#131A26" stroke="${accentA}" stroke-opacity="0.55" stroke-width="1.5"/>
    <circle cx="20" cy="18" r="5" fill="${accentA}" filter="url(#glow)"/>
    <text x="36" y="23" fill="${accentA}" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="14" font-weight="700" letter-spacing="1.4">${badge}</text>
  </g>

  <!-- Main Headline -->
  <text x="64" y="254" fill="#F8FAFC" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="56" font-weight="800" letter-spacing="-1">${titleLine1}</text>
  <text x="64" y="318" fill="url(#accentGrad)" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="56" font-weight="800" letter-spacing="-1">${titleLine2}</text>
  <text x="64" y="368" fill="#94A3B8" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="21" font-weight="500">${subtitle}</text>

  <!-- Bottom Telemetry Chips -->
  <g transform="translate(64, 424)">
    ${footerTags
      .map((tag, idx) => {
        const x = idx * 212;
        return `<g transform="translate(${x}, 0)">
          <rect x="0" y="0" width="198" height="58" rx="12" fill="#131A26" stroke="#1F2937" stroke-width="1.5"/>
          <text x="16" y="24" fill="#64748B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11" font-weight="700" letter-spacing="1">${tag.k}</text>
          <text x="16" y="46" fill="#F3F4F6" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="16" font-weight="700">${tag.v}</text>
        </g>`;
      })
      .join('\n    ')}
  </g>

  <!-- Bottom Status Strip -->
  <g transform="translate(64, 526)">
    <line x1="0" y1="0" x2="635" y2="0" stroke="#1F2937" stroke-width="1.5"/>
    <text x="0" y="34" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="14" font-weight="600">ZERO SIGNUP · SUB-MILLISECOND PERFORMANCE.NOW() · 8 LANGUAGES</text>
  </g>

  <!-- Right Telemetry Module Card -->
  <g transform="translate(740, 74)">
    <rect x="0" y="0" width="396" height="482" rx="20" fill="url(#cardGrad)" stroke="#293548" stroke-width="2"/>
    <rect x="20" y="20" width="356" height="42" rx="10" fill="#0B0F17" stroke="#1F2937" stroke-width="1"/>
    <circle cx="40" cy="41" r="5" fill="${accentA}"/>
    <text x="56" y="46" fill="#CBD5E1" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="1">LIVE BENCHMARK READOUT</text>
    <rect x="292" y="29" width="72" height="24" rx="6" fill="${accentA}" fill-opacity="0.16" stroke="${accentA}" stroke-width="1"/>
    <text x="328" y="45" text-anchor="middle" fill="${accentA}" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="12" font-weight="700">${rankTag}</text>

    <!-- Primary Metric Readout -->
    <text x="28" y="138" fill="#F8FAFC" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="68" font-weight="800">${metricValue}</text>
    <text x="260" y="138" fill="${accentA}" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="26" font-weight="700">${metricUnit}</text>
    <text x="28" y="168" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="14" font-weight="600" letter-spacing="0.8">${metricLabel}</text>

    <!-- Custom Telemetry Panel Visual -->
    <g transform="translate(20, 194)">
      <rect x="0" y="0" width="356" height="262" rx="14" fill="#0B0F17" stroke="#1F2937" stroke-width="1.5"/>
      ${panelSvg}
    </g>
  </g>
</svg>`;
}

// 1. Brand Icon 512x512 + Favicon SVG/ICO
const iconSvg = buildBrandIconSvg();
const icon512Path = path.join(PUB, 'brand-icon-512.png');
renderSvgToPng(iconSvg, icon512Path, 512, 512);

const favSvg = buildFaviconSvg();
fs.writeFileSync(path.join(PUB, 'favicon.svg'), favSvg, 'utf8');
const fav32Png = execFileSync('rsvg-convert', ['-w', '32', '-h', '32', '-f', 'png'], {
  input: Buffer.from(favSvg, 'utf8'),
});
fs.writeFileSync(path.join(PUB, 'favicon.ico'), wrapPngAsIco(fav32Png, 32, 32));

// 2. Main OG Cover (Reaction Time + 7-Test Lab)
const reactionBars = [22, 38, 64, 96, 134, 168, 186, 174, 140, 102, 68, 42, 24]
  .map((h, i) => {
    const x = 22 + i * 24;
    const y = 212 - h;
    const fill = i === 3 ? '#00E5A0' : i <= 4 ? '#38BDF8' : '#1E293B';
    return `<rect x="${x}" y="${y}" width="16" height="${h}" rx="3" fill="${fill}" fill-opacity="${i === 3 ? '1' : '0.85'}"/>`;
  })
  .join('\n');

const ogCoverSvg = buildOgCardSvg({
  badge: 'SUB-MS REACTION LAB',
  titleLine1: 'Measure Your True',
  titleLine2: 'Reflex Telemetry',
  subtitle: 'Reaction Time · CPS · Hearing Age · Aim · Color · Memory · Typing',
  metricValue: '184',
  metricUnit: 'MS',
  metricLabel: 'TOP 4.8% · FASTER THAN F1 BASELINE',
  rankTag: 'RANK S',
  accentA: '#00E5A0',
  accentB: '#38BDF8',
  footerTags: [
    { k: 'TIMER ENGINE', v: 'performance.now()' },
    { k: 'BENCHMARKS', v: '7 Tests + Daily' },
    { k: 'COHORTS', v: 'F1 · Pro · Age' },
  ],
  panelSvg: `
    ${reactionBars}
    <line x1="20" y1="214" x2="336" y2="214" stroke="#334155" stroke-width="1.5"/>
    <line x1="102" y1="24" x2="102" y2="214" stroke="#00E5A0" stroke-width="2" stroke-dasharray="5 5"/>
    <rect x="112" y="28" width="128" height="26" rx="6" fill="#00E5A0" fill-opacity="0.16" stroke="#00E5A0" stroke-width="1"/>
    <text x="176" y="45" text-anchor="middle" fill="#00E5A0" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="12" font-weight="700">YOU: 184 MS</text>
    <text x="24" y="242" fill="#64748B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">140ms</text>
    <text x="150" y="242" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">273ms MED</text>
    <text x="292" y="242" fill="#64748B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">420ms</text>
  `,
});
renderSvgToPng(ogCoverSvg, path.join(PUB, 'og-cover.png'), 1200, 630);

// 3. CPS Test OG
const cpsWavePoints = [
  [24, 198], [52, 162], [80, 118], [108, 92], [136, 78], [164, 62],
  [192, 54], [220, 68], [248, 58], [276, 74], [304, 82], [332, 88],
].map((p) => p.join(',')).join(' ');

const ogCpsSvg = buildOgCardSvg({
  badge: 'CPS SPEED TELEMETRY',
  titleLine1: 'Clicks Per Second',
  titleLine2: 'CPS Speed Test',
  subtitle: '1s · 5s · 10s · 30s · 60s Modes with Live Click-Rate Curve',
  metricValue: '11.4',
  metricUnit: 'CPS',
  metricLabel: 'JITTER TIER · TOP 2.9% WORLDWIDE',
  rankTag: 'RANK S',
  accentA: '#38BDF8',
  accentB: '#00E5A0',
  footerTags: [
    { k: 'INTERVALS', v: '1s / 5s / 10s / 60s' },
    { k: 'TECHNIQUES', v: 'Jitter · Butterfly' },
    { k: 'TELEMETRY', v: 'Live CPS Graph' },
  ],
  panelSvg: `
    <line x1="24" y1="60" x2="332" y2="60" stroke="#1E293B" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="24" y1="115" x2="332" y2="115" stroke="#1E293B" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="24" y1="170" x2="332" y2="170" stroke="#1E293B" stroke-width="1" stroke-dasharray="4 4"/>
    <polygon points="24,212 ${cpsWavePoints} 332,212" fill="#38BDF8" fill-opacity="0.16"/>
    <polyline points="${cpsWavePoints}" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="192" cy="54" r="7" fill="#00E5A0" stroke="#0B0F17" stroke-width="2"/>
    <text x="208" y="46" fill="#00E5A0" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="12" font-weight="700">PEAK 13.2 CPS</text>
    <text x="24" y="240" fill="#64748B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">0.0s</text>
    <text x="164" y="240" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">2.5s</text>
    <text x="304" y="240" fill="#64748B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">5.0s</text>
  `,
});
renderSvgToPng(ogCpsSvg, path.join(OG_DIR, 'og-cps.png'), 1200, 630);

// 4. Hearing Age OG
const sinePts = [];
for (let x = 24; x <= 332; x += 4) {
  const t = (x - 24) / 308;
  const freq = 3 + t * 18;
  const amp = 62 * (1 - 0.35 * t);
  const y = 124 + Math.sin(t * Math.PI * 2 * freq) * amp;
  sinePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
}

const ogHearingSvg = buildOgCardSvg({
  badge: 'WEB AUDIO ISO 7029',
  titleLine1: 'High-Frequency',
  titleLine2: 'Hearing Age Test',
  subtitle: 'Pure-Tone 8 kHz – 20 kHz Sweep with Ear-Age Curve Estimate',
  metricValue: '16.5',
  metricUnit: 'kHz',
  metricLabel: 'ESTIMATED EAR AGE: ~24 YEARS',
  rankTag: 'ISO 7029',
  accentA: '#00E5A0',
  accentB: '#A78BFA',
  footerTags: [
    { k: 'SWEEP RANGE', v: '8 kHz – 20 kHz' },
    { k: 'SYNTHESIS', v: 'Web Audio Sine' },
    { k: 'PRIVACY', v: '100% Local Audio' },
  ],
  panelSvg: `
    <line x1="24" y1="124" x2="332" y2="124" stroke="#1E293B" stroke-width="1.5"/>
    <polyline points="${sinePts.join(' ')}" fill="none" stroke="#00E5A0" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="246" y1="24" x2="246" y2="212" stroke="#A78BFA" stroke-width="2" stroke-dasharray="5 5"/>
    <rect x="134" y="24" width="104" height="24" rx="6" fill="#A78BFA" fill-opacity="0.2" stroke="#A78BFA" stroke-width="1"/>
    <text x="186" y="40" text-anchor="middle" fill="#E9D5FF" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11" font-weight="700">CUTOFF 16.5k</text>
    <text x="24" y="242" fill="#64748B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">8 kHz</text>
    <text x="158" y="242" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">14 kHz</text>
    <text x="292" y="242" fill="#64748B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11">20 kHz</text>
  `,
});
renderSvgToPng(ogHearingSvg, path.join(OG_DIR, 'og-hearing.png'), 1200, 630);

// 5. Daily Gauntlet OG
const ogDailySvg = buildOgCardSvg({
  badge: 'DAILY SEEDED CHALLENGE',
  titleLine1: 'Daily 3-Event',
  titleLine2: 'Reflex Gauntlet',
  subtitle: 'Reaction + CPS + Aim · Same Global Seed Every 24 Hours',
  metricValue: '942',
  metricUnit: 'PTS',
  metricLabel: '3-EVENT COMPOSITE · SHAREABLE GRID',
  rankTag: 'STREAK',
  accentA: '#F59E0B',
  accentB: '#00E5A0',
  footerTags: [
    { k: 'EVENT 01', v: '5x Reaction' },
    { k: 'EVENT 02', v: '5s CPS Burst' },
    { k: 'EVENT 03', v: '15-Target Aim' },
  ],
  panelSvg: `
    <g transform="translate(26, 26)">
      <rect x="0" y="0" width="304" height="58" rx="10" fill="#131A26" stroke="#1F2937"/>
      <text x="16" y="25" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11" font-weight="700">01 · REACTION SPLIT</text>
      <text x="16" y="46" fill="#00E5A0" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="18" font-weight="800">189 ms · RANK S</text>
      <rect x="234" y="17" width="54" height="24" rx="6" fill="#00E5A0" fill-opacity="0.16"/>
      <text x="261" y="33" text-anchor="middle" fill="#00E5A0" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="12" font-weight="700">+328</text>
    </g>
    <g transform="translate(26, 98)">
      <rect x="0" y="0" width="304" height="58" rx="10" fill="#131A26" stroke="#1F2937"/>
      <text x="16" y="25" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11" font-weight="700">02 · CPS BURST</text>
      <text x="16" y="46" fill="#38BDF8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="18" font-weight="800">10.4 cps · RANK A</text>
      <rect x="234" y="17" width="54" height="24" rx="6" fill="#38BDF8" fill-opacity="0.16"/>
      <text x="261" y="33" text-anchor="middle" fill="#38BDF8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="12" font-weight="700">+306</text>
    </g>
    <g transform="translate(26, 170)">
      <rect x="0" y="0" width="304" height="58" rx="10" fill="#131A26" stroke="#1F2937"/>
      <text x="16" y="25" fill="#94A3B8" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="11" font-weight="700">03 · PRECISION AIM</text>
      <text x="16" y="46" fill="#F59E0B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="18" font-weight="800">398 ms · 97% ACC</text>
      <rect x="234" y="17" width="54" height="24" rx="6" fill="#F59E0B" fill-opacity="0.16"/>
      <text x="261" y="33" text-anchor="middle" fill="#F59E0B" font-family="DejaVu Sans Mono, Menlo, monospace" font-size="12" font-weight="700">+308</text>
    </g>
  `,
});
renderSvgToPng(ogDailySvg, path.join(OG_DIR, 'og-daily.png'), 1200, 630);

// 6. Aim Trainer OG
const ogAimSvg = buildOgCardSvg({
  badge: '30-TARGET FLICK LAB',
  titleLine1: 'Precision Esports',
  titleLine2: 'Aim Trainer',
  subtitle: 'Track Average Milliseconds Per Target &amp; Flick Accuracy %',
  metricValue: '362',
  metricUnit: 'MS/T',
  metricLabel: '98.4% ACCURACY · 30 TARGETS CLEARED',
  rankTag: 'RANK S+',
  accentA: '#38BDF8',
  accentB: '#F43F5E',
  footerTags: [
    { k: 'DRILL', v: '30 Targets' },
    { k: 'METRICS', v: 'ms/Target + Acc%' },
    { k: 'INPUT', v: 'PointerDown 0-Lag' },
  ],
  panelSvg: `
    <circle cx="178" cy="131" r="96" fill="none" stroke="#1E293B" stroke-width="1.5" stroke-dasharray="6 6"/>
    <circle cx="178" cy="131" r="56" fill="none" stroke="#1E293B" stroke-width="1.5"/>
    <line x1="178" y1="22" x2="178" y2="240" stroke="#1E293B" stroke-width="1.5"/>
    <line x1="40" y1="131" x2="316" y2="131" stroke="#1E293B" stroke-width="1.5"/>
    <!-- Flick path -->
    <polyline points="88,186 146,84 252,96 220,178" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="6 4"/>
    <circle cx="88" cy="186" r="12" fill="#1E293B" stroke="#64748B" stroke-width="2"/>
    <circle cx="146" cy="84" r="14" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="252" cy="96" r="16" fill="#00E5A0" fill-opacity="0.22" stroke="#00E5A0" stroke-width="2.5"/>
    <circle cx="252" cy="96" r="6" fill="#00E5A0"/>
    <!-- Active Target -->
    <circle cx="220" cy="178" r="24" fill="#F43F5E" fill-opacity="0.2" stroke="#F43F5E" stroke-width="3"/>
    <circle cx="220" cy="178" r="12" fill="#F43F5E" fill-opacity="0.45" stroke="#FDA4AF" stroke-width="2"/>
    <circle cx="220" cy="178" r="4" fill="#FFFFFF"/>
  `,
});
renderSvgToPng(ogAimSvg, path.join(OG_DIR, 'og-aim.png'), 1200, 630);

const outputs = [
  'og-cover.png',
  'brand-icon-512.png',
  'favicon.ico',
  'favicon.svg',
  'og/og-cps.png',
  'og/og-hearing.png',
  'og/og-daily.png',
  'og/og-aim.png',
];

for (const rel of outputs) {
  const full = path.join(PUB, rel);
  const sz = fs.statSync(full).size;
  console.log(`${rel.padEnd(24)} ${(sz / 1024).toFixed(1)} KB (${sz} bytes)`);
}
