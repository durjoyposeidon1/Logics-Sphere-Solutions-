import { writeFileSync, mkdirSync, rmSync } from 'fs';
import { spawnSync } from 'child_process';
import { join } from 'path';

mkdirSync('/app/applet/public/videos', { recursive: true });

function renderAgencyOfficeFrame(t, width = 1280, height = 720) {
  // t from 0 to 1
  const cycle = Math.sin(t * Math.PI * 2);
  const cycleCos = Math.cos(t * Math.PI * 2);
  const glow = 0.5 + 0.3 * cycle;
  const graphShift = t * 100;
  
  // Wave 1 for Google Ads analytics
  const points1 = [];
  for (let x = 0; x <= 400; x += 20) {
    const y = 50 + Math.sin((x / 50) + t * Math.PI * 2) * 25 + Math.cos((x / 30) - t * Math.PI) * 15;
    points1.push(`${x},${y}`);
  }

  // Wave 2 for Meta Ads conversion
  const points2 = [];
  for (let x = 0; x <= 400; x += 20) {
    const y = 80 + Math.cos((x / 45) + t * Math.PI * 2) * 20 + Math.sin((x / 35) + t * Math.PI) * 12;
    points2.push(`${x},${y}`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#040e1b"/>
        <stop offset="50%" stop-color="#071A2F"/>
        <stop offset="100%" stop-color="#0a2542"/>
      </linearGradient>
      <linearGradient id="blueGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#0070F3" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#2EA8FF" stop-opacity="0.9"/>
      </linearGradient>
      <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#06B6D4" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.9"/>
      </linearGradient>
      <radialGradient id="screenAmbient1" cx="${450 + cycle * 40}" cy="300" r="350" fx="${450 + cycle * 40}" fy="300" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#2EA8FF" stop-opacity="${0.22 + glow * 0.1}"/>
        <stop offset="50%" stop-color="#0070F3" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="#071A2F" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="screenAmbient2" cx="${850 - cycle * 30}" cy="380" r="400" fx="${850 - cycle * 30}" fy="380" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="${0.18 + glow * 0.08}"/>
        <stop offset="60%" stop-color="#071A2F" stop-opacity="0.04"/>
        <stop offset="100%" stop-color="#071A2F" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <!-- Deep Navy Background -->
    <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>

    <!-- Subtle Ambient Screen Glows -->
    <rect width="${width}" height="${height}" fill="url(#screenAmbient1)"/>
    <rect width="${width}" height="${height}" fill="url(#screenAmbient2)"/>

    <!-- Perspective Grid - Modern Tech Office Floor & Glass Walls -->
    <g stroke="#0D2A4A" stroke-width="1.2" opacity="0.45">
      ${Array.from({ length: 14 }).map((_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100 + cycle * 20}" y2="${height}"/>`).join('')}
      ${Array.from({ length: 10 }).map((_, i) => `<line x1="0" y1="${i * 80}" x2="${width}" y2="${i * 80}"/>`).join('')}
    </g>

    <!-- Glass Wall Partitions & Blue Light Reflections -->
    <path d="M 180,0 L 280,${height}" stroke="#2EA8FF" stroke-width="2.5" opacity="${0.25 + glow * 0.15}"/>
    <path d="M 1100,0 L 1020,${height}" stroke="#0070F3" stroke-width="2" opacity="${0.2 + glow * 0.1}"/>

    <!-- Left Workstation Monitor - Google Ads & Campaign Analytics -->
    <g transform="translate(${160 + cycle * 15}, 180)">
      <!-- Monitor Frame -->
      <rect x="0" y="0" width="380" height="230" rx="14" fill="#061527" stroke="#1E3A5F" stroke-width="3" filter="drop-shadow(0 0 15px rgba(46,168,255,0.25))"/>
      <rect x="16" y="16" width="348" height="198" rx="8" fill="#091E36" opacity="0.95"/>
      <!-- Header Bar -->
      <rect x="24" y="24" width="332" height="22" rx="4" fill="#0D2A4A"/>
      <circle cx="38" cy="35" r="4" fill="#EF4444"/>
      <circle cx="52" cy="35" r="4" fill="#F59E0B"/>
      <circle cx="66" cy="35" r="4" fill="#10B981"/>
      <text x="82" y="39" fill="#2EA8FF" font-family="monospace" font-size="9" font-weight="bold">GOOGLE ADS &bull; CAMPAIGN ROAS: 4.8X</text>
      <!-- Graphs Inside Monitor -->
      <path d="M 30,${150} L ${points1.map(p => {
        const [px, py] = p.split(',');
        return `${30 + Number(px) * 0.8},${60 + Number(py) * 0.7}`;
      }).join(' L ')}" fill="none" stroke="url(#blueGlow)" stroke-width="3"/>
      <!-- Graph Dots -->
      <circle cx="${180 + cycle * 30}" cy="${110 + cycleCos * 10}" r="5" fill="#FFFFFF" stroke="#2EA8FF" stroke-width="2"/>
      <!-- Metric Bars -->
      <rect x="30" y="180" width="70" height="8" rx="3" fill="#2EA8FF" opacity="0.8"/>
      <rect x="110" y="180" width="95" height="8" rx="3" fill="#0070F3" opacity="0.7"/>
      <rect x="215" y="180" width="60" height="8" rx="3" fill="#10B981" opacity="0.9"/>
    </g>

    <!-- Center-Right Workstation Monitor - Meta Ads & Lead Generation Funnel -->
    <g transform="translate(${640 - cycle * 12}, 140)">
      <!-- Monitor Frame -->
      <rect x="0" y="0" width="440" height="260" rx="14" fill="#061527" stroke="#1E3A5F" stroke-width="3" filter="drop-shadow(0 0 25px rgba(56,189,248,0.3))"/>
      <rect x="16" y="16" width="408" height="228" rx="8" fill="#081C33"/>
      <!-- Header Bar -->
      <rect x="24" y="24" width="392" height="22" rx="4" fill="#0D2A4A"/>
      <circle cx="38" cy="35" r="4" fill="#EF4444"/>
      <circle cx="52" cy="35" r="4" fill="#F59E0B"/>
      <circle cx="66" cy="35" r="4" fill="#10B981"/>
      <text x="82" y="39" fill="#38BDF8" font-family="monospace" font-size="9" font-weight="bold">LEAD CONVERSIONS &bull; QUALIFIED PIPELINE</text>
      <!-- Meta Wave Graph -->
      <path d="M 30,${160} L ${points2.map(p => {
        const [px, py] = p.split(',');
        return `${30 + Number(px) * 0.95},${70 + Number(py) * 0.8}`;
      }).join(' L ')}" fill="none" stroke="url(#cyanGlow)" stroke-width="3.5"/>
      <!-- Secondary Trendline -->
      <path d="M 30,${120 + cycle * 8} Q 200,${90 - cycle * 15} 410,${75 + cycle * 5}" fill="none" stroke="#2EA8FF" stroke-width="2" stroke-dasharray="6,4" opacity="0.75"/>
      <!-- Stat Counters -->
      <g transform="translate(30, 185)">
        <rect x="0" y="0" width="115" height="42" rx="6" fill="#0D2A4A" stroke="#1E3A5F" stroke-width="1"/>
        <text x="12" y="18" fill="#94A3B8" font-family="sans-serif" font-size="8" font-weight="bold">ACTIVE LEADS</text>
        <text x="12" y="35" fill="#2EA8FF" font-family="monospace" font-size="14" font-weight="bold">1,480+</text>
      </g>
      <g transform="translate(160, 185)">
        <rect x="0" y="0" width="115" height="42" rx="6" fill="#0D2A4A" stroke="#1E3A5F" stroke-width="1"/>
        <text x="12" y="18" fill="#94A3B8" font-family="sans-serif" font-size="8" font-weight="bold">AVG. CPA</text>
        <text x="12" y="35" fill="#10B981" font-family="monospace" font-size="14" font-weight="bold">-34.2%</text>
      </g>
      <g transform="translate(290, 185)">
        <rect x="0" y="0" width="115" height="42" rx="6" fill="#0D2A4A" stroke="#1E3A5F" stroke-width="1"/>
        <text x="12" y="18" fill="#94A3B8" font-family="sans-serif" font-size="8" font-weight="bold">CONV. RATE</text>
        <text x="12" y="35" fill="#38BDF8" font-family="monospace" font-size="14" font-weight="bold">8.45%</text>
      </g>
    </g>

    <!-- Keyboard & Workstation Glass Desk Reflection -->
    <ellipse cx="640" cy="580" rx="550" ry="120" fill="#071A2F" opacity="0.8"/>
    <ellipse cx="640" cy="580" rx="420" ry="60" fill="#0070F3" opacity="${0.08 + glow * 0.05}"/>

    <!-- Floating Cyber Network Particles -->
    ${[
      [220, 120], [380, 80], [520, 220], [800, 90], [980, 130], [1120, 240], [400, 480], [780, 520], [960, 470]
    ].map(([x, y], idx) => {
      const px = x + Math.sin(t * Math.PI * 2 + idx) * 18;
      const py = y + Math.cos(t * Math.PI * 2 + idx * 1.5) * 12;
      return `<circle cx="${px}" cy="${py}" r="${2.5 + (idx % 3)}" fill="#2EA8FF" opacity="${0.4 + (idx % 4) * 0.15}"/>`;
    }).join('')}

    <!-- High-Tech Cyber Scanning Beam Line -->
    <line x1="0" y1="${120 + t * 480}" x2="${width}" y2="${120 + t * 480}" stroke="#2EA8FF" stroke-width="1" opacity="${0.12 + cycle * 0.06}" stroke-dasharray="12,8"/>

    <!-- Subtle Cinematic Film Vignette -->
    <rect width="${width}" height="${height}" fill="none" stroke="#040e1b" stroke-width="40" opacity="0.6"/>
  </svg>`;
}

function renderAnalyticsStreamFrame(t, width = 1280, height = 720) {
  const cycle = Math.sin(t * Math.PI * 2);
  const glow = 0.5 + 0.3 * cycle;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#020813"/>
        <stop offset="60%" stop-color="#071A2F"/>
        <stop offset="100%" stop-color="#0c233c"/>
      </linearGradient>
      <linearGradient id="glowLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#2EA8FF"/>
        <stop offset="50%" stop-color="#0070F3"/>
        <stop offset="100%" stop-color="#38BDF8"/>
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bg2)"/>

    <!-- Multi-layered Digital Sine Grid -->
    ${Array.from({ length: 6 }).map((_, layer) => {
      const pts = [];
      for (let x = 0; x <= width; x += 40) {
        const y = 360 + Math.sin((x / (140 + layer * 30)) + t * Math.PI * 2 + layer) * (60 + layer * 25);
        pts.push(`${x},${y}`);
      }
      return `<path d="M ${pts.join(' L ')}" fill="none" stroke="url(#glowLine)" stroke-width="${1.5 + layer * 0.4}" opacity="${0.2 + (layer / 10) + glow * 0.1}"/>`;
    }).join('')}

    <!-- Concentric Target Radar / Marketing Reach Orbit -->
    <g transform="translate(${640 + cycle * 20}, 360)">
      <circle cx="0" cy="0" r="160" fill="none" stroke="#2EA8FF" stroke-width="1" stroke-dasharray="6,6" opacity="${0.3 + glow * 0.15}"/>
      <circle cx="0" cy="0" r="260" fill="none" stroke="#0070F3" stroke-width="1.2" stroke-dasharray="12,8" opacity="${0.2 + glow * 0.1}"/>
      <circle cx="0" cy="0" r="380" fill="none" stroke="#38BDF8" stroke-width="0.8" opacity="0.15"/>
      <!-- Sweeping Radar Line -->
      <line x1="0" y1="0" x2="${Math.cos(t * Math.PI * 2) * 260}" y2="${Math.sin(t * Math.PI * 2) * 260}" stroke="#2EA8FF" stroke-width="2" opacity="0.6"/>
    </g>

    <!-- Marketing KPIs Floating Badges -->
    <g transform="translate(180, 240)">
      <rect x="0" y="0" width="220" height="70" rx="12" fill="#071A2F" stroke="#2EA8FF" stroke-width="1.5" opacity="0.85"/>
      <text x="20" y="30" fill="#94A3B8" font-family="sans-serif" font-size="10" font-weight="bold">TARGET AUDIENCE REACH</text>
      <text x="20" y="55" fill="#2EA8FF" font-family="monospace" font-size="18" font-weight="bold">2.4M IMPRESSIONS</text>
    </g>

    <g transform="translate(880, 420)">
      <rect x="0" y="0" width="220" height="70" rx="12" fill="#071A2F" stroke="#38BDF8" stroke-width="1.5" opacity="0.85"/>
      <text x="20" y="30" fill="#94A3B8" font-family="sans-serif" font-size="10" font-weight="bold">CONVERSION REVENUE</text>
      <text x="20" y="55" fill="#10B981" font-family="monospace" font-size="18" font-weight="bold">+284% GROWTH</text>
    </g>
  </svg>`;
}

