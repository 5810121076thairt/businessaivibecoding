# คู่มือการใช้งานและบันทึกการปรับเปลี่ยนเว็บไซต์
**รายวิชา การพัฒนาเว็บไซต์ทางธุรกิจ ด้วย AI Vibecode**

---

## 1. ลิงก์สำคัญของระบบ
* **เว็บไซต์ออนไลน์ (GitHub Pages):** https://5810121076thairt.github.io/businessaivibecoding/
* **คลังโค้ด (GitHub Repository):** https://github.com/5810121076thairt/businessaivibecoding
* **Google Sheet เก็บข้อมูล:** https://docs.google.com/spreadsheets/d/1SwMaon-AgXCm2_MRW1JQSAHWzB9Y3UjJQp0udDUaFjQ/edit
* **Google Apps Script Web App URL:** `https://script.google.com/macros/s/AKfycbwnFthdRqYNHTTFMkO0hUdiHCJj1CwRunGeUpoRkC0sLB0hjJfPITInMtWzRpflqt1L/exec`

---

## 2. โครงสร้างไฟล์ในโปรเจกต์
```text
d:\New folder\
├── index.html                  # หน้าหลักของเว็บไซต์และโครงสร้าง Modal ทั้งหมด
├── styles.css                  # สไตล์หลัก, 3 Template, โหมดกลางวัน/กลางคืน, Responsive
├── script.js                   # ระบบสลับภาษา (ไทย/EN), โหมด, ขนาดตัวอักษร, Template, Simulator, Offline Chatbot
├── learning-hub.js             # ระบบแบบฝึกหัด (6), ใบงาน (6), แบบทดสอบ (10 ข้อ) และ Progress Tracker
├── student-portal.js           # ระบบนักศึกษา (ลงทะเบียน, เช็คชื่อ, ส่งงาน) เชื่อมต่อ Google Sheet อัตโนมัติ
├── admin-report.js             # ระบบ Admin รายงานผลการลงทะเบียน (รหัสผ่าน Admin1234)
├── activity-logger.js          # ระบบเก็บ Logfile ทุกกิจกรรม/การเลือกบนเว็บไซต์ + ส่งออกไฟล์ .log
├── tutor.js                    # เมนู AI Tutor เชื่อมต่อ Google Gemini API (gemini-flash-latest) ถามตอบทุกเรื่อง
├── MANUAL.md                   # คู่มือการใช้งานและบันทึกการเปลี่ยนแปลง (ไฟล์นี้)
├── google-apps-script/
│   └── Code.gs                 # สคริปต์ฝั่ง Google Apps Script สำหรับรับ-ส่งข้อมูล Google Sheet
└── images/
    ├── workflow-vibecode.jpg   # ภาพประกอบแนวคิด AI Vibecode Workflow
    ├── project-cafe.jpg        # ภาพตัวอย่างโปรเจกต์ร้านคาเฟ่
    ├── project-agency.jpg      # ภาพตัวอย่างโปรเจกต์บริษัทที่ปรึกษา
    ├── project-product.jpg     # ภาพตัวอย่างโปรเจกต์เปิดตัวสินค้า
    ├── project-portfolio.jpg   # ภาพตัวอย่างโปรเจกต์พอร์ตโฟลิโอ
    └── website-qr.png          # ภาพ QR Code สำหรับสแกนเข้าเว็บไซต์ (Offline)
```

---

## 3. คู่มือการใช้งานแต่ละฟีเจอร์

### 3.1 แถบเครื่องมือปรับแต่งหน้าเว็บ (ด้านบนสุด)
* **เลือก Template (3 รูปแบบ):** `Modern Tech`, `ธุรกิจทางการ (Corporate)`, `ครีเอทีฟ (Creative)`
* **ปรับขนาดตัวอักษร:** กด `A-` / `A+` (90%, 100%, 112%, 125%) และกดที่ตัวเลขเปอร์เซ็นต์เพื่อรีเซ็ตกลับเป็น `100%`
* **โหมดกลางวัน / กลางคืน:** สลับธีมสว่างและธีมมืดได้ทันที
* **ภาษา ไทย / EN:** แปลเนื้อหาทั้งหน้าเว็บ รวมถึงแบบฝึกหัด, แชตบอต, ระบบนักศึกษา และหน้า Admin
* ค่าที่เลือกทั้งหมดจะถูกจดจำอัตโนมัติในเบราว์เซอร์ (`localStorage`)

