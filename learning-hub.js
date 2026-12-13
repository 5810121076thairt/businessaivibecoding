/* =========================================
   Interactive Learning Hub:
   6 Exercises, 6 Practical Worksheets, 10-Question Quiz & Progress Tracker
   ========================================= */

const HUB_STORAGE_KEY = 'vibecode-learning-progress-v1';

const hubUI = {
  th: {
    overallLabel: 'ความก้าวหน้าโดยรวมของรายวิชา',
    exStatLabel: 'แบบฝึกหัดรายบท',
    wsStatLabel: 'ใบงานภาคปฏิบัติ',
    qzStatLabel: 'แบบทดสอบวัดผล',
    qzNotTaken: 'ยังไม่ทำ',
    qzPassed: 'ผ่านเกณฑ์',
    qzTryAgain: 'ลองทำอีกครั้ง',
    tabExercises: 'แบบฝึกหัด (6)',
    tabWorksheets: 'ใบงาน (6)',
    tabQuiz: 'แบบทดสอบ (10 ข้อ)',
    exportBtn: 'ดาวน์โหลดสรุปผล (.txt)',
    resetBtn: 'รีเซ็ตความก้าวหน้า',
    resetConfirm: 'ต้องการล้างข้อมูลความก้าวหน้า แบบฝึกหัด ใบงาน และคะแนนทดสอบทั้งหมดหรือไม่?',
    checkBtn: 'ตรวจคำตอบ',
    completedBadge: 'เสร็จแล้ว ✓',
    pendingBadge: 'ยังไม่ทำ',
    correctMsg: 'ถูกต้อง! ',
    wrongMsg: 'ยังไม่ถูก ลองทบทวนอีกครั้ง: ',
    selectFirstMsg: 'กรุณาเลือกคำตอบก่อนตรวจครับ',
    wsSaveBtn: 'บันทึกและส่งใบงาน',
    wsSavedBadge: 'ส่งแล้ว ✓',
    wsDraftBadge: 'ยังไม่ส่ง',
    wsFillRequired: 'กรุณากรอกข้อมูลในใบงานให้ครบอย่างน้อย 1 ช่องก่อนบันทึกครับ',
    wsSavedToast: 'บันทึกใบงานเรียบร้อยแล้ว!',
    quizSubmitBtn: 'ส่งคำตอบและตรวจคะแนน',
    quizRetakeBtn: 'ทำแบบทดสอบใหม่',
    quizUnanswered: 'กรุณาตอบให้ครบทุกข้อก่อนส่ง (ยังเหลืออีก {n} ข้อ)',
    quizResultTitle: 'คะแนนของคุณ: {score} / {total} ({pct}%)',
    quizPassDesc: 'ยอดเยี่ยม! คุณผ่านเกณฑ์การวัดผลรายวิชา (เกณฑ์ผ่าน 70%)',
    quizFailDesc: 'ยังไม่ถึงเกณฑ์ 70% สามารถทบทวนบทเรียนแล้วกดทำแบบทดสอบใหม่ได้ครับ',
    exportHeader: 'สรุปความก้าวหน้าการเรียน: รายวิชา การพัฒนาเว็บไซต์ทางธุรกิจ ด้วย AI Vibecode'
  },
  en: {
    overallLabel: 'Overall Course Progress',
    exStatLabel: 'Module Exercises',
    wsStatLabel: 'Practical Worksheets',
    qzStatLabel: 'Course Quiz',
    qzNotTaken: 'Not Taken',
    qzPassed: 'Passed',
    qzTryAgain: 'Try Again',
    tabExercises: 'Exercises (6)',
    tabWorksheets: 'Worksheets (6)',
    tabQuiz: 'Quiz (10 Qs)',
    exportBtn: 'Export Progress (.txt)',
    resetBtn: 'Reset Progress',
    resetConfirm: 'Reset all saved exercises, worksheets, and quiz scores?',
    checkBtn: 'Check Answer',
    completedBadge: 'Completed ✓',
    pendingBadge: 'Pending',
    correctMsg: 'Correct! ',
    wrongMsg: 'Not quite. Hint: ',
    selectFirstMsg: 'Please select an answer first.',
    wsSaveBtn: 'Save & Submit Worksheet',
    wsSavedBadge: 'Submitted ✓',
    wsDraftBadge: 'Not Submitted',
    wsFillRequired: 'Please fill in at least one field before saving.',
    wsSavedToast: 'Worksheet saved!',
    quizSubmitBtn: 'Submit Quiz',
    quizRetakeBtn: 'Retake Quiz',
    quizUnanswered: 'Please answer all questions before submitting ({n} remaining).',
    quizResultTitle: 'Your Score: {score} / {total} ({pct}%)',
    quizPassDesc: 'Great job! You passed the course assessment (70% threshold).',
    quizFailDesc: 'Below the 70% passing threshold. Review the modules and try again!',
    exportHeader: 'Learning Progress Report: Business Website Development with AI Vibecode'
  }
};

