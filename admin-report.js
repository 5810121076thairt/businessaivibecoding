/* =========================================
   Admin Registration & Course Report Dashboard
   Password: Admin1234
   ========================================= */

const ADMIN_PASSCODE = 'Admin1234';
let isAdminAuthenticated = false;
let activeAdminTab = 'students';
let adminReportData = {
  source: 'local', // 'sheet' | 'local'
  students: [],
  attendance: [],
  assignments: [],
  chatbot: [],
  activity: []
};

const adminUI = {
  th: {
    btnLabel: 'Admin',
    loginTitle: 'เข้าสู่ระบบผู้ดูแล (Admin)',
    loginDesc: 'กรอกรหัสผ่านผู้ดูแลระบบเพื่อดูรายงานผลการลงทะเบียน เช็คชื่อ และส่งงาน',
    passLabel: 'รหัสผ่าน Admin',
    passPh: 'กรอกรหัสผ่าน...',
    loginBtn: 'เข้าสู่ระบบ',
    wrongPass: 'รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง',

    dashTitle: 'รายงานผลการลงทะเบียนและข้อมูลนักศึกษา (Admin)',
    statStudents: 'ลงทะเบียนนักศึกษา',
    statAttendance: 'เช็คชื่อเข้าเรียน',
    statAssignments: 'ส่งงาน / โปรเจกต์',
    statChatbot: 'ถาม-ตอบแชตบอต',
    statActivity: 'บันทึก Logfile กิจกรรม',
    tabStudents: 'รายชื่อลงทะเบียน',
    tabAttendance: 'รายงานเช็คชื่อ',
    tabAssignments: 'รายงานส่งงาน',
    tabChatbot: 'ประวัติแชตบอต',
    tabActivity: 'Logfile กิจกรรม',
    searchPh: 'ค้นหา รหัสนักศึกษา, ชื่อ, คำถาม, กิจกรรม...',
    refreshBtn: 'รีเฟรชข้อมูล',
    exportBtn: 'ส่งออก CSV',
    downloadLogBtn: 'ดาวน์โหลด .log',
    logoutBtn: 'ออกจากระบบ',
    loadingText: 'กำลังดึงข้อมูลล่าสุดจาก Google Sheet...',
    sourceSheet: 'แหล่งข้อมูล: Google Sheet สด (Real-time)',
    sourceLocal: 'แหล่งข้อมูล: ข้อมูลในเครื่อง (อัปเดต Deploy ใหม่ใน Apps Script เพื่อดึงข้อมูลสดจากทุกเครื่อง)',
    emptyTable: 'ไม่พบข้อมูลในหมวดหมู่นี้',
    headers: {
      students: ['วัน-เวลา', 'รหัสนักศึกษา', 'ชื่อ - นามสกุล', 'หมู่เรียน/สาขา', 'อีเมล', 'ติดต่อ'],
      attendance: ['วัน-เวลา', 'รหัสนักศึกษา', 'ชื่อ - นามสกุล', 'ครั้งที่เรียน', 'สถานะ', 'หมายเหตุ'],
      assignments: ['วัน-เวลา', 'รหัสนักศึกษา', 'ชื่อ - นามสกุล', 'ชื่องาน', 'ลิงก์ผลงาน', 'รายละเอียด'],
      chatbot: ['วัน-เวลา', 'ภาษา', 'รหัสนักศึกษา', 'คำถาม', 'คำตอบ', 'สถานะ'],
      activity: ['วัน-เวลา', 'Session', 'รหัสนักศึกษา', 'กิจกรรม (Action)', 'รายละเอียด', 'บริบทหน้าเว็บ']
    }
  },
  en: {
    btnLabel: 'Admin',
    loginTitle: 'Admin Dashboard Login',
    loginDesc: 'Enter the administrator password to view student registration, attendance, and assignment reports.',
    passLabel: 'Admin Password',
    passPh: 'Enter password...',
    loginBtn: 'Sign In',
    wrongPass: 'Incorrect password. Please try again.',

    dashTitle: 'Admin Registration & Activity Report',
    statStudents: 'Registered Students',
    statAttendance: 'Attendance Logs',
    statAssignments: 'Assignments Submitted',
    statChatbot: 'Chatbot Q&A Logs',
    statActivity: 'Activity Logfile',
    tabStudents: 'Registrations',
    tabAttendance: 'Attendance',
    tabAssignments: 'Assignments',
    tabChatbot: 'Chatbot Q&A',
    tabActivity: 'Activity Log',
    searchPh: 'Search by Student ID, Name, Action...',
    refreshBtn: 'Refresh',
    exportBtn: 'Export CSV',
    downloadLogBtn: 'Download .log',
    logoutBtn: 'Logout',
    loadingText: 'Fetching live records from Google Sheet...',
    sourceSheet: 'Source: Live Google Sheet',
    sourceLocal: 'Source: Local Device Logs (Redeploy updated Code.gs in Apps Script to fetch live multi-device sheet data)',
    emptyTable: 'No records found.',
    headers: {
      students: ['Timestamp', 'Student ID', 'Full Name', 'Section / Major', 'Email', 'Contact'],
      attendance: ['Timestamp', 'Student ID', 'Full Name', 'Session', 'Status', 'Note'],
      assignments: ['Timestamp', 'Student ID', 'Full Name', 'Assignment', 'Submission URL', 'Description'],
      chatbot: ['Timestamp', 'Lang', 'Student ID', 'Question', 'Answer', 'Status'],
      activity: ['Timestamp', 'Session', 'Student ID', 'Action', 'Detail', 'Context']
    }
  }
};

