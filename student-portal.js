/* =========================================
   Student Portal: Registration, Attendance & Assignment Submission
   Auto-Sync to Google Sheet ID: 1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ
   ========================================= */

const TARGET_SHEET_ID = '1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ';
const TARGET_SHEET_URL = `https://docs.google.com/spreadsheets/d/${TARGET_SHEET_ID}/edit`;

/**
 * วาง Google Apps Script Web App URL (ลงท้ายด้วย /exec) ที่นี่
 * เพื่อให้นักศึกษาทุกคนส่งข้อมูลเข้า Google Sheet อัตโนมัติทันทีโดยไม่ต้องตั้งค่าเอง
 */
const DEFAULT_GAS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwnFthdRqYNHTTFMkO0hUdiHCJj1CwRunGeUpoRkC0sLB0hjJfPITInMtWzRpflqt1L/exec';

const PORTAL_STORAGE_KEY = 'vibecode-student-portal-v1';
const GAS_URL_STORAGE_KEY = 'vibecode-gas-webapp-url';

const portalUI = {
  th: {
    tabStudent: '1. ลงทะเบียนนักศึกษา',
    tabAttendance: '2. เช็คชื่อเข้าเรียน',
    tabAssignment: '3. ส่งงาน / โปรเจกต์',
    sheetReady: 'เชื่อมต่อ Google Sheet อัตโนมัติพร้อมใช้งาน',
    sheetPending: 'รอใส่ Web App URL เพื่อส่งเข้า Google Sheet อัตโนมัติ (บันทึกในเครื่องไว้ก่อน)',
    openSheetBtn: 'เปิด Google Sheet',
    configBtn: 'ตั้งค่า Web App URL',

    /* Form labels */
    stIdLabel: 'รหัสนักศึกษา *',
    stIdPh: 'เช่น 6710123456',
    stNameLabel: 'ชื่อ - นามสกุล *',
    stNamePh: 'เช่น นางสาวสมหญิง รักเรียน',
    stSecLabel: 'หมู่เรียน / สาขาวิชา *',
    stSecPh: 'เช่น Sec 01 / บริหารธุรกิจ',
    stEmailLabel: 'อีเมลนักศึกษา *',
    stContactLabel: 'เบอร์โทร หรือ Line ID',
    stContactPh: 'เช่น 08x-xxx-xxxx หรือ @lineid',
    stSubmitBtn: 'บันทึกข้อมูลนักศึกษาอัตโนมัติ',

    attSessionLabel: 'ครั้งที่เรียน / หัวข้อ *',
    attStatusLabel: 'สถานะการเข้าเรียน *',
    attStatus1: 'มาเรียน (Present)',
    attStatus2: 'มาสาย (Late)',
    attStatus3: 'เรียนออนไลน์ (Online)',
    attNoteLabel: 'หมายเหตุ (ไม่บังคับ)',
    attNotePh: 'เช่น เข้าเรียนตรงเวลา / แจ้งเหตุผลเพิ่มเติม',
    attSubmitBtn: 'เช็คชื่อเข้าเรียนทันที',

    asgTopicLabel: 'เลือกงานที่ส่ง *',
    asgUrlLabel: 'ลิงก์ผลงาน (GitHub Pages / Google Drive / URL) *',
    asgUrlPh: 'https://username.github.io/my-business-web/',
    asgDescLabel: 'คำอธิบายผลงาน / จุดเด่น',
    asgDescPh: 'อธิบายสั้นๆ เกี่ยวกับเว็บไซต์หรือใบงานที่ส่ง...',
    asgSubmitBtn: 'ส่งงานเข้า Google Sheet อัตโนมัติ',

    /* History & Status */
    historyTitle: 'ประวัติการบันทึกข้อมูลของคุณ',
    exportCsvBtn: 'ดาวน์โหลด CSV',
    noHistory: 'ยังไม่มีประวัติการบันทึกข้อมูลในเครื่องนี้',
    syncedBadge: 'ส่งเข้า Google Sheet แล้ว ✓',
    localBadge: 'บันทึกในเครื่องแล้ว (รอ Web App URL)',
    sendingMsg: 'กำลังส่งข้อมูลเข้า Google Sheet อัตโนมัติ...',
    sentSuccess: 'บันทึกและส่งข้อมูลเข้า Google Sheet เรียบร้อยแล้ว!',
    savedLocalOnly: 'บันทึกข้อมูลลงเครื่องแล้ว (กรุณาตั้งค่า Apps Script Web App URL เพื่อให้ซิงก์เข้า Google Sheet อัตโนมัติ)',
    typeStudent: 'ลงทะเบียนนักศึกษา',
    typeAttendance: 'เช็คชื่อเข้าเรียน',
    typeAssignment: 'ส่งงาน',

    /* Setup Modal */
    cfgTitle: 'ตั้งค่าการเชื่อมต่อ Google Sheet อัตโนมัติ',
    cfgDesc: 'วาง Google Apps Script Web App URL (ที่ Deploy จากไฟล์ google-apps-script/Code.gs) เพื่อส่งข้อมูลเข้าชีต 1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ อัตโนมัติ',
    cfgUrlLabel: 'Google Apps Script Web App URL (/exec)',
    cfgSaveBtn: 'บันทึกการตั้งค่า',
    cfgSavedMsg: 'บันทึก Web App URL เรียบร้อยแล้ว! ระบบพร้อมส่งข้อมูลเข้า Google Sheet อัตโนมัติ'
  },
  en: {
    tabStudent: '1. Student Info',
    tabAttendance: '2. Attendance Check-in',
    tabAssignment: '3. Submit Assignment',
    sheetReady: 'Google Sheet Auto-Sync Active',
    sheetPending: 'Web App URL not set yet (saving locally until connected)',
    openSheetBtn: 'Open Google Sheet',
    configBtn: 'Configure Web App URL',

    stIdLabel: 'Student ID *',
    stIdPh: 'e.g., 6710123456',
    stNameLabel: 'Full Name *',
    stNamePh: 'e.g., Jane Doe',
    stSecLabel: 'Section / Major *',
    stSecPh: 'e.g., Sec 01 / Business Admin',
    stEmailLabel: 'Student Email *',
    stContactLabel: 'Phone or Line ID',
    stContactPh: 'e.g., 08x-xxx-xxxx or @lineid',
    stSubmitBtn: 'Save Student Info Automatically',

    attSessionLabel: 'Session / Module *',
    attStatusLabel: 'Attendance Status *',
    attStatus1: 'Present',
    attStatus2: 'Late',
    attStatus3: 'Online',
    attNoteLabel: 'Note (Optional)',
    attNotePh: 'Optional note...',
    attSubmitBtn: 'Check In Now',

    asgTopicLabel: 'Select Assignment *',
    asgUrlLabel: 'Submission URL (GitHub Pages / Google Drive / URL) *',
    asgUrlPh: 'https://username.github.io/my-business-web/',
    asgDescLabel: 'Project Description / Highlights',
    asgDescPh: 'Briefly describe your website or worksheet submission...',
    asgSubmitBtn: 'Submit Assignment to Google Sheet',

    historyTitle: 'Your Recent Submissions Log',
    exportCsvBtn: 'Export CSV',
    noHistory: 'No submissions recorded on this device yet.',
    syncedBadge: 'Synced to Google Sheet ✓',
    localBadge: 'Saved Locally (Pending Web App URL)',
    sendingMsg: 'Automatically syncing to Google Sheet...',
    sentSuccess: 'Saved & synced to Google Sheet successfully!',
    savedLocalOnly: 'Saved locally! Set the Apps Script Web App URL to enable automatic Google Sheet sync.',
    typeStudent: 'Student Info',
    typeAttendance: 'Attendance',
    typeAssignment: 'Assignment',

    cfgTitle: 'Configure Google Sheet Auto-Sync',
    cfgDesc: 'Paste your Google Apps Script Web App URL (deployed from google-apps-script/Code.gs) to auto-save rows into Sheet ID 1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ.',
    cfgUrlLabel: 'Google Apps Script Web App URL (/exec)',
    cfgSaveBtn: 'Save Configuration',
    cfgSavedMsg: 'Web App URL saved! Auto-sync to Google Sheet is now active.'
  }
};