/* 6 Interactive Module Exercises */
const exercisesData = [
  {
    id: 'ex1',
    module: 'Module 1',
    th: {
      title: 'แนวคิดหลักของ AI Vibecode',
      question: 'ข้อใดอธิบายบทบาทของผู้เรียนในแนวคิด "AI Vibecode" ได้ถูกต้องที่สุด?',
      options: [
        'ต้องท่องจำคำสั่ง HTML และ CSS ทุกคำสั่งให้ได้ก่อนจึงจะเริ่มสร้างเว็บได้',
        'ทำหน้าที่เป็น "ผู้กำกับงาน AI" โดยเข้าใจโจทย์ธุรกิจและสื่อสารผ่าน Prompt เพื่อสร้างและปรับแต่งเว็บ',
        'ใช้เฉพาะเทมเพลตสำเร็จรูปที่ห้ามแก้ไขโค้ดหรือสีสันใดๆ',
        'ให้ AI สร้างเว็บครั้งเดียวแล้วเผยแพร่ทันทีโดยไม่ต้องตรวจสอบ'
      ],
      explanation: 'AI Vibecode เน้นให้ผู้เรียนเข้าใจเป้าหมายธุรกิจ สื่อสารสั่งงาน ตรวจสอบ และปรับแต่งร่วมกับ AI อย่างเป็นระบบ'
    },
    en: {
      title: 'Core AI Vibecode Mindset',
      question: 'Which statement best describes the learner’s role in "AI Vibecode"?',
      options: [
        'Memorizing every HTML and CSS syntax rule before building anything',
        'Acting as an "AI Director" who understands business goals and guides AI via prompts',
        'Using rigid templates that cannot be customized',
        'Generating a site once and publishing without reviewing'
      ],
      explanation: 'AI Vibecode focuses on directing AI from clear business goals, reviewing outputs, and iterating.'
    },
    answer: 1
  },
  {
    id: 'ex2',
    module: 'Module 2',
    th: {
      title: 'โครงสร้าง Landing Page เพื่อปิดการขาย',
      question: 'ลำดับโครงสร้างหน้า Landing Page ข้อใดช่วยโน้มน้าวให้ผู้เข้าชมตัดสินใจติดต่อหรือสั่งซื้อได้ดีที่สุด?',
      options: [
        'Footer → แผนที่ → ปุ่มสั่งซื้อ → ชื่อแบรนด์',
        'Hero (จุดขายเด่น) → ประโยชน์ที่ได้รับ → รีวิว/ความน่าเชื่อถือ (Social Proof) → ปุ่ม CTA',
        'ใส่เฉพาะรูปภาพขนาดใหญ่โดยไม่มีข้อความและปุ่มติดต่อ',
        'แสดงตารางโค้ด HTML ให้ลูกค้าดูเป็นอันดับแรก'
      ],
      explanation: 'โครงสร้าง Hero → Benefits → Social Proof → CTA ช่วยสร้างความสนใจ ความเชื่อมั่น และกระตุ้นให้เกิดการตัดสินใจ'
    },
    en: {
      title: 'High-Converting Landing Page Flow',
      question: 'Which Landing Page sequence is most effective for converting visitors into customers?',
      options: [
        'Footer → Map → Order Button → Brand Name',
        'Hero (Value Prop) → Benefits → Social Proof/Reviews → Clear CTA',
        'Only large images with no text or contact buttons',
        'Showing raw HTML code at the top of the page'
      ],
      explanation: 'Hero → Benefits → Social Proof → CTA guides visitors naturally from interest to trust and action.'
    },
    answer: 1
  },
  {
    id: 'ex3',
    module: 'Module 3',
    th: {
      title: 'การเขียน Prompt สั่งสร้างเว็บไซต์ที่มีคุณภาพ',
      question: 'Prompt แบบใดที่จะทำให้ AI สร้างเว็บไซต์ธุรกิจออกมาตรงใจและพร้อมใช้งานมากที่สุด?',
      options: [
        '"สร้างเว็บให้หน่อย"',
        '"สร้างเว็บขายของสีสวยๆ"',
        '"สร้างเว็บคาเฟ่มินิมอล โทนสีอบอุ่น มี Navbar, Hero, เมนูซิกเนเจอร์, แผนที่ และปุ่ม Line OA รองรับมือถือ"',
        '"เขียนโค้ดอะไรก็ได้ 1 หน้า"'
      ],
      explanation: 'Prompt ที่ดีควรระบุประเภทธุรกิจ, สไตล์/โทนสี, ส่วนประกอบสำคัญ และเงื่อนไขการรองรับมือถืออย่างชัดเจน'
    },
    en: {
      title: 'Crafting Effective Web Prompts',
      question: 'Which prompt will produce the most accurate, business-ready website from AI?',
      options: [
        '"Make me a website"',
        '"Build a nice-looking shop"',
        '"Build a minimalist café site in warm tones with Navbar, Hero, signature menu grid, map, and mobile-responsive Line OA button"',
        '"Write any random HTML page"'
      ],
      explanation: 'Clear prompts specify business type, design vibe, required sections, and responsive constraints.'
    },
    answer: 2
  },
  {
    id: 'ex4',
    module: 'Module 4',
    th: {
      title: 'การตรวจสอบ UX/UI และแก้ปัญหาด้วย AI',
      question: 'หากเปิดเว็บไซต์บนมือถือแล้วพบว่าการ์ดสินค้าล้นออกนอกหน้าจอ ควรสั่งงาน AI อย่างไร?',
      options: [
        'ลบการ์ดสินค้าทิ้งทั้งหมด',
        'แจ้งปัญหาให้ชัดเจน เช่น "บนหน้าจอมือถือ (< 600px) การ์ดสินค้าล้นจอ ช่วยปรับ CSS Grid เป็น 1 คอลัมน์"',
        'บอกลูกค้าให้เปิดดูเฉพาะบนคอมพิวเตอร์เท่านั้น',
        'เปลี่ยนชื่อไฟล์ index.html เป็น mobile.txt'
      ],
      explanation: 'การแจ้งอาการ ขนาดหน้าจอ และผลลัพธ์ที่ต้องการอย่างเจาะจงช่วยให้ AI-Assisted Debugging แก้ไขได้ตรงจุด'
    },
    en: {
      title: 'UX/UI & AI-Assisted Debugging',
      question: 'If product cards overflow horizontally on mobile screens, how should you prompt AI?',
      options: [
        'Delete all product cards',
        'Describe the exact issue: "On screens < 600px, product cards overflow; update CSS Grid to 1 column"',
        'Tell customers to only use desktop computers',
        'Rename index.html to mobile.txt'
      ],
      explanation: 'Specific bug descriptions including viewport size and desired layout let AI fix CSS immediately.'
    },
    answer: 1
  },
  {
    id: 'ex5',
    module: 'Module 5',
    th: {
      title: 'การเชื่อมต่อเครื่องมือธุรกิจและ PDPA',
      question: 'เมื่อสร้างฟอร์มรับข้อมูลติดต่อลูกค้า (ชื่อ, อีเมล, เบอร์โทร) บนเว็บธุรกิจ สิ่งสำคัญที่ควรคำนึงถึงคือข้อใด?',
      options: [
        'เก็บข้อมูลส่วนตัวลูกค้าให้มากที่สุดเท่าที่จะทำได้แม้ไม่จำเป็น',
        'ขอเฉพาะข้อมูลที่จำเป็น แจ้งวัตถุประสงค์ชัดเจนตามหลัก PDPA และใช้ช่องทางรับข้อมูลที่ปลอดภัย',
        'แสดงอีเมลและเบอร์โทรลูกค้าทุกคนไว้ที่หน้าแรกของเว็บ',
        'ไม่ต้องใส่ปุ่มยืนยันหรือช่องทางติดต่อกลับ'
      ],
      explanation: 'ธุรกิจควรเก็บข้อมูลเท่าที่จำเป็น โปร่งใสตามหลัก PDPA และรักษาความปลอดภัยข้อมูลลูกค้า'
    },
    en: {
      title: 'Business Integrations & Privacy (PDPA)',
      question: 'When adding a customer contact form (name, email, phone) to a business site, what is best practice?',
      options: [
        'Collect as much unnecessary personal data as possible',
        'Request only needed info, state purpose transparently (PDPA), and use secure form handling',
        'Display all submitted customer emails publicly on the homepage',
        'Omit confirmation messages and contact channels'
      ],
      explanation: 'Collect only necessary data transparently in line with privacy standards (PDPA).'
    },
    answer: 1
  },
  {
    id: 'ex6',
    module: 'Module 6',
    th: {
      title: 'การนำเว็บไซต์ขึ้นออนไลน์ (Deployment)',
      question: 'ไฟล์หน้าแรกของเว็บไซต์ที่ต้องการนำขึ้น GitHub Pages ควรตั้งชื่อว่าอะไรเพื่อให้เปิดลิงก์หลักได้ทันที?',
      options: [
        'homepage_final_v2.html',
        'index.html',
        'website.docx',
        'main_page.pdf'
      ],
      explanation: 'เว็บเซิร์ฟเวอร์และ GitHub Pages จะมองหาไฟล์ index.html ที่ระดับ root เป็นหน้าแรกโดยอัตโนมัติ'
    },
    en: {
      title: 'Live Deployment Fundamentals',
      question: 'What must the main entry HTML file be named for GitHub Pages to load your homepage automatically?',
      options: [
        'homepage_final_v2.html',
        'index.html',
        'website.docx',
        'main_page.pdf'
      ],
      explanation: 'Web servers and GitHub Pages automatically serve index.html at the root directory.'
    },
    answer: 1
  }
];

