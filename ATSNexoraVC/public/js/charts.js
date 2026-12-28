// Lightweight responsive inline SVG charts — zero dependencies.

import { esc } from './utils.js';

export function renderTrendChart(trend = []) {
  if (!trend.length) return '<div class="empty-mini">No application activity yet</div>';
  const W = 540, H = 190, padL = 28, padR = 12, padT = 18, padB = 30;
  const maxVal = Math.max(3, ...trend.map(t => t.count));
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const stepX = trend.length > 1 ? innerW / (trend.length - 1) : innerW;

  const pts = trend.map((t, i) => ({
    x: padL + i * stepX,
    y: padT + innerH - (t.count / maxVal) * innerH,
    ...t
  }));

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(padT + innerH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padT + innerH).toFixed(1)} Z`;

  const gridLines = [0, 0.5, 1].map(ratio => {
    const y = padT + innerH - ratio * innerH;
    const v = Math.round(ratio * maxVal);
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="chart-grid"/>
            <text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="chart-label">${v}</text>`;
  }).join('');

  const xLabels = pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1).map(p =>
    `<text x="${p.x}" y="${H - 8}" text-anchor="middle" class="chart-label">${esc(p.label)}</text>`
  ).join('');

  const dots = pts.map(p =>
    `<g class="chart-pt">
      <circle cx="${p.x}" cy="${p.y}" r="3.6" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>
      <title>${esc(p.label)}: ${p.count} applicant${p.count === 1 ? '' : 's'}</title>
    </g>`
  ).join('');

  return `
    <svg viewBox="0 0 ${W} ${H}" class="svg-chart" role="img" aria-label="14-day application trend">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6366f1" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#6366f1" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaPath}" fill="url(#trendFill)"/>
      <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}
      ${xLabels}
    </svg>`;
}

export function renderFunnelBars(funnel = []) {
  const max = Math.max(1, ...funnel.map(f => f.count));
  const colors = ['#64748b', '#3b82f6', '#7c3aed', '#d97706', '#4f46e5', '#059669'];
  return `
    <div class="funnel-list">
      ${funnel.map((step, i) => {
        const pct = Math.round((step.count / max) * 100);
        const conv = i > 0 && funnel[i - 1].count > 0 ? Math.round((step.count / funnel[i - 1].count) * 100) : 100;
        return `
          <div class="funnel-row">
            <div class="funnel-label">${esc(step.label)}</div>
            <div class="funnel-track">
              <div class="funnel-fill" style="width:${Math.max(step.count ? 6 : 0, pct)}%; background:${colors[i % colors.length]}"></div>
            </div>
            <div class="funnel-meta">
              <strong>${step.count}</strong>
              ${i > 0 ? `<span class="muted">${conv}%</span>` : `<span class="muted">100%</span>`}
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

export function renderScoreDistribution(buckets = []) {
  const max = Math.max(1, ...buckets.map(b => b.count));
  const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#6366f1', '#10b981'];
  return `
    <div class="dist-chart">
      ${buckets.map((b, i) => {
        const h = Math.max(b.count ? 14 : 4, Math.round((b.count / max) * 120));
        return `
          <div class="dist-col" title="${b.label}: ${b.count} candidates">
            <div class="dist-count">${b.count}</div>
            <div class="dist-bar-wrap">
              <div class="dist-bar" style="height:${h}px; background:${colors[i]}"></div>
            </div>
            <div class="dist-label">${esc(b.label)}</div>
          </div>`;
      }).join('')}
    </div>`;
}

export function renderScoreRing(score = 0, size = 76) {
  const stroke = 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const offset = c - (clamped / 100) * c;
  const color = clamped >= 82 ? '#10b981' : clamped >= 66 ? '#4f46e5' : clamped >= 48 ? '#f59e0b' : '#ef4444';
  return `
    <div class="score-ring" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${stroke}"/>
        <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
          stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
          transform="rotate(-90 ${size/2} ${size/2})"/>
      </svg>
      <div class="score-ring-val" style="color:${color}">${clamped}</div>
    </div>`;
}
