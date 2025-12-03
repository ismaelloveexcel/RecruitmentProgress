const STORAGE_KEY = "rp-demo-state";

const seedState = {
  lastSaved: Date.now(),
  activePassId: "PASS-MGR-0102",
  passes: [
    {
      passId: "PASS-MGR-0102",
      status: "active",
      createdAt: "2025-01-05T10:00:00Z",
      manager: {
        name: "Faisal Khan",
        role: "Director of Product",
        department: "Product & Design",
        email: "faisal.khan@baynunah.com",
        phone: "+971 50 123 4567",
      },
      requisitions: [
        {
          reqId: "RRF-2025-014",
          positionTitle: "Senior Product Designer",
          department: "Product & Design",
          priority: "Critical",
          location: "Abu Dhabi HQ",
          approval: { received: false, date: null },
          jd: {
            status: "Pending",
            file: { label: "JD-Senior-Designer.pdf", size: "320 KB" },
          },
          recruitmentForm: {
            label: "Recruitment-Form-014.pdf",
            size: "240 KB",
          },
          status: "Sample Review",
          daysOpen: 18,
          positions: 1,
          verbalRequest: true,
          notes: "Verbal request logged, awaiting signed form.",
          onboardingPlan: { include: true },
          assessments: { technical: "Only shortlisted", soft: true },
          availability: {
            dates: ["2025-01-18", "2025-01-20"],
            slots: ["Morning 9-12", "Afternoon 1-4"],
            mode: "Hybrid",
            location: "HQ Boardroom",
            meetingLink: "https://meet.baynunah.com/lenah",
          },
          samples: [
            {
              id: "CAND-001",
              name: "Lena Hart",
              relevant: true,
              rank: 1,
              skills: 8.0,
              soft: 9.0,
              technical: 8.5,
              overall: 8.5,
              status: "Reviewed",
              comment: "Matches leadership focus, available in 30 days.",
              cv: {
                type: "url",
                label: "LinkedIn",
                value: "https://linkedin.com/in/lenahart",
              },
              communicationLog: [
                {
                  date: "2025-01-10",
                  method: "Email",
                  notes: "Sent intro pack & availability check.",
                },
              ],
            },
            {
              id: "CAND-002",
              name: "Omar Rafi",
              relevant: true,
              rank: 2,
              skills: 7.2,
              soft: 7.5,
              technical: 6.8,
              overall: 7.2,
              status: "Reviewed",
              comment: "Needs stronger system-thinking case study.",
              cv: {
                type: "file",
                label: "CV-Omar-Rafi.pdf",
                size: "410 KB",
              },
              communicationLog: [
                {
                  date: "2025-01-11",
                  method: "Phone",
                  notes: "Confirmed interest, asked about remote policy.",
                },
              ],
            },
            {
              id: "CAND-003",
              name: "Nora Al Saadi",
              relevant: false,
              rank: 3,
              skills: 5.4,
              soft: 6.0,
              technical: 5.1,
              overall: 5.5,
              status: "New",
              comment: "Portfolio misaligned. Suggest feedback email.",
              cv: {
                type: "url",
                label: "Portfolio",
                value: "https://nora.design",
              },
              communicationLog: [],
            },
          ],
          shortlist: [
            {
              id: "CAND-001",
              name: "Lena Hart",
              shortlisted: true,
              rank: 1,
              stage: "Interview Scheduled",
              reason: "",
              talentPool: false,
              overall: 8.5,
              cvLink: "https://linkedin.com/in/lenahart",
              managerComment: "Bring system-thinking case study.",
            },
            {
              id: "CAND-002",
              name: "Omar Rafi",
              shortlisted: false,
              rank: 2,
              stage: "Portfolio Review",
              reason: "Skills Gap",
              talentPool: true,
              overall: 7.2,
              cvLink: "",
              managerComment: "Keep on radar for Analyst roles.",
            },
          ],
          interviews: [
            {
              candidateId: "CAND-001",
              candidateName: "Lena Hart",
              interviewDate: "2025-01-18",
              interviewTime: "10:30",
              interviewerNames: "Faisal Khan, Mona Idris",
              interviewMode: "Hybrid",
              interviewDuration: 60,
              scores: {
                communication: 8,
                technical: 8,
                problemSolving: 9,
                cultureFit: 8,
                motivation: 9,
              },
              strengths: "Excellent stakeholder storytelling.",
              concerns: "Needs region familiarity.",
              notes: "Aligns with Baynunah product principles.",
              keyPoints: ["Led redesign for fintech card", "Comfortable with OKRs"],
              recommendation: "Strong Hire",
              managerDecision: "Approved",
              decisionDate: "2025-01-18",
            },
          ],
          activity: [
            {
              timestamp: "2025-01-12T14:45:00Z",
              action: "Manager commented on Lena Hart",
              details: "Proceed to interview",
            },
            {
              timestamp: "2025-01-11T09:12:00Z",
              action: "Sample profiles shared (3)",
              details: "Awaiting manager feedback",
            },
          ],
        },
        {
          reqId: "RRF-2025-018",
          positionTitle: "Product Analyst",
          department: "Product & Design",
          priority: "High",
          location: "Remote (UAE)",
          approval: { received: true, date: "2025-01-08" },
          jd: {
            status: "Attached",
            file: { label: "JD-Product-Analyst.pdf", size: "180 KB" },
          },
          recruitmentForm: {
            label: "Recruitment-Form-018.pdf",
            size: "210 KB",
          },
          status: "Draft",
          daysOpen: 6,
          positions: 2,
          verbalRequest: false,
          onboardingPlan: { include: false },
          assessments: { technical: "Yes", soft: true },
          availability: {
            dates: ["2025-01-25"],
            slots: ["Morning 9-12"],
            mode: "Online",
            meetingLink: "https://zoom.us/j/24488211",
          },
          samples: [
            {
              id: "CAND-004",
              name: "Sara Iqbal",
              relevant: true,
              rank: 2,
              skills: 7.0,
              soft: 8.2,
              technical: 7.5,
              overall: 7.6,
              status: "New",
              comment: "Need salary confirmation (18k).",
              cv: {
                type: "file",
                label: "CV-Sara-Iqbal.pdf",
                size: "380 KB",
              },
              communicationLog: [],
            },
          ],
          shortlist: [],
          interviews: [],
          activity: [
            {
              timestamp: "2025-01-09T11:00:00Z",
              action: "Approval received",
              details: "Signed RRF uploaded",
            },
          ],
        },
      ],
      activity: [
        {
          timestamp: "2025-01-12T14:45:00Z",
          action: "Feedback logged for Lena Hart",
          user: "Faisal Khan",
        },
        {
          timestamp: "2025-01-11T09:12:00Z",
          action: "Sample pack delivered for Sr Product Designer",
          user: "HR",
        },
        {
          timestamp: "2025-01-08T11:17:00Z",
          action: "Pass activated",
          user: "HR",
        },
      ],
    },
  ],
};