/* 6 Practical Worksheets (1 per Module) */
const worksheetsData = [
  {
    id: 'ws1',
    module: 'Module 1',
    th: {
      title: 'ใบงานที่ 1: กำหนดไอเดียธุรกิจและเป้าหมายเว็บไซต์',
      desc: 'ระบุข้อมูลธุรกิจที่คุณต้องการสร้างเว็บไซต์ตลอดรายวิชานี้',
      fields: [
        { key: 'bizName', label: 'ชื่อธุรกิจ / แบรนด์ของคุณ', placeholder: 'เช่น Aroma Craft Café หรือ ร้านเสื้อผ้า Minimal Studio' },
        { key: 'bizGoal', label: 'เป้าหมายหลักของเว็บไซต์', placeholder: 'เช่น เพิ่มยอดจองโต๊ะผ่าน Line OA, เก็บรายชื่อลูกค้า, หรือเปิดตัวสินค้าใหม่' }
      ]
    },
    en: {
      title: 'Worksheet 1: Business Idea & Website Goal',
      desc: 'Define the business you will build a website for throughout this course.',
      fields: [
        { key: 'bizName', label: 'Your Business / Brand Name', placeholder: 'e.g., Aroma Craft Café or Minimal Studio' },
        { key: 'bizGoal', label: 'Primary Website Goal', placeholder: 'e.g., Increase table bookings, capture B2B leads, or launch a product' }
      ]
    }
  },
  {
    id: 'ws2',
    module: 'Module 2',
    th: {
      title: 'ใบงานที่ 2: Brand Identity และโครงสร้างเนื้อหา (Blueprint)',
      desc: 'กำหนดกลุ่มเป้าหมาย จุดขาย และบรรยากาศของแบรนด์ก่อนสั่งงาน AI',
      fields: [
        { key: 'audience', label: 'กลุ่มลูกค้าเป้าหมาย & จุดขายเด่น (USP)', placeholder: 'เช่น คนทำงานอายุ 25-35 ปี ชอบกาแฟคั่วสดส่งไวใน 20 นาที' },
        { key: 'vibe', label: 'โทนสี & บรรยากาศแบรนด์ (Vibe)', placeholder: 'เช่น โทนอบอุ่น ครีม-น้ำตาล สไตล์มินิมอล อ่านง่าย' }
      ]
    },
    en: {
      title: 'Worksheet 2: Brand Identity & Content Blueprint',
      desc: 'Define your target customers, USP, and visual brand vibe before prompting AI.',
      fields: [
        { key: 'audience', label: 'Target Audience & USP', placeholder: 'e.g., Young professionals aged 25-35 seeking artisan coffee delivered fast' },
        { key: 'vibe', label: 'Color Palette & Brand Vibe', placeholder: 'e.g., Warm cream & espresso tones, clean minimalist typography' }
      ]
    }
  },
  {
    id: 'ws3',
    module: 'Module 3',
    th: {
      title: 'ใบงานที่ 3: ร่าง Prompt สำหรับสร้างหน้าเว็บหลัก (index.html)',
      desc: 'เขียน Prompt ที่ครบองค์ประกอบ (บทบาท, บริบท, โทนสี, ส่วนประกอบ, เงื่อนไข)',
      fields: [
        { key: 'promptDraft', label: 'Prompt หลักที่ใช้สั่ง AI สร้างหน้าเว็บ', placeholder: 'พิมพ์ Prompt ของคุณที่นี่...', multiline: true }
      ]
    },
    en: {
      title: 'Worksheet 3: Draft Your Main Website Prompt',
      desc: 'Write a complete prompt covering Role, Context, Style, Sections, and Constraints.',
      fields: [
        { key: 'promptDraft', label: 'Main AI Prompt for index.html', placeholder: 'Write your structured prompt here...', multiline: true }
      ]
    }
  },
  {
    id: 'ws4',
    module: 'Module 4',
    th: {
      title: 'ใบงานที่ 4: บันทึกการปรับปรุง UX/UI และ Responsive',
      desc: 'ระบุลูกเล่น Interactive ที่เพิ่มเข้ามาและปัญหาที่ตรวจพบบนมือถือพร้อมวิธีแก้',
      fields: [
        { key: 'interactive', label: 'ลูกเล่น Interactive ที่เพิ่มในเว็บไซต์', placeholder: 'เช่น ปุ่มสลับโหมดกลางวัน/กลางคืน, Modal ดูรายละเอียดสินค้า, แถบกรองหมวดหมู่' },
        { key: 'mobileCheck', label: 'ผลการทดสอบบนมือถือและการแก้ไข', placeholder: 'เช่น ปรับเมนูเป็น Hamburger และปรับการ์ดเป็น 1 คอลัมน์เรียบร้อย' }
      ]
    },
    en: {
      title: 'Worksheet 4: UX/UI & Responsive QA Log',
      desc: 'Document interactive features added and mobile responsiveness fixes.',
      fields: [
        { key: 'interactive', label: 'Interactive Features Added', placeholder: 'e.g., Day/Night mode toggle, Product detail modals, Category tabs' },
        { key: 'mobileCheck', label: 'Mobile Testing & Fixes', placeholder: 'e.g., Added hamburger menu and stacked cards into 1 column on mobile' }
      ]
    }
  },
  {
    id: 'ws5',
    module: 'Module 5',
    th: {
      title: 'ใบงานที่ 5: แผนการเชื่อมต่อเครื่องมือธุรกิจและการตลาด',
      desc: 'กำหนดช่องทางรับลูกค้าและเครื่องมือวัดผลที่จะติดตั้งบนเว็บไซต์',
      fields: [
        { key: 'channels', label: 'ช่องทางติดต่อ & รับออเดอร์ที่เชื่อมต่อ', placeholder: 'เช่น ฟอร์มติดต่อ, ปุ่มแอด Line OA, และแผนที่ Google Maps' },
        { key: 'tracking', label: 'เครื่องมือวัดผล & การดูแลข้อมูล (PDPA)', placeholder: 'เช่น Google Analytics 4 และข้อความแจ้งวัตถุประสงค์การเก็บข้อมูลในฟอร์ม' }
      ]
    },
    en: {
      title: 'Worksheet 5: Business & Marketing Integrations',
      desc: 'Specify customer contact channels and analytics tools connected to your site.',
      fields: [
        { key: 'channels', label: 'Connected Contact & Order Channels', placeholder: 'e.g., Contact form, Line OA CTA button, embedded Google Maps' },
        { key: 'tracking', label: 'Analytics & Privacy (PDPA) Plan', placeholder: 'e.g., Google Analytics 4 and privacy notice on inquiry form' }
      ]
    }
  },
  {
    id: 'ws6',
    module: 'Module 6',
    th: {
      title: 'ใบงานที่ 6: ส่งลิงก์โปรเจกต์ออนไลน์ (Deployment & Pitch)',
      desc: 'วางลิงก์เว็บไซต์ที่ Deploy จริงแล้ว พร้อมสรุปจุดเด่นสำหรับนำเสนอผลงาน',
      fields: [
        { key: 'liveUrl', label: 'ลิงก์เว็บไซต์ออนไลน์ (GitHub Pages / Vercel / Netlify)', placeholder: 'https://username.github.io/your-project/' },
        { key: 'pitch', label: 'สรุปจุดเด่น 3 ข้อสำหรับนำเสนอ (Pitching)', placeholder: '1. ตอบโจทย์ลูกค้า... 2. สร้างเสร็จใน... 3. เชื่อมต่อช่องทางขาย...', multiline: true }
      ]
    },
    en: {
      title: 'Worksheet 6: Live Deployment & Final Pitch',
      desc: 'Submit your live website URL and key highlights for your final pitch.',
      fields: [
        { key: 'liveUrl', label: 'Live Website URL (GitHub Pages / Vercel / Netlify)', placeholder: 'https://username.github.io/your-project/' },
        { key: 'pitch', label: 'Top 3 Pitch Highlights', placeholder: '1. Customer value... 2. Built with AI Vibecode... 3. Conversion tools...', multiline: true }
      ]
    }
  }
];