/* =========================================
   State & Storage
   ========================================= */
function loadPortalState() {
  try {
    const raw = localStorage.getItem(PORTAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return {
    profile: { studentId: '', fullName: '', section: '', email: '', contact: '' },
    logs: []
  };
}

let portalState = loadPortalState();
let activePortalTab = 'student';

function savePortalState() {
  try {
    localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(portalState));
  } catch (e) { /* ignore */ }
}

function getGasWebAppUrl() {
  return (localStorage.getItem(GAS_URL_STORAGE_KEY) || DEFAULT_GAS_WEBAPP_URL || '').trim();
}

/* =========================================
   Tab Switching & Status Indicator
   ========================================= */
function switchPortalTab(tab) {
  activePortalTab = tab;
  document.querySelectorAll('[data-portal-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.portalTab === tab);
  });
  document.querySelectorAll('.portal-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === `portalPane-${tab}`);
  });
  prefillStudentProfile();
}

function prefillStudentProfile() {
  const p = portalState.profile;
  const pairs = [
    ['stStudentId', p.studentId], ['stFullName', p.fullName], ['stSection', p.section], ['stEmail', p.email], ['stContact', p.contact],
    ['attStudentId', p.studentId], ['attFullName', p.fullName],
    ['asgStudentId', p.studentId], ['asgFullName', p.fullName]
  ];
  pairs.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && !el.value && val) el.value = val;
  });
}

