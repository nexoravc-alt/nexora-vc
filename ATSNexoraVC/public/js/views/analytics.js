import { icon } from '../icons.js';
import { esc, exportCandidatesExcel } from '../utils.js';
import { renderFunnelBars, renderScoreDistribution, renderTrendChart } from '../charts.js';

export function renderAnalytics(container, ctx) {
  const { analytics: a, candidates } = ctx;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Hiring Analytics &amp; Insights</h1>
        <p>Measure pipeline velocity, channel quality, score distribution, and talent-pool skill gaps.</p>
      </div>
      <div class="header-actions">
        <a class="btn btn-secondary" href="/api/admin/export">${icon('download', 15)} JSON Backup</a>
        <button class="btn btn-primary" id="an-export-excel">${icon('download', 15)} Export Excel</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Avg ATS Match Score</div>
        <div class="kpi-value">${a.avgScore ?? 0}%</div>
        <div class="kpi-foot">${a.highMatch ?? 0} scored ≥80%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Shortlist Conversion</div>
        <div class="kpi-value">${a.shortlistRate ?? 0}%</div>
        <div class="kpi-foot">Applied → Shortlisted+</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Hire Conversion</div>
        <div class="kpi-value">${a.hireRate ?? 0}%</div>
        <div class="kpi-foot">${a.stageCounts?.hired ?? 0} offer(s) accepted</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Avg Stage Velocity</div>
        <div class="kpi-value">${a.avgDaysInStage ?? 0}d</div>
        <div class="kpi-foot">Active candidates per stage</div>
      </div>
    </div>

    <div class="grid-even">
      <div class="card">
        <div class="card-header"><h3>ATS Score Distribution</h3></div>
        <div class="card-body">${renderScoreDistribution(a.buckets || [])}</div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Stage-by-Stage Funnel</h3></div>
        <div class="card-body">${renderFunnelBars(a.funnel || [])}</div>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <div class="card-header"><h3>Daily Application Volume (14 Days)</h3></div>
      <div class="card-body">${renderTrendChart(a.trend || [])}</div>
    </div>

    <div class="grid-even">
      <div class="card">
        <div class="card-header"><h3>Source ROI Breakdown</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Channel</th><th>Applicants</th><th>Avg Score</th><th>Shortlisted</th><th>Hired</th></tr></thead>
            <tbody>
              ${(a.sources || []).length ? a.sources.map(s => `
                <tr>
                  <td><strong>${esc(s.source)}</strong></td>
                  <td class="tabular">${s.count}</td>
                  <td class="tabular"><strong>${s.avgScore}%</strong></td>
                  <td class="tabular">${s.shortlisted}</td>
                  <td class="tabular">${s.hired}</td>
                </tr>`).join('') : '<tr><td colspan="5" class="empty-mini">No data yet</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Talent Pool Skill Strengths &amp; Gaps</h3></div>
        <div class="card-body">
          <div style="font-size:12px;font-weight:700;color:var(--success);margin-bottom:8px;">Top Matched Skills</div>
          <div class="chip-wrap" style="margin-bottom:16px;">
            ${(a.topSkills || []).map(s => `<span class="chip chip-match">${esc(s.skill)} · ${s.pct}%</span>`).join('') || '<span class="muted">No data</span>'}
          </div>
          <div style="font-size:12px;font-weight:700;color:var(--warn);margin-bottom:8px;">Most Common Gaps (Coach / Probe in Interviews)</div>
          <div class="chip-wrap">
            ${(a.skillGaps || []).map(s => `<span class="chip chip-miss">${esc(s.skill)} · ${s.pct}% missing</span>`).join('') || '<span class="muted">No data</span>'}
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#an-export-excel').onclick = () =>
    exportCandidatesExcel({
      jobId: ctx.state?.jobFilter || 'all',
      filename: `nexoravc-analytics-candidates-${new Date().toISOString().slice(0, 10)}.xlsx`
    });
}