/* 10-Question Course Assessment Quiz */
const quizData = [
  {
    th: { q: '1. ข้อใดคือจุดเด่นสำคัญของการพัฒนาเว็บไซต์ด้วย AI Vibecode?', opts: ['ลดเวลาสร้างต้นแบบและปรับแต่งได้อิสระตามโจทย์ธุรกิจ', 'ต้องเขียนภาษา Assembly ควบคู่เสมอ', 'ใช้ได้เฉพาะคอมพิวเตอร์ราคาแพงเท่านั้น', 'ไม่สามารถแก้ไขข้อความภาษาไทยได้'] },
    en: { q: '1. What is a primary advantage of building websites with AI Vibecode?', opts: ['Rapid prototyping with full customization for business needs', 'Requires writing Assembly code manually', 'Only works on expensive workstations', 'Cannot support multilingual text'] },
    answer: 0
  },
  {
    th: { q: '2. ในวงจร AI Vibecode ขั้นตอนแรกสุดก่อนเริ่มสั่งงาน AI ควรทำอะไร?', opts: ['ซื้อโดเมนราคาแพงทันที', 'กำหนดเป้าหมายธุรกิจและกลุ่มลูกค้าเป้าหมายให้ชัดเจน', 'เขียน JavaScript ที่ซับซ้อนที่สุด', 'ใส่แอนิเมชันให้ครบทุกปุ่ม'] },
    en: { q: '2. What is the very first step in the AI Vibecode workflow before prompting?', opts: ['Buy an expensive domain immediately', 'Clearly define business goals and target customers', 'Write complex JavaScript first', 'Add heavy animations to every button'] },
    answer: 1
  },
  {
    th: { q: '3. องค์ประกอบใดในเว็บที่ทำหน้าที่กำหนด "โครงสร้างเนื้อหา" ของหน้าเว็บ?', opts: ['CSS', 'HTML', 'Google Maps', 'HTTPS'] },
    en: { q: '3. Which web technology defines the core content structure of a webpage?', opts: ['CSS', 'HTML', 'Google Maps', 'HTTPS'] },
    answer: 1
  },
  {
    th: { q: '4. องค์ประกอบใดทำหน้าที่กำหนด "ความสวยงาม สีสัน ฟอนต์ และเลย์เอาต์"?', opts: ['CSS', 'DNS', 'URL', 'PDPA'] },
    en: { q: '4. Which technology controls styling, colors, typography, and layout?', opts: ['CSS', 'DNS', 'URL', 'PDPA'] },
    answer: 0
  },
  {
    th: { q: '5. "Iterative Prompting" ในการสร้างเว็บด้วย AI หมายถึงอะไร?', opts: ['สั่งสร้างครั้งเดียวแล้วห้ามแก้อีก', 'การทำงานแบบค่อยเป็นค่อยไป สั่งปรับปรุงและต่อยอดทีละส่วนอย่างแม่นยำ', 'คัดลอกเว็บคนอื่นมาทั้งหมด', 'ปิดการใช้งาน JavaScript'] },
    en: { q: '5. What does "Iterative Prompting" mean in AI web creation?', opts: ['Generating once and never editing', 'Refining and improving sections step-by-step with targeted prompts', 'Copying someone else’s website', 'Disabling JavaScript'] },
    answer: 1
  },
  {
    th: { q: '6. ปุ่ม CTA (Call to Action) ที่ดีบนหน้า Hero Section ควรมีลักษณะอย่างไร?', opts: ['ซ่อนไว้ใน Footer เท่านั้น', 'ชัดเจน เด่นสะดุดตา และบอกสิ่งที่ผู้ใช้จะได้รับเมื่อกด เช่น "สำรวจแผนการเรียน"', 'ใช้สีเดียวกับพื้นหลังจนมองไม่เห็น', 'ใส่ไว้ 20 ปุ่มติดกัน'] },
    en: { q: '6. What makes a great CTA (Call to Action) button in a Hero section?', opts: ['Hiding it in the footer', 'Clear, visually prominent, and action-oriented (e.g., "Explore Syllabus")', 'Same color as the background', 'Placing 20 identical buttons side by side'] },
    answer: 1
  },
  {
    th: { q: '7. "Responsive Design" มีความสำคัญต่อเว็บไซต์ธุรกิจอย่างไร?', opts: ['ทำให้เว็บแสดงผลสวยงามและใช้งานง่ายทั้งบนมือถือ แท็บเล็ต และคอมพิวเตอร์', 'ทำให้เว็บเปิดได้เฉพาะบนหน้าจอทีวี', 'ช่วยเพิ่มขนาดไฟล์ภาพให้ใหญ่ขึ้น', 'ใช้เพื่อปิดไม่ให้มือถือเข้าเว็บ'] },
    en: { q: '7. Why is Responsive Design essential for a business website?', opts: ['Ensures great layout and usability across mobile, tablet, and desktop', 'Restricts the site to TV screens only', 'Increases image file sizes', 'Blocks mobile visitors'] },
    answer: 0
  },
  {
    th: { q: '8. แท็กใดช่วยด้าน SEO พื้นฐานเพื่อให้ Google และผู้ใช้เข้าใจว่าหน้าเว็บเกี่ยวกับอะไร?', opts: ['<title> และ <meta name="description">', '<br> และ <hr>', '<style> เท่านั้น', 'ไม่จำเป็นต้องมีแท็กใดๆ'] },
    en: { q: '8. Which HTML tags are essential for basic on-page SEO?', opts: ['<title> and <meta name="description">', '<br> and <hr>', '<style> only', 'No tags are needed'] },
    answer: 0
  },
  {
    th: { q: '9. แพลตฟอร์มใดที่สามารถนำเว็บไซต์ HTML/CSS/JS ขึ้นออนไลน์ได้ฟรีพร้อม HTTPS?', opts: ['GitHub Pages / Netlify / Vercel', 'Microsoft Word', 'Adobe Photoshop', 'Notepad'] },
    en: { q: '9. Which platforms let you deploy static HTML/CSS/JS websites for free with HTTPS?', opts: ['GitHub Pages / Netlify / Vercel', 'Microsoft Word', 'Adobe Photoshop', 'Notepad'] },
    answer: 0
  },
  {
    th: { q: '10. ตามสัดส่วนการประเมินผลตัวอย่างในรายวิชา ส่วนใดมีน้ำหนักคะแนนมากที่สุด (35%)?', opts: ['การนำเสนอผลงาน (Pitching)', 'โปรเจกต์เว็บไซต์ธุรกิจ (Final Project & Deploy)', 'แบบวางแผน Brand Blueprint', 'การเข้าห้องเรียนอย่างเดียว'] },
    en: { q: '10. According to the sample grading breakdown, which component carries the highest weight (35%)?', opts: ['Final Pitching', 'Final Business Website Project & Deployment', 'Brand Blueprint', 'Attendance only'] },
    answer: 1
  }
];