function updateSheetConnectionBanner() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = portalUI[lang];
  const url = getGasWebAppUrl();
  const dot = document.getElementById('sheetStatusDot');
  const txt = document.getElementById('sheetStatusText');
  if (dot) dot.className = `sheet-dot ${url ? 'connected' : 'pending'}`;
  if (txt) txt.textContent = url ? ui.sheetReady : ui.sheetPending;
}

/* =========================================
   Auto-Send to Google Sheet via Apps Script
   ========================================= */
async function postToGas(webAppUrl, payload) {
  const bodyStr = JSON.stringify(payload);
  try {
    const res = await fetch(webAppUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: bodyStr
    });
    if (res.ok) {
      const json = await res.json().catch(() => ({ status: 'success' }));
      return json.status === 'success';
    }
  } catch (err) {
    // Fallback to no-cors if browser blocks reading Apps Script redirect response
    try {
      await fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: bodyStr
      });
      return true;
    } catch (e2) {
      return false;
    }
  }
  return false;
}

async function syncRecordToSheet(payload, feedbackElId) {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = portalUI[lang];
  const fb = document.getElementById(feedbackElId);
  const webAppUrl = getGasWebAppUrl();

  // Remember student ID & name automatically
  if (payload.studentId) portalState.profile.studentId = payload.studentId;
  if (payload.fullName) portalState.profile.fullName = payload.fullName;
  if (payload.section) portalState.profile.section = payload.section;
  if (payload.email) portalState.profile.email = payload.email;
  if (payload.contact) portalState.profile.contact = payload.contact;

  const logEntry = {
    ...payload,
    timestamp: new Date().toLocaleString(),
    synced: false
  };

  if (webAppUrl) {
    fb.className = 'hub-feedback show success';
    fb.textContent = ui.sendingMsg;
    const ok = await postToGas(webAppUrl, payload);
    if (ok) {
      logEntry.synced = true;
      fb.className = 'hub-feedback show success';
      fb.textContent = ui.sentSuccess;
    } else {
      logEntry.synced = false;
      fb.className = 'hub-feedback show error';
      fb.textContent = ui.savedLocalOnly;
    }
  } else {
    fb.className = 'hub-feedback show success';
    fb.textContent = ui.savedLocalOnly;
  }

  portalState.logs.unshift(logEntry);
  if (portalState.logs.length > 50) portalState.logs.pop();
  savePortalState();
  prefillStudentProfile();
  renderPortalHistory();
}

