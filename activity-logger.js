/* =========================================
   Website-Wide Activity Logger (Logfile Collector)
   Captures every user selection, click, tab switch, form action, and preference change.
   Stores locally in localStorage + syncs to Google Sheet tab "ActivityLogs".
   ========================================= */

const ACTIVITY_LOG_KEY = 'vibecode-activity-logs-v1';
const SESSION_ID_KEY = 'vibecode-session-id';

function getSessionId() {
  let sid = sessionStorage.getItem(SESSION_ID_KEY);
  if (!sid) {
    sid = 'SES-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    sessionStorage.setItem(SESSION_ID_KEY, sid);
  }
  return sid;
}

function loadActivityLogs() {
  try {
    const raw = localStorage.getItem(ACTIVITY_LOG_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return [];
}

let activityLogs = loadActivityLogs();

function saveActivityLogs() {
  try {
    localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(activityLogs));
  } catch (e) { /* ignore */ }
}

function getCurrentContextSummary() {
  const html = document.documentElement;
  const theme = html.getAttribute('data-theme') || 'dark';
  const tpl = html.getAttribute('data-template') || 'modern-tech';
  const lang = html.getAttribute('lang') || 'th';
  const font = document.getElementById('fontIndicator')?.textContent || '100%';
  return `lang=${lang} | theme=${theme} | tpl=${tpl} | font=${font}`;
}

/**
 * Core logging function
 * @param {string} action - Short action code (e.g., 'select_template', 'click_nav')
 * @param {string} detail - Human-readable detail of what was selected/clicked
 */
function logActivity(action, detail) {
  const studentId = (typeof portalState !== 'undefined' && portalState.profile && portalState.profile.studentId)
    ? portalState.profile.studentId
    : '-';

  const now = new Date();
  const timestamp = now.toLocaleString('sv-SE').replace('T', ' '); // YYYY-MM-DD HH:mm:ss
  const context = getCurrentContextSummary();

  const entry = {
    type: 'activity',
    timestamp,
    sessionId: getSessionId(),
    studentId,
    action,
    detail: String(detail || '').substring(0, 200),
    context,
    synced: false
  };

  activityLogs.unshift(entry);
  if (activityLogs.length > 500) activityLogs.pop();
  saveActivityLogs();
  renderLiveLogViewer();

  // Auto-sync to Google Sheet (ActivityLogs tab) in background if Web App URL exists
  if (typeof getGasWebAppUrl === 'function' && typeof postToGas === 'function') {
    const url = getGasWebAppUrl();
    if (url) {
      postToGas(url, entry).then(ok => {
        if (ok) {
          entry.synced = true;
          saveActivityLogs();
        }
      });
    }
  }
}

/**
 * Download standard plain-text .log file
 */
function downloadActivityLogFile() {
  const sourceRows = (typeof adminReportData !== 'undefined' && adminReportData.source === 'sheet' && Array.isArray(adminReportData.activity) && adminReportData.activity.length)
    ? adminReportData.activity
    : activityLogs.map(a => [a.timestamp, a.sessionId, a.studentId, a.action, a.detail, a.context]);

  const header = [
    '# ================================================================',
    '# Website Activity Logfile — Business Website Development with AI Vibecode',
    `# Exported: ${new Date().toLocaleString()}`,
    `# Total Events: ${sourceRows.length}`,
    '# Format: [Timestamp] [SessionID] [StudentID] ACTION | Detail | (Context)',
    '# ================================================================',
    ''
  ];

  const lines = sourceRows.map(r =>
    `[${r[0]}] [${r[1]}] [${r[2] || '-'}] ${r[3]} | ${r[4]} | (${r[5] || ''})`
  );

  const content = [...header, ...lines].join('\n');
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `website-activity-${new Date().toISOString().slice(0, 10)}.log`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadActivityCsvFile() {
  const headers = ['Timestamp', 'SessionID', 'StudentID', 'Action', 'Detail', 'Context'];
  const rows = activityLogs.map(a =>
    [a.timestamp, a.sessionId, a.studentId || '-', a.action, a.detail, a.context]
      .map(v => `"${String(v || '').replace(/"/g, '""')}"`)
      .join(',')
  );
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `website-activity-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function clearLocalActivityLogs() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const msg = lang === 'en' ? 'Clear all local activity logs in this browser?' : 'ต้องการล้างรายการ Logfile ที่บันทึกในเบราว์เซอร์นี้ทั้งหมดหรือไม่?';
  if (!confirm(msg)) return;
  activityLogs = [];
  saveActivityLogs();
  renderLiveLogViewer();
}

function renderLiveLogViewer() {
  const consoleEl = document.getElementById('liveLogConsole');
  const countEl = document.getElementById('liveLogCount');
  const sesEl = document.getElementById('liveLogSession');
  if (!consoleEl) return;

  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const q = (document.getElementById('liveLogSearch')?.value || '').toLowerCase().trim();

  if (countEl) {
    countEl.textContent = lang === 'en'
      ? `${activityLogs.length} Events Logged`
      : `บันทึกแล้ว ${activityLogs.length} กิจกรรม`;
  }
  if (sesEl) sesEl.textContent = `Session: ${getSessionId()}`;

  const btnLog = document.getElementById('liveDownloadLogBtn');
  const btnCsv = document.getElementById('liveDownloadCsvBtn');
  const btnClr = document.getElementById('liveClearLogBtn');
  const searchEl = document.getElementById('liveLogSearch');
  if (btnLog) btnLog.textContent = lang === 'en' ? 'Download .log' : 'ดาวน์โหลด .log';
  if (btnCsv) btnCsv.textContent = lang === 'en' ? 'Download CSV' : 'ดาวน์โหลด CSV';
  if (btnClr) btnClr.textContent = lang === 'en' ? 'Clear Logs' : 'ล้าง Log';
  if (searchEl) searchEl.setAttribute('placeholder', lang === 'en' ? 'Search activity logs...' : 'ค้นหาใน Logfile...');

  const filtered = q
    ? activityLogs.filter(a =>
        `${a.timestamp} ${a.action} ${a.detail} ${a.context} ${a.studentId}`.toLowerCase().includes(q)
      )
    : activityLogs;

  if (!filtered.length) {
    consoleEl.innerHTML = `<div class="portal-empty">${lang === 'en' ? 'No activity logged yet. Click anywhere to record!' : 'ยังไม่มีรายการ Log — ลองคลิกหรือเลือกเมนูต่างๆ เพื่อดูการบันทึกแบบเรียลไทม์'}</div>`;
    return;
  }

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  consoleEl.innerHTML = filtered.slice(0, 80).map(item => `
    <div class="log-line">
      <span class="log-ts">[${esc(item.timestamp)}]</span>
      <span class="log-act">${esc(item.action)}</span>
      <span class="log-det">${esc(item.detail)}</span>
      <span class="log-ctx">${esc(item.context)}</span>
    </div>
  `).join('');
}

document.getElementById('liveLogSearch')?.addEventListener('input', renderLiveLogViewer);

/* =========================================
   Automatic Event Listeners (Delegated Tracking)
   ========================================= */
document.addEventListener('click', (e) => {
  const target = e.target.closest('button, a, label.hub-option');
  if (!target) return;

  // 1. Template selector
  if (target.dataset.templateBtn) {
    logActivity('select_template', `Template: ${target.dataset.templateBtn}`);
    return;
  }

  // 2. Theme selector (Day / Night)
  if (target.dataset.themeBtn) {
    logActivity('select_theme', `Theme: ${target.dataset.themeBtn}`);
    return;
  }

  // 3. Language selector (TH / EN)
  if (target.dataset.langBtn) {
    logActivity('select_language', `Language: ${target.dataset.langBtn}`);
    return;
  }

  // 4. Font size controls
  if (target.id === 'fontDecBtn' || target.id === 'fontIncBtn' || target.id === 'fontIndicator') {
    setTimeout(() => {
      logActivity('change_font_size', `Font size: ${document.getElementById('fontIndicator')?.textContent || '100%'}`);
    }, 30);
    return;
  }

  // 5. Hero Vibecode Simulator tabs
  if (target.classList.contains('vibe-tab')) {
    logActivity('select_simulator', `Preset: ${target.dataset.preset}`);
    return;
  }

  // 6. Learning Hub tabs
  if (target.dataset.hubTab) {
    logActivity('select_hub_tab', `Tab: ${target.dataset.hubTab}`);
    return;
  }

  // 7. Student Portal tabs
  if (target.dataset.portalTab) {
    logActivity('select_portal_tab', `Tab: ${target.dataset.portalTab}`);
    return;
  }

  // 8. Admin tabs
  if (target.dataset.adminTab) {
    logActivity('select_admin_tab', `Tab: ${target.dataset.adminTab}`);
    return;
  }

  // 9. Accordion items (Syllabus & FAQ)
  if (target.classList.contains('accordion-header')) {
    const title = target.textContent.replace(/\s+/g, ' ').trim();
    logActivity('toggle_accordion', title);
    return;
  }

  // 10. Quick reply chips in chatbot
  if (target.classList.contains('quick-chip')) {
    logActivity('chatbot_quick_chip', target.textContent.trim());
    return;
  }

  // 11. Exercise / Quiz radio option selection
  if (target.classList.contains('hub-option')) {
    const input = target.querySelector('input[type="radio"]');
    if (input) {
      logActivity('select_option', `${input.name} = choice #${Number(input.value) + 1}`);
    }
    return;
  }

  // 12. Chatbot toggle button
  if (target.id === 'chatbotFab') {
    logActivity('toggle_chatbot', 'Clicked Chatbot FAB');
    return;
  }

  // 13. Download QR or Links
  if (target.tagName === 'A') {
    const href = target.getAttribute('href') || '';
    const label = target.textContent.replace(/\s+/g, ' ').trim() || href;
    if (target.hasAttribute('download')) {
      logActivity('download_file', `${label} (${href})`);
    } else if (href.startsWith('#')) {
      logActivity('navigate_section', `${label} (${href})`);
    } else if (href) {
      logActivity('click_external_link', `${label} (${href})`);
    }
    return;
  }

  // 14. Other buttons (Check Exercise, Save Worksheet, Submit Quiz, Modals, Export, Copy, Admin)
  if (target.tagName === 'BUTTON') {
    const label = target.textContent.replace(/\s+/g, ' ').trim() || target.getAttribute('aria-label') || target.id || 'button';
    logActivity('click_button', label);
  }
});

// Track <select> dropdown changes (Attendance session/status, Assignment topic, Inquiry role)
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el && el.tagName === 'SELECT') {
    logActivity('select_dropdown', `${el.id || 'select'} = ${el.value}`);
  }
});

// Track form submissions across the entire website
document.addEventListener('submit', (e) => {
  const form = e.target;
  if (!form || !form.id) return;
  logActivity('submit_form', `Form: ${form.id}`);
});

// Log initial page visit once on load
window.addEventListener('load', () => {
  logActivity('page_visit', `Opened ${window.location.pathname || '/index.html'} (${window.innerWidth}x${window.innerHeight})`);
});
renderLiveLogViewer();