/* =========================================
   State & Storage Helpers
   ========================================= */
function loadHubState() {
  try {
    const raw = localStorage.getItem(HUB_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        exercises: parsed.exercises || {},
        worksheets: parsed.worksheets || {},
        quiz: parsed.quiz || { submitted: false, answers: {}, score: 0, bestScore: 0 }
      };
    }
  } catch (e) { /* ignore storage errors */ }
  return {
    exercises: {},
    worksheets: {},
    quiz: { submitted: false, answers: {}, score: 0, bestScore: 0 }
  };
}

let hubState = loadHubState();
let activeHubTab = 'exercises';

function saveHubState() {
  try {
    localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(hubState));
  } catch (e) { /* ignore */ }
}

/* =========================================
   Progress Dashboard Calculation & Render
   ========================================= */
function updateProgressDashboard() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];

  const exDone = exercisesData.filter(ex => hubState.exercises[ex.id] === true).length;
  const wsDone = worksheetsData.filter(ws => hubState.worksheets[ws.id]?.submitted === true).length;
  const qzTaken = hubState.quiz.submitted || hubState.quiz.bestScore > 0;
  const qzPassed = hubState.quiz.bestScore >= 7; // 70% of 10

  // Weighting: Exercises 40%, Worksheets 40%, Quiz 20% (proportional to bestScore/10)
  const exPct = (exDone / exercisesData.length) * 40;
  const wsPct = (wsDone / worksheetsData.length) * 40;
  const qzPct = (hubState.quiz.bestScore / quizData.length) * 20;
  const totalPct = Math.round(exPct + wsPct + qzPct);

  const overallPctEl = document.getElementById('hubOverallPct');
  const overallBarEl = document.getElementById('hubOverallBar');
  const exStatEl = document.getElementById('hubExStat');
  const wsStatEl = document.getElementById('hubWsStat');
  const qzStatEl = document.getElementById('hubQzStat');

  if (overallPctEl) overallPctEl.textContent = `${totalPct}%`;
  if (overallBarEl) overallBarEl.style.width = `${totalPct}%`;
  if (exStatEl) exStatEl.textContent = `${exDone} / ${exercisesData.length}`;
  if (wsStatEl) wsStatEl.textContent = `${wsDone} / ${worksheetsData.length}`;
  if (qzStatEl) {
    if (!qzTaken) {
      qzStatEl.textContent = ui.qzNotTaken;
    } else {
      const badge = qzPassed ? ui.qzPassed : ui.qzTryAgain;
      qzStatEl.textContent = `${hubState.quiz.bestScore}/${quizData.length} (${badge})`;
    }
  }
}