async function syncPendingLocalLogs() {
  const webAppUrl = getGasWebAppUrl();
  if (!webAppUrl || !portalState.logs.length) return;
  let changed = false;
  for (const item of portalState.logs) {
    if (!item.synced && item.type) {
      const ok = await postToGas(webAppUrl, item);
      if (ok) {
        item.synced = true;
        changed = true;
      }
    }
  }
  if (changed) {
    savePortalState();
    renderPortalHistory();
  }
}

/* =========================================
   Render Local History & CSV Export
   ========================================= */
function renderPortalHistory() {
  const list = document.getElementById('portalHistoryList');
  if (!list) return;
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = portalUI[lang];

  if (!portalState.logs.length) {
    list.innerHTML = `<p class="portal-empty">${ui.noHistory}</p>`;
    return;
  }

  const typeLabelMap = {
    student: ui.typeStudent,
    attendance: ui.typeAttendance,
    assignment: ui.typeAssignment
  };

  list.innerHTML = portalState.logs.slice(0, 10).map(item => {
    let summary = '';
    if (item.type === 'student') summary = `${item.studentId} • ${item.fullName} (${item.section})`;
    else if (item.type === 'attendance') summary = `${item.studentId} • ${item.session} — ${item.status}`;
    else if (item.type === 'assignment') summary = `${item.studentId} • ${item.assignment} (${item.url})`;

    const badgeClass = item.synced ? 'status-done' : 'status-pending';
    const badgeText = item.synced ? ui.syncedBadge : ui.localBadge;

    return `
      <div class="portal-log-row">
        <div>
          <span class="module-pill" style="margin-right:8px;">${typeLabelMap[item.type] || item.type}</span>
          <strong>${summary}</strong>
          <div class="portal-log-time">${item.timestamp}</div>
        </div>
        <span class="hub-status-badge ${badgeClass}">${badgeText}</span>
      </div>
    `;
  }).join('');
}

function exportPortalCsv() {
  if (!portalState.logs.length) return;
  const headers = ['Timestamp', 'Type', 'StudentID', 'FullName', 'Detail1', 'Detail2', 'Detail3', 'SyncedToSheet'];
  const rows = portalState.logs.map(r => {
    const d1 = r.section || r.session || r.assignment || '';
    const d2 = r.email || r.status || r.url || '';
    const d3 = r.contact || r.note || r.description || '';
    return [r.timestamp, r.type, r.studentId, r.fullName, d1, d2, d3, r.synced ? 'Yes' : 'LocalOnly']
      .map(v => `"${String(v || '').replace(/"/g, '""')}"`)
      .join(',');
  });
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'student-portal-records.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* =========================================
   Setup Modal (Web App URL)
   ========================================= */
function openSheetConfigModal() {
  document.getElementById('gasUrlInput').value = getGasWebAppUrl();
  const fb = document.getElementById('gasConfigFeedback');
  if (fb) fb.className = 'hub-feedback';
  document.getElementById('sheetConfigModal').classList.add('open');
}

function saveSheetConfig(e) {
  e.preventDefault();
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const val = document.getElementById('gasUrlInput').value.trim();
  if (val) localStorage.setItem(GAS_URL_STORAGE_KEY, val);
  else localStorage.removeItem(GAS_URL_STORAGE_KEY);

  updateSheetConnectionBanner();
  const fb = document.getElementById('gasConfigFeedback');
  fb.className = 'hub-feedback show success';
  fb.textContent = portalUI[lang].cfgSavedMsg;
}

/* =========================================
   Form Event Listeners
   ========================================= */
document.getElementById('studentInfoForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  syncRecordToSheet({
    type: 'student',
    studentId: document.getElementById('stStudentId').value.trim(),
    fullName: document.getElementById('stFullName').value.trim(),
    section: document.getElementById('stSection').value.trim(),
    email: document.getElementById('stEmail').value.trim(),
    contact: document.getElementById('stContact').value.trim()
  }, 'studentFormFb');
});