function openAdminModal() {
  document.getElementById('adminModal').classList.add('open');
  renderAdminUI();
  if (isAdminAuthenticated) {
    loadAdminReportData();
  } else {
    const passInput = document.getElementById('adminPassInput');
    if (passInput) {
      passInput.value = '';
      setTimeout(() => passInput.focus(), 100);
    }
    const errEl = document.getElementById('adminLoginError');
    if (errEl) errEl.className = 'hub-feedback';
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const inputVal = document.getElementById('adminPassInput').value.trim();
  const errEl = document.getElementById('adminLoginError');

  if (inputVal === ADMIN_PASSCODE) {
    isAdminAuthenticated = true;
    errEl.className = 'hub-feedback';
    renderAdminUI();
    loadAdminReportData();
  } else {
    errEl.className = 'hub-feedback show error';
    errEl.textContent = adminUI[lang].wrongPass;
  }
}

function adminLogout() {
  isAdminAuthenticated = false;
  renderAdminUI();
  const passInput = document.getElementById('adminPassInput');
  if (passInput) passInput.value = '';
}

function switchAdminTab(tab) {
  activeAdminTab = tab;
  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.adminTab === tab);
  });
  renderAdminTable();
}

function collectLocalFallbackData() {
  const logs = (typeof portalState !== 'undefined' && portalState.logs) ? portalState.logs : [];
  const cLogs = (typeof chatLogs !== 'undefined' && Array.isArray(chatLogs)) ? chatLogs : [];
  const aLogs = (typeof activityLogs !== 'undefined' && Array.isArray(activityLogs)) ? activityLogs : [];
  const students = [];
  const attendance = [];
  const assignments = [];
  const chatbot = cLogs.map(c => [
    c.timestamp, c.language, c.studentId || '-', c.question, c.answer, c.matched ? 'Answered' : 'OutOfScope'
  ]);
  const activity = aLogs.map(a => [
    a.timestamp, a.sessionId, a.studentId || '-', a.action, a.detail, a.context
  ]);

  logs.forEach(item => {
    if (item.type === 'student') {
      students.push([item.timestamp, item.studentId, item.fullName, item.section, item.email, item.contact]);
    } else if (item.type === 'attendance') {
      attendance.push([item.timestamp, item.studentId, item.fullName, item.session, item.status, item.note]);
    } else if (item.type === 'assignment') {
      assignments.push([item.timestamp, item.studentId, item.fullName, item.assignment, item.url, item.description]);
    }
  });

  return { source: 'local', students, attendance, assignments, chatbot, activity };
}

async function loadAdminReportData() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = adminUI[lang];
  const srcEl = document.getElementById('adminDataSource');
  if (srcEl) srcEl.textContent = ui.loadingText;

  const baseUrl = typeof getGasWebAppUrl === 'function' ? getGasWebAppUrl() : '';
  if (baseUrl) {
    try {
      const res = await fetch(`${baseUrl}?action=report&_t=${Date.now()}`, { method: 'GET', redirect: 'follow' });
      if (res.ok) {
        const json = await res.json();
        if (json.status === 'ok' && Array.isArray(json.students)) {
          const localCLogs = (typeof chatLogs !== 'undefined' && Array.isArray(chatLogs))
            ? chatLogs.map(c => [c.timestamp, c.language, c.studentId || '-', c.question, c.answer, c.matched ? 'Answered' : 'OutOfScope'])
            : [];
          const localALogs = (typeof activityLogs !== 'undefined' && Array.isArray(activityLogs))
            ? activityLogs.map(a => [a.timestamp, a.sessionId, a.studentId || '-', a.action, a.detail, a.context])
            : [];
          adminReportData = {
            source: 'sheet',
            students: json.students || [],
            attendance: json.attendance || [],
            assignments: json.assignments || [],
            chatbot: Array.isArray(json.chatbot) ? json.chatbot : localCLogs,
            activity: Array.isArray(json.activity) ? json.activity : localALogs
          };
          updateAdminDashboard();
          return;
        }
      }
    } catch (err) {
      // Fallback to local records
    }
  }

  adminReportData = collectLocalFallbackData();
  updateAdminDashboard();
}