/* =========================================
   Tab Switching
   ========================================= */
function switchHubTab(tab) {
  activeHubTab = tab;
  document.querySelectorAll('[data-hub-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.hubTab === tab);
  });
  document.querySelectorAll('.hub-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === `hubPane-${tab}`);
  });
}

/* =========================================
   Render Exercises
   ========================================= */
function renderExercises() {
  const container = document.getElementById('hubExercisesList');
  if (!container) return;
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];

  container.innerHTML = exercisesData.map((ex, idx) => {
    const content = ex[lang];
    const isDone = hubState.exercises[ex.id] === true;
    const badgeClass = isDone ? 'status-done' : 'status-pending';
    const badgeText = isDone ? ui.completedBadge : ui.pendingBadge;

    const optionsHtml = content.options.map((opt, optIdx) => `
      <label class="hub-option">
        <input type="radio" name="${ex.id}" value="${optIdx}" ${isDone && optIdx === ex.answer ? 'checked' : ''} />
        <span>${opt}</span>
      </label>
    `).join('');

    return `
      <div class="card hub-item-card" id="card-${ex.id}">
        <div class="hub-card-top">
          <span class="module-pill">${ex.module}</span>
          <span class="hub-status-badge ${badgeClass}" id="badge-${ex.id}">${badgeText}</span>
        </div>
        <h4>${idx + 1}. ${content.title}</h4>
        <p class="hub-question">${content.question}</p>
        <div class="hub-options">${optionsHtml}</div>
        <div class="hub-card-footer">
          <button type="button" class="btn btn-primary btn-sm" onclick="checkExercise('${ex.id}')">${ui.checkBtn}</button>
        </div>
        <div class="hub-feedback ${isDone ? 'show success' : ''}" id="fb-${ex.id}">
          ${isDone ? ui.correctMsg + content.explanation : ''}
        </div>
      </div>
    `;
  }).join('');
}