document.getElementById('attendanceForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  syncRecordToSheet({
    type: 'attendance',
    studentId: document.getElementById('attStudentId').value.trim(),
    fullName: document.getElementById('attFullName').value.trim(),
    session: document.getElementById('attSession').value,
    status: document.getElementById('attStatus').value,
    note: document.getElementById('attNote').value.trim()
  }, 'attendanceFormFb');
  document.getElementById('attNote').value = '';
});

document.getElementById('assignmentForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  syncRecordToSheet({
    type: 'assignment',
    studentId: document.getElementById('asgStudentId').value.trim(),
    fullName: document.getElementById('asgFullName').value.trim(),
    assignment: document.getElementById('asgTopic').value,
    url: document.getElementById('asgUrl').value.trim(),
    description: document.getElementById('asgDesc').value.trim()
  }, 'assignmentFormFb');
  document.getElementById('asgUrl').value = '';
  document.getElementById('asgDesc').value = '';
});

document.getElementById('gasConfigForm')?.addEventListener('submit', saveSheetConfig);

/* =========================================
   Render Bilingual Labels
   ========================================= */
function renderStudentPortal() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = portalUI[lang];

  const textMap = {
    portalTabStBtn: ui.tabStudent,
    portalTabAttBtn: ui.tabAttendance,
    portalTabAsgBtn: ui.tabAssignment,
    openSheetLinkBtn: ui.openSheetBtn,
    configSheetBtn: ui.configBtn,

    lblStId: ui.stIdLabel,
    lblStName: ui.stNameLabel,
    lblStSec: ui.stSecLabel,
    lblStEmail: ui.stEmailLabel,
    lblStContact: ui.stContactLabel,
    btnStSubmit: ui.stSubmitBtn,

    lblAttId: ui.stIdLabel,
    lblAttName: ui.stNameLabel,
    lblAttSession: ui.attSessionLabel,
    lblAttStatus: ui.attStatusLabel,
    optAtt1: ui.attStatus1,
    optAtt2: ui.attStatus2,
    optAtt3: ui.attStatus3,
    lblAttNote: ui.attNoteLabel,
    btnAttSubmit: ui.attSubmitBtn,

    lblAsgId: ui.stIdLabel,
    lblAsgName: ui.stNameLabel,
    lblAsgTopic: ui.asgTopicLabel,
    lblAsgUrl: ui.asgUrlLabel,
    lblAsgDesc: ui.asgDescLabel,
    btnAsgSubmit: ui.asgSubmitBtn,

    portalHistoryTitle: ui.historyTitle,
    portalExportCsvBtn: ui.exportCsvBtn,
    cfgModalTitle: ui.cfgTitle,
    cfgModalDesc: ui.cfgDesc,
    cfgUrlLabel: ui.cfgUrlLabel,
    cfgSaveBtn: ui.cfgSaveBtn
  };

  Object.entries(textMap).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });

  const phMap = {
    stStudentId: ui.stIdPh,
    stFullName: ui.stNamePh,
    stSection: ui.stSecPh,
    stContact: ui.stContactPh,
    attStudentId: ui.stIdPh,
    attFullName: ui.stNamePh,
    attNote: ui.attNotePh,
    asgStudentId: ui.stIdPh,
    asgFullName: ui.stNamePh,
    asgUrl: ui.asgUrlPh,
    asgDesc: ui.asgDescPh
  };

  Object.entries(phMap).forEach(([id, ph]) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('placeholder', ph);
  });

  updateSheetConnectionBanner();
  prefillStudentProfile();
  renderPortalHistory();
  switchPortalTab(activePortalTab);
}

// Initialize on load
renderStudentPortal();
syncPendingLocalLogs();
