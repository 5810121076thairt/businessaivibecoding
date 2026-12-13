/**
 * Google Apps Script — Auto-Sync Backend for Course Website
 * Target Google Sheet ID: 1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ
 *
 * วิธีติดตั้ง (ใช้เวลา 1 นาที):
 * 1. เปิด Google Sheet: https://docs.google.com/spreadsheets/d/1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ/edit
 * 2. ไปที่เมนู Extensions (ส่วนขยาย) -> Apps Script
 * 3. ลบโค้ดเดิมออกทั้งหมด แล้ววางโค้ดไฟล์นี้ลงไป -> กด Save
 * 4. กด Deploy (การทำให้ใช้งานได้) -> New deployment -> เลือก Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. กด Deploy -> อนุญาตสิทธิ์ (Authorize) -> คัดลอก Web App URL (ลงท้ายด้วย /exec)
 * 6. นำ Web App URL ไปใส่ในตัวแปร DEFAULT_GAS_WEBAPP_URL ในไฟล์ student-portal.js (หรือปุ่มตั้งค่าบนหน้าเว็บ)
 */

const SHEET_ID = '1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ';

const SHEET_CONFIG = {
  student: {
    name: 'Students',
    headers: ['Timestamp', 'Student ID', 'Full Name', 'Section / Major', 'Email', 'Phone / Line ID']
  },
  attendance: {
    name: 'Attendance',
    headers: ['Timestamp', 'Student ID', 'Full Name', 'Session / Module', 'Status', 'Note']
  },
  assignment: {
    name: 'Assignments',
    headers: ['Timestamp', 'Student ID', 'Full Name', 'Assignment', 'Submission URL', 'Description']
  },
  chatbot: {
    name: 'ChatbotLogs',
    headers: ['Timestamp', 'Language', 'Student ID', 'Question', 'Answer', 'Status']
  },
  activity: {
    name: 'ActivityLogs',
    headers: ['Timestamp', 'Session ID', 'Student ID', 'Action', 'Detail', 'Page Context']
  }
};

function getOrCreateSheet(ss, config) {
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) {
    sheet = ss.insertSheet(config.name);
    sheet.appendRow(config.headers);
    sheet.getRange(1, 1, 1, config.headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const type = data.type;

    if (!SHEET_CONFIG[type]) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: 'error', message: 'Invalid type' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = getOrCreateSheet(ss, SHEET_CONFIG[type]);
    const now = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');

    if (type === 'student') {
      sheet.appendRow([
        now,
        data.studentId || '',
        data.fullName || '',
        data.section || '',
        data.email || '',
        data.contact || ''
      ]);
    } else if (type === 'attendance') {
      sheet.appendRow([
        now,
        data.studentId || '',
        data.fullName || '',
        data.session || '',
        data.status || '',
        data.note || ''
      ]);
    } else if (type === 'assignment') {
      sheet.appendRow([
        now,
        data.studentId || '',
        data.fullName || '',
        data.assignment || '',
        data.url || '',
        data.description || ''
      ]);
    } else if (type === 'chatbot') {
      sheet.appendRow([
        now,
        data.language || 'th',
        data.studentId || '',
        data.question || '',
        data.answer || '',
        data.matched ? 'Answered' : 'OutOfScope'
      ]);
    } else if (type === 'activity') {
      sheet.appendRow([
        now,
        data.sessionId || '',
        data.studentId || '',
        data.action || '',
        data.detail || '',
        data.context || ''
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', type: type, timestamp: now }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function readSheetRows(ss, sheetName) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    rows.push(values[i].map(cell => {
      if (cell instanceof Date) {
        return Utilities.formatDate(cell, 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');
      }
      return String(cell === null || cell === undefined ? '' : cell);
    }));
  }
  return rows.reverse(); // Newest first
}

function doGet(e) {
  try {
    const action = e && e.parameter ? e.parameter.action : '';
    if (action === 'report') {
      const ss = SpreadsheetApp.openById(SHEET_ID);
      return ContentService
        .createTextOutput(JSON.stringify({
          status: 'ok',
          sheetId: SHEET_ID,
          students: readSheetRows(ss, 'Students'),
          attendance: readSheetRows(ss, 'Attendance'),
          assignments: readSheetRows(ss, 'Assignments'),
          chatbot: readSheetRows(ss, 'ChatbotLogs'),
          activity: readSheetRows(ss, 'ActivityLogs')
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'ok',
        message: 'AI Vibecode Course Google Sheet Sync Endpoint is active.',
        sheetId: SHEET_ID
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