function checkExercise(exId) {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];
  const ex = exercisesData.find(item => item.id === exId);
  const selected = document.querySelector(`input[name="${exId}"]:checked`);
  const fb = document.getElementById(`fb-${exId}`);

  if (!selected) {
    fb.className = 'hub-feedback show error';
    fb.textContent = ui.selectFirstMsg;
    return;
  }

  const chosen = Number(selected.value);
  if (chosen === ex.answer) {
    hubState.exercises[exId] = true;
    saveHubState();
    fb.className = 'hub-feedback show success';
    fb.textContent = ui.correctMsg + ex[lang].explanation;
    const badge = document.getElementById(`badge-${exId}`);
    if (badge) {
      badge.className = 'hub-status-badge status-done';
      badge.textContent = ui.completedBadge;
    }
    updateProgressDashboard();
  } else {
    fb.className = 'hub-feedback show error';
    fb.textContent = ui.wrongMsg + ex[lang].explanation;
  }
}

/* =========================================
   Render Practical Worksheets
   ========================================= */
function renderWorksheets() {
  const container = document.getElementById('hubWorksheetsList');
  if (!container) return;
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];

  container.innerHTML = worksheetsData.map(ws => {
    const content = ws[lang];
    const saved = hubState.worksheets[ws.id] || { submitted: false, values: {} };
    const badgeClass = saved.submitted ? 'status-done' : 'status-pending';
    const badgeText = saved.submitted ? ui.wsSavedBadge : ui.wsDraftBadge;

    const fieldsHtml = content.fields.map(f => {
      const val = (saved.values && saved.values[f.key]) ? saved.values[f.key] : '';
      const escapedVal = val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      if (f.multiline) {
        return `
          <div class="form-group" style="margin-bottom:12px;">
            <label for="${ws.id}-${f.key}">${f.label}</label>
            <textarea id="${ws.id}-${f.key}" rows="3" placeholder="${f.placeholder}">${escapedVal}</textarea>
          </div>
        `;
      }
      return `
        <div class="form-group" style="margin-bottom:12px;">
          <label for="${ws.id}-${f.key}">${f.label}</label>
          <input type="text" id="${ws.id}-${f.key}" value="${escapedVal}" placeholder="${f.placeholder}" />
        </div>
      `;
    }).join('');

    return `
      <div class="card hub-item-card">
        <div class="hub-card-top">
          <span class="module-pill">${ws.module}</span>
          <span class="hub-status-badge ${badgeClass}" id="ws-badge-${ws.id}">${badgeText}</span>
        </div>
        <h4>${content.title}</h4>
        <p class="hub-ws-desc">${content.desc}</p>
        <div class="hub-ws-fields">${fieldsHtml}</div>
        <div class="hub-card-footer">
          <button type="button" class="btn btn-primary btn-sm" onclick="saveWorksheet('${ws.id}')">${ui.wsSaveBtn}</button>
        </div>
        <div class="hub-feedback" id="ws-fb-${ws.id}"></div>
      </div>
    `;
  }).join('');
}

function saveWorksheet(wsId) {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];
  const ws = worksheetsData.find(item => item.id === wsId);
  const values = {};
  let hasContent = false;

  ws[lang].fields.forEach(f => {
    const el = document.getElementById(`${wsId}-${f.key}`);
    const val = el ? el.value.trim() : '';
    values[f.key] = val;
    if (val.length > 0) hasContent = true;
  });

  const fb = document.getElementById(`ws-fb-${wsId}`);
  if (!hasContent) {
    fb.className = 'hub-feedback show error';
    fb.textContent = ui.wsFillRequired;
    return;
  }

  hubState.worksheets[wsId] = { submitted: true, values, updatedAt: new Date().toISOString() };
  saveHubState();

  const badge = document.getElementById(`ws-badge-${wsId}`);
  if (badge) {
    badge.className = 'hub-status-badge status-done';
    badge.textContent = ui.wsSavedBadge;
  }
  fb.className = 'hub-feedback show success';
  fb.textContent = ui.wsSavedToast;
  updateProgressDashboard();
}

/* =========================================
   Render 10-Question Course Quiz
   ========================================= */