### 3.2 QR Code สำหรับนักเรียนสแกนเข้าเว็บไซต์
* แสดงอยู่ที่ **หน้าแรก (Hero Section)** ทันทีที่เปิดเว็บ และในส่วน **ติดต่อ/ข้อมูลรายวิชา (`#contact`)**
* กดที่ภาพ QR Code หรือปุ่ม **ขยายใหญ่ (หน้าห้อง)** / ปุ่ม **QR สแกน** บนแถบเมนู เพื่อเปิดหน้าต่าง QR ขนาดใหญ่สำหรับฉายบนโปรเจกเตอร์
* มีปุ่ม **คัดลอกลิงก์** และ **ดาวน์โหลด QR** (`ai-vibecode-website-qr.png`)

### 3.3 ระบบถาม-ตอบ Chatbot แบบ Offline (มุมล่างขวา) + บันทึกคำถามและคำตอบ
* กดปุ่ม **ถาม-ตอบรายวิชา** มุมล่างขวาเพื่อเปิดหน้าต่างแชต
* ทำงานแบบ **Offline 100%** ตอบเฉพาะเนื้อหาที่อยู่ในเว็บไซต์รายวิชานี้เท่านั้น หากถามเรื่องนอกขอบเขต บอทจะแจ้งเตือนและแนะนำหัวข้อที่ถามได้
* **บันทึกคำถามและคำตอบอัตโนมัติ:**
  * บันทึกประวัติการถาม-ตอบทั้งหมดลงในเครื่อง (`localStorage`) และกู้คืนบทสนทนาล่าสุดอัตโนมัติเมื่อเปิดหน้าเว็บใหม่
  * กดปุ่ม `↓` ที่หัวหน้าต่างแชตเพื่อ **ดาวน์โหลดประวัติถาม-ตอบ (.csv)** ได้ทันที
  * ซิงก์คำถาม-คำตอบเข้า Google Sheet อัตโนมัติที่แท็บ **`ChatbotLogs`** และดูย้อนหลังได้ในหน้า **Admin → ประวัติแชตบอต**
* สามารถแก้ไขหรือเพิ่มคู่คำถาม-คำตอบได้ที่ตัวแปร `chatKnowledgeBase` ในไฟล์ `script.js`

### 3.4 ระบบแบบฝึกหัด ใบงาน แบบทดสอบ และ Progress Tracker (`#learning-hub`)
* **แบบฝึกหัดรายบท (6 ข้อ):** ครอบคลุม Module 1–6 ตรวจคำตอบพร้อมคำอธิบายทันที (น้ำหนัก Progress 40%)
* **ใบงานภาคปฏิบัติ (6 ใบงาน):** บันทึกข้อมูลโปรเจกต์ธุรกิจจริงลงเครื่องอัตโนมัติ (น้ำหนัก Progress 40%)
* **แบบทดสอบวัดผล (10 ข้อ):** ตรวจคะแนนอัตโนมัติ เกณฑ์ผ่าน 70% และทำใหม่ได้ (น้ำหนัก Progress 20%)
* มีปุ่ม **ดาวน์โหลดสรุปผล (.txt)** และ **รีเซ็ตความก้าวหน้า**

### 3.5 ระบบนักศึกษา เช็คชื่อ และส่งงาน อัตโนมัติสู่ Google Sheet (`#student-portal`)
* ประกอบด้วย 3 แท็บ:
  1. **ลงทะเบียนนักศึกษา** → บันทึกเข้าแท็บ `Students`
  2. **เช็คชื่อเข้าเรียน** → บันทึกเข้าแท็บ `Attendance`
  3. **ส่งงาน / โปรเจกต์** → บันทึกเข้าแท็บ `Assignments`
* จดจำรหัสและชื่อนักศึกษาอัตโนมัติเมื่อกรอกครั้งแรก และมีระบบซิงก์ข้อมูลค้างในเครื่องอัตโนมัติเมื่อเปิดเว็บ
* **การอัปเดตสคริปต์ Google Apps Script (`Code.gs`):**
  1. เปิด Google Sheet → เมนู **Extensions** → **Apps Script**
  2. นำโค้ดจาก `google-apps-script/Code.gs` ไปวางทับ → กด **Save**
  3. กด **Deploy** → **Manage deployments** → กด Edit → เลือก **New version** → กด **Deploy**