const app = {
  state: loadState(),
  views: {
    dashboard: document.getElementById("view-dashboard"),
    pass: document.getElementById("view-pass"),
    reporting: document.getElementById("view-reporting"),
  },
  navButtons: document.querySelectorAll("[data-view-target]"),
  toastContainer: document.getElementById("toastContainer"),
  autosaveLabel: document.getElementById("autosaveIndicator"),
};

init();

function init() {
  renderApp();
  bindNavigation();
  bindGlobalActions();
  startAutosaveTicker();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(seedState);
    return JSON.parse(raw);
  } catch (error) {
    console.warn("Unable to load saved state, falling back to seed.", error);
    return structuredClone(seedState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(app.state));
  } catch (error) {
    console.warn("Unable to persist state.", error);
  }
}

function getActivePass() {
  return app.state.passes.find((p) => p.passId === app.state.activePassId);
}

function renderApp() {
  const pass = getActivePass();
  if (!pass) return;
  app.views.dashboard.innerHTML = renderDashboard(pass);
  app.views.pass.innerHTML = renderManagerPass(pass);
  app.views.reporting.innerHTML = renderReporting(pass);
  updateTopbar(pass);
  attachDynamicHandlers();
}

function renderDashboard(pass) {
  const requisitions = pass.requisitions;
  const openRequisitions = requisitions.filter((req) => req.status !== "Closed");
  const totalPositions = openRequisitions.reduce(
    (sum, req) => sum + (req.positions || 1),
    0
  );
  const approvalPending = requisitions.filter((req) => !req.approval.received)
    .length;
  const jdPending = requisitions.filter((req) => req.jd.status !== "Attached").length;
  const avgDaysOpen =
    requisitions.reduce((sum, req) => sum + req.daysOpen, 0) /
    Math.max(requisitions.length, 1);
  const statusCounts = countBy(requisitions, "status");
  const priorityCounts = countBy(requisitions, "priority");

  const activity = getRecentActivity(pass, 5);

  return `
    <div class="section">
      <div class="section-header">
        <h2>Control Center</h2>
        <button class="button ghost" data-action="refresh">Refresh data</button>
      </div>
      <div class="metrics-grid">
        ${metricCard("Active requisitions", totalPositions, "All open headcount", "info")}
        ${metricCard("Approvals pending", approvalPending, "Awaiting manager sign-off", approvalPending ? "warning" : "success")}
        ${metricCard("JD finalised", requisitions.length - jdPending, `${jdPending} pending`, jdPending ? "warning" : "success")}
        ${metricCard("Avg days open", avgDaysOpen.toFixed(1), "Target: < 20 days", avgDaysOpen > 20 ? "danger" : "success")}
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h3>Quick filters</h3>
        <div class="filter-chips">
          ${renderFilterChip("All", requisitions.length, true)}
          ${Object.entries(statusCounts)
            .map(([status, count]) => renderFilterChip(status, count))
            .join("")}
        </div>
      </div>
      <div class="card-grid">
        <div class="report-card">
          <strong>Pipeline snapshot</strong>
          <div class="mini-chart">
            ${["Draft", "Sample Review", "Shortlisting", "Interview", "Offer"].map(
              (stage) => {
                const value = statusCounts[stage] || 0;
                const height = Math.min(100, value * 25);
                return `<div class="mini-chart__bar" style="height:${height}px"><span>${stage}</span>${value}</div>`;
              }
            ).join("")}
          </div>
        </div>
        <div class="report-card">
          <strong>Priority mix</strong>
          <div class="filter-chips">
            ${Object.entries(priorityCounts)
              .map(([priority, count]) =>
                `<span class="chip ${priority.toLowerCase()} active">${priority} • ${count}</span>`
              )
              .join("")}
          </div>
          <p class="metric-subtext">Critical reqs are auto-flagged to manager.</p>
        </div>
        <div class="report-card">
          <strong>Manager reminders</strong>
          <ul>
            <li>${approvalPending} approvals waiting</li>
            <li>${jdPending} JD uploads missing</li>
            <li>${statusCounts["Interview"] || 0} interviews to evaluate</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h3>Positions overview</h3>
        <button class="button ghost" data-action="export-table">Export table</button>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Priority</th>
              <th>Position</th>
              <th>Status</th>
              <th>Days open</th>
              <th>Manager action</th>
              <th>Attachments</th>
            </tr>
          </thead>
          <tbody>
            ${requisitions
              .map(
                (req) => `
                <tr>
                  <td><span class="badge ${badgeByPriority(req.priority)}">${req.priority}</span></td>
                  <td>${req.positionTitle}</td>
                  <td><span class="badge info">${req.status}</span></td>
                  <td>${req.daysOpen}</td>
                  <td>${req.approval.received ? "JD validation" : "Approval pending"}</td>
                  <td>${req.jd.file?.label || "—"}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h3>Recent activity</h3>
        <button class="button ghost" data-action="view-log">View full log</button>
      </div>
      <div class="timeline">
        ${activity
          .map(
            (item) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-body">
                <p><strong>${item.action}</strong></p>
                <p class="muted">${item.details || item.user || "—"} · ${formatRelativeTime(item.timestamp)}</p>
              </div>
            </div>`
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderManagerPass(pass) {
  return `
    <div class="section">
      <div class="section-header">
        <h2>${pass.manager.name}'s Pass</h2>
        <div class="filter-chips">
          <span class="chip active">Status: ${pass.status}</span>
          <span class="chip">Created ${formatRelativeTime(pass.createdAt)}</span>
        </div>
      </div>
      <div class="info-grid">
        ${infoItem("Manager", `${pass.manager.name}<br/><small>${pass.manager.role}</small>`)}
        ${infoItem("Department", pass.manager.department)}
        ${infoItem("Contact", `${pass.manager.email}<br/>${pass.manager.phone}`)}
        ${infoItem("Active requisitions", pass.requisitions.length)}
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h3>Profile automation intake</h3>
        <button class="button ghost" data-action="simulate-auto-fill">Simulate auto-fill</button>
      </div>
      <div class="grid-two">
        <label class="profile-upload" data-action="upload-cv">
          <input type="file" accept=".pdf,.doc,.docx" />
          <p><strong>Drop CVs or click to browse</strong></p>
          <p class="muted">Auto-extract name, email, phone in seconds.</p>
        </label>
        <div class="report-card">
          <strong>LinkedIn profile sync</strong>
          <p class="muted">Paste LinkedIn URL, we auto-populate candidate profile.</p>
          <div class="info-grid">
            ${infoItem("Latest paste", "https://linkedin.com/in/lenahart")}
            ${infoItem("Fields filled", "Name, headline, location")}
          </div>
          <button class="button primary" data-action="preview-profile">Preview generated profile</button>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h3>Active requisitions</h3>
        <div class="filter-chips">
          ${pass.requisitions
            .map((req) => `<span class="chip">${req.reqId}</span>`)
            .join("")}
        </div>
        <button class="button ghost" data-action="deactivate-pass" ${
          pass.requisitions.every((req) => req.status === "Closed")
            ? ""
            : "disabled"
        }>Deactivate pass</button>
      </div>
      <div class="card-stack">
        ${pass.requisitions.map(renderRequisitionCard).join("")}
      </div>
    </div>
  `;
}

function renderRequisitionCard(req) {
  return `
    <article class="requi-card" data-req="${req.reqId}">
      <div class="requi-header">
        <div>
          <p class="requi-title">${req.positionTitle}</p>
          <p class="muted">${req.reqId} · ${req.location}</p>
        </div>
        <span class="badge ${badgeByPriority(req.priority)}">${req.priority}</span>
      </div>

      <div class="info-grid">
        ${infoItem("Status", req.status)}
        ${infoItem("Days open", req.daysOpen)}
        ${infoItem("Approval", req.approval.received ? `Approved on ${req.approval.date}` : "Pending")}
        ${infoItem("JD status", req.jd.status)}
      </div>

      <p class="subsection-title">Attachments</p>
      <div class="attachment-list">
        <span class="attachment-pill">📄 ${req.recruitmentForm?.label || "Recruitment form"} · ${req.recruitmentForm?.size || "—"}</span>
        <span class="attachment-pill">📝 ${req.jd.file?.label || "JD pending"} · ${req.jd.file?.size || "—"}</span>
      </div>

      <p class="subsection-title">Requirements check</p>
      <div class="filter-chips">
        <span class="chip ${req.approval.received ? "active" : ""}">Approval ${req.approval.received ? "received" : "pending"}</span>
        <span class="chip ${req.jd.status === "Attached" ? "active" : ""}">JD ${req.jd.status}</span>
        <span class="chip">Assessment: ${req.assessments.technical}</span>
        <span class="chip">Slots: ${req.availability.slots.join(", ")}</span>
      </div>

      <p class="subsection-title">Sample profiles</p>
      <div class="table-wrap">
        <table class="table samples-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Candidate</th>
              <th>Overall</th>
              <th>Relevant</th>
              <th>Rank</th>
              <th>Status</th>
              <th>CV / Link</th>
            </tr>
          </thead>
          <tbody>
            ${req.samples
              .map(
                (sample, idx) => `
                <tr class="${sample.overall >= 8 ? "good" : sample.overall >= 6.5 ? "avg" : "low"}">
                  <td>${idx + 1}</td>
                  <td>${sample.name}</td>
                  <td>${sample.overall.toFixed(1)}/10</td>
                  <td><span class="badge ${sample.relevant ? "success" : "danger"}">${sample.relevant ? "Yes" : "No"}</span></td>
                  <td>⭐️ ${sample.rank}</td>
                  <td>${sample.status}</td>
                  <td>${renderCV(sample.cv)}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <p class="subsection-title">Shortlisting</p>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Stage</th>
              <th>Overall</th>
              <th>Talent pool</th>
              <th>Shortlist</th>
            </tr>
          </thead>
          <tbody>
            ${req.shortlist
              .map(
                (candidate) => `
                <tr>
                  <td>${candidate.name}</td>
                  <td>${candidate.stage}</td>
                  <td>${candidate.overall?.toFixed(1) || "—"}</td>
                  <td>${candidate.talentPool ? "✅" : "—"}</td>
                  <td>
                    <label class="shortlist-toggle">
                      <input type="checkbox" data-action="shortlist-toggle" data-req="${req.reqId}" data-candidate="${candidate.id}" ${
                  candidate.shortlisted ? "checked" : ""
                }>
                      ${candidate.shortlisted ? "Shortlisted" : "Review"}
                    </label>
                  </td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      ${
        req.interviews.length
          ? `<p class="subsection-title">Interview evaluations</p>
        ${req.interviews.map((interview) => renderEvaluationCard(req.reqId, interview)).join("")}`
          : ""
      }
    </article>
  `;
}

function renderEvaluationCard(reqId, interview) {
  const scores = interview.scores;
  const rows = [
    ["communication", "Communication"],
    ["technical", "Technical Skills"],
    ["problemSolving", "Problem Solving"],
    ["cultureFit", "Culture Fit"],
    ["motivation", "Motivation"],
  ];
  return `
    <div class="evaluation-card" data-candidate="${interview.candidateId}">
      <div class="section-header" style="padding:0;margin:0">
        <div>
          <p class="requi-title" style="font-size:1rem">${interview.candidateName}</p>
          <p class="muted">${interview.interviewDate} · ${interview.interviewMode}</p>
        </div>
        <span class="badge ${interview.recommendation === "Strong Hire" ? "success" : "info"}">${interview.recommendation}</span>
      </div>
      ${rows
        .map(
          ([key, label]) => `
          <div class="slider-row">
            <label>${label}</label>
            <input type="range" min="1" max="10" value="${scores[key]}" data-action="score-slider" data-req="${reqId}" data-candidate="${interview.candidateId}" data-metric="${key}">
            <span data-score-display="${interview.candidateId}-${key}">${scores[key]}</span>
          </div>`
        )
        .join("")}
      <textarea data-action="notes" data-req="${reqId}" data-candidate="${interview.candidateId}" rows="3" placeholder="Interview notes">${interview.notes || ""}</textarea>
      <div class="filter-chips">
        <span class="chip">Decision: ${interview.managerDecision}</span>
        <span class="chip">Overall ${(average(Object.values(scores)) || 0).toFixed(1)}/10</span>
      </div>
    </div>
  `;
}

function renderReporting(pass) {
  const requisitions = pass.requisitions;
  const candidateCount = requisitions.reduce(
    (sum, req) => sum + req.samples.length,
    0
  );
  const shortlisted = requisitions.reduce(
    (sum, req) => sum + req.shortlist.filter((c) => c.shortlisted).length,
    0
  );
  const interviews = requisitions.reduce(
    (sum, req) => sum + req.interviews.length,
    0
  );

  return `
    <div class="section">
      <div class="section-header">
        <h2>Admin & reporting</h2>
        <p class="muted">HR is the sole admin. Batch options keep things fast.</p>
      </div>
      <div class="reporting-grid">
        <div class="report-card">
          <strong>Exports</strong>
          <p class="muted">One click JSON/CSV/PDF packs for every pass.</p>
          <button class="button primary" data-action="export-all">Export active pass</button>
          <button class="button ghost" data-action="download-zip">Download ZIP bundle</button>
        </div>
        <div class="report-card">
          <strong>Batch upload</strong>
          <p class="muted">Import CSV of candidates and auto split by requisition.</p>
          <button class="button ghost" data-action="batch-upload">Upload CSV</button>
          <button class="button ghost" data-action="bulk-cv">Bulk CV ingest</button>
        </div>
        <div class="report-card">
          <strong>Automation</strong>
          <p class="muted">CV + LinkedIn parsing keeps candidate profiles updated.</p>
          <ul>
            <li>LinkedIn auto-fill enabled</li>
            <li>CV metadata extraction enabled</li>
            <li>Reminder automation ready</li>
          </ul>
        </div>
        <div class="report-card">
          <strong>Reporting stats</strong>
          <p>Total candidates tracked: ${candidateCount}</p>
          <p>Currently shortlisted: ${shortlisted}</p>
          <p>Interviews logged: ${interviews}</p>
        </div>
      </div>
    </div>
  `;
}

function metricCard(title, value, subtitle, tone = "info") {
  return `
    <div class="metric-card">
      <span class="badge ${tone}">${title}</span>
      <span class="metric-value">${value}</span>
      <span class="metric-subtext">${subtitle}</span>
    </div>
  `;
}

function infoItem(label, value) {
  return `
    <div class="info-item">
      <p>${label}</p>
      <strong>${value}</strong>
    </div>
  `;
}

function renderFilterChip(label, count, active = false) {
  return `<span class="chip ${active ? "active" : ""}">${label} • ${count}</span>`;
}

function renderCV(cv) {
  if (!cv) return "—";
  if (cv.type === "url") {
    return `<a href="${cv.value}" target="_blank" rel="noreferrer">🔗 ${cv.label}</a>`;
  }
  return `${cv.label || "CV"} · ${cv.size || ""}`;
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = item[key] || "Other";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function badgeByPriority(priority) {
  const map = {
    Critical: "danger",
    High: "warning",
    Medium: "info",
    Low: "success",
  };
  return map[priority] || "info";
}

function getRecentActivity(pass, limit = 5) {
  const reqActivities = pass.requisitions.flatMap((req) =>
    req.activity.map((item) => ({ ...item, reqId: req.reqId }))
  );
  const combined = [...pass.activity, ...reqActivities];
  return combined
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, limit);
}

function average(values) {
  if (!values.length) return 0;
  const total = values.reduce((sum, value) => sum + Number(value || 0), 0);
  return total / values.length;
}

function formatRelativeTime(timestamp) {
  if (!timestamp) return "—";
  const date = new Date(timestamp);
  const diffMs = date.getTime() - Date.now();
  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const ranges = [
    ["year", 1000 * 60 * 60 * 24 * 365],
    ["month", 1000 * 60 * 60 * 24 * 30],
    ["week", 1000 * 60 * 60 * 24 * 7],
    ["day", 1000 * 60 * 60 * 24],
    ["hour", 1000 * 60 * 60],
    ["minute", 1000 * 60],
  ];
  for (const [unit, amount] of ranges) {
    if (Math.abs(diffMs) > amount) {
      return formatter.format(Math.round(diffMs / amount), unit);
    }
  }
  return "just now";
}

function updateTopbar(pass) {
  const badge = document.querySelector(".status-badge");
  if (badge) {
    badge.textContent = derivePassStage(pass);
  }
  const passPill = document.querySelector(".status-pill");
  if (passPill) {
    passPill.textContent = pass.passId;
  }
}

function derivePassStage(pass) {
  const statuses = pass.requisitions.map((req) => req.status);
  if (statuses.every((status) => status === "Closed")) return "Closed";
  if (statuses.some((status) => status === "Interview")) return "Interview";
  if (statuses.some((status) => status === "Shortlisting")) return "Shortlisting";
  if (statuses.some((status) => status === "Sample Review")) return "Sample Review";
  return "Draft";
}

function bindNavigation() {
  app.navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.viewTarget;
      document
        .querySelectorAll(".view")
        .forEach((view) => view.classList.toggle("active", view.id === `view-${target}`));
      app.navButtons.forEach((nav) => nav.classList.toggle("active", nav === btn));
      showToast(`Switched to ${btn.textContent.trim()}`);
    });
  });
}

function bindGlobalActions() {
  document.getElementById("shareBtn").addEventListener("click", () => {
    navigator.clipboard
      .writeText(`https://pass.baynunah.com/manager/${app.state.activePassId}`)
      .then(() => showToast("Share link copied"))
      .catch(() => showToast("Link: https://pass.baynunah.com/manager/preview"));
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    const data = JSON.stringify(app.state, null, 2);
    downloadBlob(data, "application/json", "manager-pass.json");
    showToast("JSON export generated");
  });

  document
    .getElementById("batchDownloadBtn")
    .addEventListener("click", () => showToast("ZIP download placeholder"));

  document.getElementById("newPassBtn").addEventListener("click", () => {
    showToast("New pass creation coming soon");
  });

  document.getElementById("importBtn").addEventListener("click", () => {
    showToast("Batch upload dialogue placeholder");
  });
}

function attachDynamicHandlers() {
  document
    .querySelectorAll('[data-action="shortlist-toggle"]')
    .forEach((input) =>
      input.addEventListener("change", () =>
        updateShortlist(input.dataset.req, input.dataset.candidate, input.checked)
      )
    );

  document
    .querySelectorAll('[data-action="score-slider"]')
    .forEach((slider) =>
      slider.addEventListener("input", () =>
        updateScore(
          slider.dataset.req,
          slider.dataset.candidate,
          slider.dataset.metric,
          Number(slider.value)
        )
      )
    );

  document
    .querySelectorAll('[data-action="deactivate-pass"]')
    .forEach((button) =>
      button.addEventListener("click", () => showToast("Pass deactivation enabled when all requisitions close"))
    );

  document
    .querySelectorAll('[data-action="simulate-auto-fill"]')
    .forEach((button) =>
      button.addEventListener("click", () => showToast("Parsed LinkedIn headline + key skills"))
    );

  document
    .querySelectorAll('[data-action="export-all"]')
    .forEach((button) =>
      button.addEventListener("click", () => showToast("Exported full dataset"))
    );

  document
    .querySelectorAll('[data-action="batch-upload"]')
    .forEach((button) =>
      button.addEventListener("click", () => showToast("Batch upload wizard coming soon"))
    );
}

function updateShortlist(reqId, candidateId, value) {
  const pass = getActivePass();
  const requisition = pass.requisitions.find((req) => req.reqId === reqId);
  if (!requisition) return;
  const entry = requisition.shortlist.find((candidate) => candidate.id === candidateId);
  if (!entry) return;
  entry.shortlisted = value;
  entry.stage = value ? "Shortlisted" : "Review";
  notifyChange("Shortlist updated");
}

function updateScore(reqId, candidateId, metric, value) {
  const pass = getActivePass();
  const requisition = pass.requisitions.find((req) => req.reqId === reqId);
  if (!requisition) return;
  const interview = requisition.interviews.find(
    (item) => item.candidateId === candidateId
  );
  if (!interview) return;
  interview.scores[metric] = value;
  const target = document.querySelector(
    `[data-score-display="${candidateId}-${metric}"]`
  );
  if (target) target.textContent = value;
  notifyChange("Interview score adjusted");
}

function notifyChange(message) {
  app.state.lastSaved = Date.now();
  saveState();
  renderApp();
  showToast(message);
}

function startAutosaveTicker() {
  const update = () => {
    if (!app.autosaveLabel) return;
    const diffMs = Date.now() - app.state.lastSaved;
    const seconds = Math.floor(diffMs / 1000);
    app.autosaveLabel.textContent =
      seconds < 3 ? "Auto-saved just now" : `Last saved ${seconds}s ago`;
  };
  update();
  setInterval(update, 4000);
}

function showToast(message) {
  if (!app.toastContainer) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  app.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("fade-out");
    toast.addEventListener("transitionend", () => toast.remove(), { once: true });
  }, 2200);
}

function downloadBlob(content, mimeType, filename) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