function renderQuiz() {
  const container = document.getElementById('hubQuizContainer');
  if (!container) return;
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];
  const submitted = hubState.quiz.submitted;

  let resultBanner = '';
  if (submitted) {
    const score = hubState.quiz.score;
    const pct = Math.round((score / quizData.length) * 100);
    const passed = pct >= 70;
    const title = ui.quizResultTitle
      .replace('{score}', score)
      .replace('{total}', quizData.length)
      .replace('{pct}', pct);
    const desc = passed ? ui.quizPassDesc : ui.quizFailDesc;
    resultBanner = `
      <div class="quiz-result-banner ${passed ? 'passed' : 'failed'}">
        <h4>${title}</h4>
        <p>${desc}</p>
      </div>
    `;
  }

  const questionsHtml = quizData.map((item, qIdx) => {
    const content = item[lang];
    const savedAns = hubState.quiz.answers[qIdx];

    const optsHtml = content.opts.map((opt, oIdx) => {
      let extraClass = '';
      if (submitted) {
        if (oIdx === item.answer) extraClass = 'opt-correct';
        else if (savedAns === oIdx && oIdx !== item.answer) extraClass = 'opt-wrong';
      }
      return `
        <label class="hub-option ${extraClass}">
          <input type="radio" name="quiz-q-${qIdx}" value="${oIdx}"
            ${savedAns === oIdx ? 'checked' : ''}
            ${submitted ? 'disabled' : ''}
            onchange="selectQuizAnswer(${qIdx}, ${oIdx})" />
          <span>${opt}</span>
        </label>
      `;
    }).join('');

    return `
      <div class="card quiz-q-card">
        <p class="hub-question" style="margin-bottom:12px;"><strong>${content.q}</strong></p>
        <div class="hub-options">${optsHtml}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    ${resultBanner}
    <div class="quiz-grid">${questionsHtml}</div>
    <div class="hub-feedback" id="quizValidationMsg" style="margin-top:16px;"></div>
    <div class="quiz-actions">
      ${!submitted
        ? `<button type="button" class="btn btn-primary" onclick="submitQuiz()">${ui.quizSubmitBtn}</button>`
        : `<button type="button" class="btn btn-secondary" onclick="retakeQuiz()">${ui.quizRetakeBtn}</button>`
      }
    </div>
  `;
}

function selectQuizAnswer(qIdx, oIdx) {
  hubState.quiz.answers[qIdx] = oIdx;
  saveHubState();
}

function submitQuiz() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];

  let unanswered = 0;
  let score = 0;

  quizData.forEach((item, qIdx) => {
    const ans = hubState.quiz.answers[qIdx];
    if (ans === undefined) unanswered++;
    else if (ans === item.answer) score++;
  });

  if (unanswered > 0) {
    const msgEl = document.getElementById('quizValidationMsg');
    msgEl.className = 'hub-feedback show error';
    msgEl.textContent = ui.quizUnanswered.replace('{n}', unanswered);
    return;
  }

  hubState.quiz.submitted = true;
  hubState.quiz.score = score;
  if (score > (hubState.quiz.bestScore || 0)) {
    hubState.quiz.bestScore = score;
  }
  saveHubState();
  renderQuiz();
  updateProgressDashboard();
  document.getElementById('hubPane-quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function retakeQuiz() {
  hubState.quiz.submitted = false;
  hubState.quiz.answers = {};
  hubState.quiz.score = 0;
  saveHubState();
  renderQuiz();
}

/* =========================================
   Export Progress Report & Reset
   ========================================= */
function exportProgressReport() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];

  const exDone = exercisesData.filter(ex => hubState.exercises[ex.id] === true).length;
  const wsDone = worksheetsData.filter(ws => hubState.worksheets[ws.id]?.submitted === true).length;
  const totalPct = Math.round(
    (exDone / exercisesData.length) * 40 +
    (wsDone / worksheetsData.length) * 40 +
    (hubState.quiz.bestScore / quizData.length) * 20
  );

  const lines = [
    ui.exportHeader,
    `Date: ${new Date().toLocaleString()}`,
    `==================================================`,
    `${ui.overallLabel}: ${totalPct}%`,
    `- ${ui.exStatLabel}: ${exDone}/${exercisesData.length}`,
    `- ${ui.wsStatLabel}: ${wsDone}/${worksheetsData.length}`,
    `- ${ui.qzStatLabel} (Best): ${hubState.quiz.bestScore}/${quizData.length}`,
    ``,
    `--- ${ui.tabWorksheets} ---`
  ];

  worksheetsData.forEach(ws => {
    const saved = hubState.worksheets[ws.id];
    lines.push(`\n[${ws.module}] ${ws[lang].title} — ${saved?.submitted ? 'Submitted' : 'Not Submitted'}`);
    if (saved?.values) {
      ws[lang].fields.forEach(f => {
        lines.push(`  • ${f.label}: ${saved.values[f.key] || '-'}`);
      });
    }
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ai-vibecode-progress-report.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function resetAllProgress() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  if (!confirm(hubUI[lang].resetConfirm)) return;
  hubState = {
    exercises: {},
    worksheets: {},
    quiz: { submitted: false, answers: {}, score: 0, bestScore: 0 }
  };
  saveHubState();
  renderLearningHub();
}

/* =========================================
   Main Render Hook (called on load & language switch)
   ========================================= */
function renderLearningHub() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = hubUI[lang];

  const mapText = {
    hubOverallLabel: ui.overallLabel,
    hubExStatLabel: ui.exStatLabel,
    hubWsStatLabel: ui.wsStatLabel,
    hubQzStatLabel: ui.qzStatLabel,
    hubTabExBtn: ui.tabExercises,
    hubTabWsBtn: ui.tabWorksheets,
    hubTabQzBtn: ui.tabQuiz,
    hubExportBtn: ui.exportBtn,
    hubResetBtn: ui.resetBtn
  };

  Object.entries(mapText).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });

  updateProgressDashboard();
  renderExercises();
  renderWorksheets();
  renderQuiz();
  switchHubTab(activeHubTab);
}

// Initialize on load
renderLearningHub();