function updateAdminDashboard() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = adminUI[lang];

  document.getElementById('admCountStudents').textContent = adminReportData.students.length;
  document.getElementById('admCountAttendance').textContent = adminReportData.attendance.length;
  document.getElementById('admCountAssignments').textContent = adminReportData.assignments.length;
  const cEl = document.getElementById('admCountChatbot');
  if (cEl) cEl.textContent = (adminReportData.chatbot || []).length;
  const aEl = document.getElementById('admCountActivity');
  if (aEl) aEl.textContent = (adminReportData.activity || []).length;

  const srcEl = document.getElementById('adminDataSource');
  if (srcEl) {
    srcEl.textContent = adminReportData.source === 'sheet' ? ui.sourceSheet : ui.sourceLocal;
    srcEl.className = `admin-source-note ${adminReportData.source}`;
  }

  renderAdminTable();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAdminTable() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = adminUI[lang];
  const thead = document.getElementById('adminTableHead');
  const tbody = document.getElementById('adminTableBody');
  const searchVal = (document.getElementById('adminSearchInput')?.value || '').toLowerCase().trim();

  const headers = ui.headers[activeAdminTab];
  thead.innerHTML = `<tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`;

  const rawRows = adminReportData[activeAdminTab] || [];
  const filtered = searchVal
    ? rawRows.filter(row => row.some(cell => String(cell || '').toLowerCase().includes(searchVal)))
    : rawRows;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="${headers.length}" class="admin-empty-cell">${ui.emptyTable}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(row => {
    const cells = row.map((cell, idx) => {
      const safe = escapeHtml(cell);
      if (activeAdminTab === 'assignments' && idx === 4 && /^https?:\/\//i.test(cell)) {
        return `<td><a href="${safe}" target="_blank" rel="noopener noreferrer" class="admin-link">${safe}</a></td>`;
      }
      return `<td>${safe || '-'}</td>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('');
}

function exportAdminCsv() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const headers = adminUI[lang].headers[activeAdminTab];
  const rows = adminReportData[activeAdminTab] || [];
  const lines = [
    headers.map(h => `"${h.replace(/"/g, '""')}"`).join(','),
    ...rows.map(r => r.map(c => `"${String(c || '').replace(/"/g, '""')}"`).join(','))
  ];
  const csv = '\uFEFF' + lines.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `admin-report-${activeAdminTab}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function renderAdminUI() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = adminUI[lang];

  const loginView = document.getElementById('adminLoginView');
  const dashView = document.getElementById('adminDashboardView');
  if (loginView && dashView) {
    loginView.style.display = isAdminAuthenticated ? 'none' : 'block';
    dashView.style.display = isAdminAuthenticated ? 'block' : 'none';
  }

  const textMap = {
    admLoginTitle: ui.loginTitle,
    admLoginDesc: ui.loginDesc,
    admPassLabel: ui.passLabel,
    admLoginBtn: ui.loginBtn,
    admDashTitle: ui.dashTitle,
    admStatStLbl: ui.statStudents,
    admStatAttLbl: ui.statAttendance,
    admStatAsgLbl: ui.statAssignments,
    admStatChatLbl: ui.statChatbot,
    admStatActLbl: ui.statActivity,
    admTabStBtn: ui.tabStudents,
    admTabAttBtn: ui.tabAttendance,
    admTabAsgBtn: ui.tabAssignments,
    admTabChatBtn: ui.tabChatbot,
    admTabActBtn: ui.tabActivity,
    admRefreshBtn: ui.refreshBtn,
    admExportBtn: ui.exportBtn,
    admDownloadLogBtn: ui.downloadLogBtn,
    admLogoutBtn: ui.logoutBtn
  };

  Object.entries(textMap).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });

  const passInput = document.getElementById('adminPassInput');
  if (passInput) passInput.setAttribute('placeholder', ui.passPh);

  const searchInput = document.getElementById('adminSearchInput');
  if (searchInput) searchInput.setAttribute('placeholder', ui.searchPh);

  if (isAdminAuthenticated) {
    updateAdminDashboard();
  }
}

document.getElementById('adminLoginForm')?.addEventListener('submit', handleAdminLogin);
document.getElementById('adminSearchInput')?.addEventListener('input', renderAdminTable);

renderAdminUI();