### 3.6 ระบบ Admin รายงานผลการลงทะเบียน และ Activity Logfile
* กดปุ่ม **Admin** (รูปแม่กุญแจ) ที่มุมบนขวา หรือลิงก์ **Admin Report** ที่ Footer
* **รหัสผ่านเริ่มต้น:** `Admin1234` *(สามารถเปลี่ยนได้ที่ตัวแปร `ADMIN_PASSCODE` บรรทัดที่ 6 ในไฟล์ `admin-report.js`)*
* แสดงยอดสรุปและตารางแยก 5 แท็บ (**รายชื่อลงทะเบียน**, **รายงานเช็คชื่อ**, **รายงานส่งงาน**, **ประวัติแชตบอต**, **Logfile กิจกรรม**), ช่องค้นหาข้อมูล, ปุ่มรีเฟรชข้อมูลสดจาก Google Sheet, ปุ่ม **ดาวน์โหลด `.log`** และปุ่ม **ส่งออก CSV** (รองรับภาษาไทยใน Excel)

### 3.7 ระบบเก็บ Logfile ทุกกิจกรรมบนเว็บไซต์ (`activity-logger.js`)
* แสดงหน้าต่าง **Live Activity Logfile (`#activity-log`)** บนหน้าเว็บไซต์หลัก (เข้าถึงได้จากเมนู `Logfile` ด้านบน) เพื่อให้เห็นทุกการคลิกและการเลือกบันทึกแบบเรียลไทม์ทันที
* บันทึกทุกเหตุการณ์อัตโนมัติ: การเปิดหน้าเว็บ, การเปลี่ยน Template/ขนาดตัวอักษร/โหมด/ภาษา, การเลือกแท็บต่างๆ, การเปิด Accordion, การเลือกคำตอบแบบฝึกหัด/แบบทดสอบ, การเปิด Modal/QR Code, การกดลิงก์ และทุกการส่งฟอร์ม
* เก็บทั้งในเครื่อง (`localStorage` สูงสุด 500 รายการล่าสุด) และซิงก์อัตโนมัติเข้า Google Sheet แท็บ **`ActivityLogs`**
* สามารถค้นหา และดาวน์โหลดเป็นไฟล์มาตรฐาน **`.log`** (`website-activity-YYYY-MM-DD.log`) หรือ **`.csv`** ได้ทั้งจากหน้าเว็บหลักและจากหน้า Admin ทันที

### 3.8 เมนู AI Tutor — ถามตอบทุกเรื่องด้วย Google Gemini (`tutor.js`)
* เข้าถึงได้จากเมนู **`Tutor`** บนแถบเมนูหลัก (`#tutor`)
* ใช้ Google Gemini Free Model ล่าสุด (**`gemini-flash-latest`**) และสามารถสลับเป็น `gemini-2.5-flash` หรือ `gemini-2.5-flash-lite` ได้จากดรอปดาวน์ด้านบน
* รองรับการถาม-ตอบ **ทุกเรื่อง** พร้อมจำบริบทบทสนทนาต่อเนื่อง (Multi-turn), แสดงผล Markdown/โค้ด และมีปุ่ม **ตั้งค่า API Key** สำหรับเปลี่ยนคีย์ในอนาคต
* **คำแนะนำความปลอดภัย:** เนื่องจากเว็บไซต์โฮสต์แบบสาธารณะบน GitHub Pages แนะนำให้จำกัดสิทธิ์ HTTP Referrer ของ API Key ใน Google Cloud Console ให้ใช้งานได้เฉพาะ `https://5810121076thairt.github.io/*` ครับ

---

## 4. บันทึกการปรับเปลี่ยน (Changelog)