async function generateVideo(renderFn, outPath, totalFrames = 90, fps = 30) {
  const tmpDir = join('/tmp', `vframes_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  mkdirSync(tmpDir, { recursive: true });

  console.log(`Generating ${totalFrames} frames for ${outPath}...`);
  for (let i = 0; i < totalFrames; i++) {
    const t = i / totalFrames;
    const svg = renderFn(t);
    writeFileSync(join(tmpDir, `frame_${String(i).padStart(4, '0')}.svg`), svg);
  }

  console.log(`Encoding video with ffmpeg -> ${outPath}...`);
  const ffmpegRes = spawnSync('ffmpeg', [
    '-y',
    '-framerate', String(fps),
    '-i', join(tmpDir, 'frame_%04d.svg'),
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-preset', 'fast',
    '-crf', '24',
    '-movflags', '+faststart',
    outPath
  ], { encoding: 'utf-8' });

  if (ffmpegRes.status !== 0) {
    console.error('FFmpeg failed:', ffmpegRes.stderr);
  } else {
    console.log(`Successfully generated ${outPath}!`);
  }

  rmSync(tmpDir, { recursive: true, force: true });
}

async function main() {
  await generateVideo(renderAgencyOfficeFrame, '/app/applet/public/videos/agency-dark-office.mp4', 90, 30);
  await generateVideo(renderAnalyticsStreamFrame, '/app/applet/public/videos/agency-analytics-screens.mp4', 90, 30);
  console.log('Video generation complete!');
}

main().catch(console.error);