| เวอร์ชัน | วันที่ | รายละเอียดการปรับเปลี่ยน | ไฟล์ที่เกี่ยวข้อง |
| :--- | :--- | :--- | :--- |
| **v1.0** | 2026-12-13 | สร้างเว็บไซต์รายวิชาแบบ Single-file (`index.html`) ครบทุกส่วนพร้อมโหมดมืด/สว่าง | `index.html` |
| **v1.1** | 2026-12-13 | เพิ่มตัวเลือกโหมดกลางวัน/กลางคืน และระบบสลับภาษา ไทย/อังกฤษ (TH/EN) | `index.html` |
| **v1.2** | 2026-12-13 | ปรับโครงสร้างเป็นแบบแยกไฟล์ เพิ่มฟังก์ชันปรับขนาดตัวอักษร (`A-`/`A+`) และเลือก Template 3 แบบ | `index.html`, `styles.css`, `script.js` |
| **v1.3** | 2026-12-13 | สร้างและเพิ่มภาพประกอบ AI จำนวน 5 ภาพ สำหรับ Workflow, Hero Simulator และโปรเจกต์ตัวอย่าง | `images/*.jpg`, `index.html`, `styles.css`, `script.js` |
| **v1.4** | 2026-12-13 | ติดตั้ง Git & GitHub CLI, อัปโหลดโค้ดขึ้น GitHub และเปิดใช้งาน GitHub Pages | Repository & GitHub Pages |
| **v1.5** | 2026-12-13 | เพิ่มระบบถาม-ตอบ Chatbot แบบ Offline มุมล่างขวา (ตอบเฉพาะเนื้อหาในเว็บไซต์) | `index.html`, `styles.css`, `script.js` |
| **v1.6** | 2026-12-13 | เพิ่มระบบแบบฝึกหัด (6), ใบงาน (6), แบบทดสอบ (10 ข้อ) และ Progress Tracker | `learning-hub.js`, `index.html`, `styles.css`, `script.js` |
| **v1.7** | 2026-12-13 | สร้าง QR Code แบบ Offline จัดวางไว้ที่หน้าแรก (Hero), ส่วนติดต่อ และหน้าต่างขยายใหญ่สำหรับห้องเรียน | `images/website-qr.png`, `index.html`, `styles.css`, `script.js` |
| **v1.8** | 2026-12-13 | เพิ่มระบบเก็บข้อมูลนักศึกษา, เช็คชื่อ และส่งงาน เชื่อมต่อ Google Sheet อัตโนมัติผ่าน Apps Script | `student-portal.js`, `google-apps-script/Code.gs`, `index.html`, `styles.css`, `script.js` |
| **v1.9** | 2026-12-13 | เพิ่มระบบ Admin รายงานผลการลงทะเบียน (รหัสผ่าน `Admin1234`), ดึงข้อมูลสดจาก Google Sheet และส่งออก CSV | `admin-report.js`, `google-apps-script/Code.gs`, `index.html`, `styles.css`, `script.js` |
| **v1.10** | 2026-12-13 | สร้างไฟล์คู่มือการใช้งานและบันทึกการปรับเปลี่ยน `MANUAL.md` | `MANUAL.md` |
| **v1.11** | 2026-12-13 | เพิ่มระบบเก็บข้อมูลคำถาม-คำตอบของ Chatbot ลง `localStorage`, ส่งออก CSV, ซิงก์เข้า Google Sheet (`ChatbotLogs`) และแสดงรายงานในหน้า Admin | `script.js`, `admin-report.js`, `index.html`, `google-apps-script/Code.gs`, `MANUAL.md` |
| **v1.12** | 2026-12-13 | เพิ่มระบบเก็บ Logfile ทุกกิจกรรม/การเลือกบนเว็บไซต์ (`activity-logger.js`), ซิงก์เข้า Google Sheet (`ActivityLogs`), ดูและดาวน์โหลดไฟล์ `.log` / `.csv` ในหน้า Admin | `activity-logger.js`, `admin-report.js`, `index.html`, `google-apps-script/Code.gs`, `MANUAL.md` |
| **v1.13** | 2026-12-13 | เพิ่มส่วนแสดงผล **Live Activity Logfile Viewer (`#activity-log`)** บนหน้าเว็บไซต์หลักพร้อมเมนูลัด ช่องค้นหา และปุ่มดาวน์โหลด `.log` / `.csv` แบบเรียลไทม์ | `index.html`, `styles.css`, `activity-logger.js`, `script.js`, `MANUAL.md` |
| **v1.14** | 2026-12-13 | เพิ่มเมนู **Tutor (`#tutor`)** เชื่อมต่อ Google Gemini API (`gemini-flash-latest`) สำหรับถาม-ตอบทุกเรื่องแบบต่อเนื่อง พร้อมตัวเลือกโมเดลฟรีและอัปเดตคู่มือ | `tutor.js`, `index.html`, `styles.css`, `script.js`, `MANUAL.md` |
