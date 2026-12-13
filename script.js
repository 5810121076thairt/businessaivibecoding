/* =========================================
   1. Internationalization Dictionary (TH / EN)
   ========================================= */
const translations = {
  th: {
    pageTitle: 'รายวิชา การพัฒนาเว็บไซต์ทางธุรกิจ ด้วย AI Vibecode',
    brandSub: 'การพัฒนาเว็บไซต์ทางธุรกิจ',

    /* Utility Bar Labels */
    tplLabel: 'เทมเพลต:',
    tplModern: 'Modern Tech',
    tplCorporate: 'ธุรกิจทางการ',
    tplCreative: 'ครีเอทีฟ',
    fontLabel: 'ขนาดอักษร:',
    fontResetTitle: 'คลิกเพื่อรีเซ็ตเป็นขนาดปกติ (100%)',
    modeDay: 'กลางวัน',
    modeNight: 'กลางคืน',

    /* Navigation */
    navAbout: 'เกี่ยวกับวิชา',
    navOutcomes: 'สิ่งที่จะได้เรียนรู้',
    navSyllabus: 'เนื้อหาหลักสูตร',
    navTools: 'เครื่องมือ AI',
    navProjects: 'โปรเจกต์ตัวอย่าง',
    navFaq: 'FAQ',
    navCta: 'ลงทะเบียน / สอบถาม',

    /* Hero */
    heroBadge: 'รายวิชายุคใหม่ • เน้นลงมือทำจริง (Hands-on Workshop)',
    heroTitle: 'การพัฒนาเว็บไซต์ทางธุรกิจ<br />ด้วย <span class="gradient-text">AI Vibecode</span>',
    heroDesc: 'เปลี่ยนไอเดียธุรกิจให้กลายเป็นเว็บไซต์ที่สวยงาม น่าเชื่อถือ และใช้งานได้จริงอย่างรวดเร็ว ด้วยแนวคิด <strong>Vibe Coding</strong> — สื่อสาร กำกับ และปรับแต่งงานร่วมกับ AI โดยไม่ต้องเริ่มเขียนโค้ดจากศูนย์',
    heroCta1: 'สำรวจแผนการเรียน',
    heroCta2: 'ดูตัวอย่างโปรเจกต์',
    stat1Title: '6 Modules',
    stat1Desc: 'ครบตั้งแต่ไอเดียถึง Deploy จริง',
    stat2Title: '100% ปฏิบัติ',
    stat2Desc: 'ได้เว็บไซต์ธุรกิจเป็นของตัวเอง',
    stat3Title: '0 พื้นฐานโค้ด',
    stat3Desc: 'ไม่เคยเขียนโปรแกรมก็เรียนได้',

    vibeTabCafe: 'ร้านคาเฟ่',
    vibeTabAgency: 'บริษัทที่ปรึกษา',
    vibeTabProduct: 'เปิดตัวสินค้า',
    vibePromptLabel: 'Prompt ที่สั่ง AI',
    vibeOutTag: '✓ สร้างโครงสร้างเว็บพร้อมใช้งานในไม่กี่นาที',

    /* About */
    aboutTitle: 'ทำไมต้องเรียน <span class="gradient-text">AI Vibecode</span> สำหรับธุรกิจ?',
    aboutSubtitle: 'ในยุคที่ AI สามารถเขียนโค้ดได้ภายในไม่กี่วินาที ทักษะที่สำคัญที่สุดไม่ใช่การท่องจำคำสั่ง แต่คือการเข้าใจโจทย์ธุรกิจ ออกแบบประสบการณ์ผู้ใช้ และสั่งงาน AI ให้ได้ผลลัพธ์ระดับมืออาชีพ',
    aboutC1Title: 'สร้างไวในไม่กี่ชั่วโมง',
    aboutC1Desc: 'ลดระยะเวลาการสร้างต้นแบบเว็บไซต์ (Rapid Prototyping) จากหลายสัปดาห์ให้เหลือเพียงไม่กี่ชั่วโมง',
    aboutC2Title: 'เน้นโจทย์ธุรกิจจริง',
    aboutC2Desc: 'ออกแบบโครงสร้างหน้าเว็บให้ตอบโจทย์การตลาด การสร้างความน่าเชื่อถือ และการปิดการขาย (Conversion)',
    aboutC3Title: 'ปรับแต่งได้อิสระ',
    aboutC3Desc: 'ไม่ติดกรอบเทมเพลตสำเร็จรูป สามารถสั่ง AI ปรับสี ฟอนต์ เลย์เอาต์ และลูกเล่นให้ตรงอัตลักษณ์แบรนด์',
    aboutC4Title: 'นำขึ้นออนไลน์ได้จริง',
    aboutC4Desc: 'เรียนรู้ขั้นตอนการนำเว็บไซต์ขึ้นโฮสติ้งฟรี (Deployment) พร้อมแชร์ลิงก์ให้ลูกค้าหรือผู้ใช้งานเข้าชมได้ทันที',

    wfTitle: 'กระบวนการทำงานแบบ AI Vibecode',
    wfDesc: 'ผู้เรียนจะได้ฝึกวงจรการทำงานจริงที่ผู้ประกอบการและนักพัฒนายุคใหม่ใช้ เริ่มจากการวิเคราะห์ลูกค้าและเป้าหมายธุรกิจ แล้วเปลี่ยนเป็นคำสั่ง (Prompt) ที่ชัดเจน ตรวจสอบผลลัพธ์ และปรับปรุงซ้ำอย่างรวดเร็วจนพร้อมเผยแพร่',
    wfStep1: 'กำหนดเป้าหมายธุรกิจ & กลุ่มลูกค้าเป้าหมาย',
    wfStep2: 'ร่างโครงสร้างหน้าเว็บ & บรรยากาศแบรนด์ (Vibe)',
    wfStep3: 'สั่งงาน AI สร้างและปรับแต่ง HTML / CSS / JS',
    wfStep4: 'ทดสอบบนมือถือ & นำขึ้นออนไลน์ (Deploy)',

    /* Outcomes */
    outTitle: 'สิ่งที่ผู้เรียนจะได้รับหลังจบรายวิชา',
    outSubtitle: 'ทักษะเชิงปฏิบัติที่นำไปต่อยอดสร้างเว็บไซต์ให้ธุรกิจของตนเองหรือรับงานได้ทันที',
    out1Title: 'วางโครงสร้างเว็บไซต์ธุรกิจได้อย่างเป็นระบบ',
    out1Desc: 'สามารถออกแบบโครงสร้างเนื้อหา (Information Architecture) สำหรับ Landing Page, เว็บไซต์องค์กร และหน้าแคตตาล็อกสินค้าให้สื่อสารได้ตรงจุด',
    out2Title: 'เชี่ยวชาญการเขียน Prompt เพื่อสร้างเว็บไซต์',
    out2Desc: 'ควบคุม AI Coding Assistant ให้สร้างโค้ด HTML, CSS และ JavaScript ที่สะอาด สวยงาม และตรงตามโทนสีและอัตลักษณ์ของแบรนด์',
    out3Title: 'ปรับแต่ง UX/UI และรองรับทุกขนาดหน้าจอ',
    out3Desc: 'ตรวจสอบความสวยงามบนทั้งคอมพิวเตอร์และสมาร์ตโฟน (Responsive Design) พร้อมเพิ่มลูกเล่น Interactive เช่น ฟอร์ม ป๊อปอัป และแอนิเมชัน',
    out4Title: 'แก้ไขปัญหาและนำเว็บไซต์ขึ้นออนไลน์ได้ด้วยตนเอง',
    out4Desc: 'สื่อสารกับ AI เพื่อตรวจสอบและแก้บั๊ก (Debugging) เชื่อมต่อช่องทางติดต่อธุรกิจ และ Deploy เว็บไซต์ขึ้นใช้งานจริงบนอินเทอร์เน็ต',

    /* Syllabus */
    sylTitle: 'เนื้อหาหลักสูตร (6 Modules)',
    sylSubtitle: 'คลิกแต่ละหัวข้อเพื่อดูรายละเอียดบทเรียนและกิจกรรม Workshop ภาคปฏิบัติ',
    expandAll: 'เปิดดูทั้งหมด',
    collapseAll: 'ย่อทั้งหมด',

    m1Title: 'ปูพื้นฐานเว็บไซต์ทางธุรกิจ และแนวคิด AI Vibecode',
    m1l1: 'บทบาทของเว็บไซต์ในการสร้างความน่าเชื่อถือและยอดขายให้ธุรกิจยุคดิจิทัล',
    m1l2: 'ทำความรู้จักแนวคิด Vibe Coding: เปลี่ยนบทบาทจาก "คนพิมพ์โค้ด" เป็น "ผู้กำกับงาน AI"',
    m1l3: 'เข้าใจองค์ประกอบพื้นฐานของเว็บ (HTML, CSS, JavaScript) แบบภาพรวมโดยไม่ต้องท่องจำ',
    m1l4: 'การเตรียมเครื่องมือและสภาพแวดล้อมการทำงานสำหรับการเรียน',
    m1w: 'Workshop: สร้างหน้าเว็บแนะนำธุรกิจหน้าแรกด้วย AI ภายใน 30 นาที',

    m2Title: 'การวางโครงสร้างเนื้อหา (Wireframe) และ Brand Identity',
    m2l1: 'วิเคราะห์กลุ่มเป้าหมาย จุดขาย (USP) และเป้าหมายของหน้าเว็บ (Lead / Sales / Branding)',
    m2l2: 'โครงสร้าง Landing Page ที่เปลี่ยนผู้เข้าชมให้เป็นลูกค้า (Hero, Benefits, Social Proof, CTA)',
    m2l3: 'การเลือกชุดสี (Color Palette) ฟอนต์ภาษาไทย และ Mood & Tone ให้เหมาะกับประเภทธุรกิจ',
    m2l4: 'การใช้ AI ช่วยร่างข้อความการตลาด (Copywriting) และสร้างภาพประกอบสำหรับเว็บไซต์',
    m2w: 'Workshop: ออกแบบแผนผังเว็บไซต์ (Blueprint) และชุดข้อความธุรกิจของตนเอง',

    m3Title: 'เทคนิคการเขียน Prompt และลงมือสร้างเว็บด้วย AI Vibecode',
    m3l1: 'โครงสร้าง Prompt ที่ดีสำหรับการสั่งสร้างเว็บไซต์ (Role, Context, Design Style, Sections, Constraints)',
    m3l2: 'การทำงานแบบค่อยเป็นค่อยไป (Iterative Prompting) สั่งปรับแก้ทีละส่วนอย่างแม่นยำ',
    m3l3: 'การสร้างหลายส่วนสำคัญ: Navbar, Hero, แคตตาล็อกสินค้า/บริการ, ตารางราคา และ Footer',
    m3l4: 'วิธีอ่านและแก้ไขข้อความหรือรูปภาพในไฟล์ HTML ด้วยตนเองอย่างมั่นใจ',
    m3w: 'Workshop: พัฒนาหน้าเว็บธุรกิจหลัก (index.html) เวอร์ชันแรก',

    m4Title: 'การยกระดับ UX/UI, Responsive Design และลูกเล่น Interactive',
    m4l1: 'ตรวจสอบและปรับแต่งการแสดงผลบนมือถือ แท็บเล็ต และเดสก์ท็อป',
    m4l2: 'เพิ่มลูกเล่น JavaScript ด้วย AI เช่น Tab สินค้า, ปรับขนาดตัวอักษร, เปลี่ยน Template และโหมดกลางวัน/กลางคืน',
    m4l3: 'การปรับความเร็วในการโหลดและพื้นฐาน SEO เบื้องต้น (Title, Meta Description, Heading Structure)',
    m4l4: 'เทคนิคการแจ้งปัญหาให้ AI ช่วยแก้ไข (AI-Assisted Debugging)',
    m4w: 'Workshop: อัปเกรดหน้าเว็บให้รองรับมือถือ 100% พร้อมลูกเล่นโต้ตอบผู้ใช้',

    m5Title: 'การเชื่อมต่อเครื่องมือธุรกิจและการตลาดออนไลน์',
    m5l1: 'การเชื่อมต่อฟอร์มรับข้อมูลลูกค้า (Contact Form / Google Forms / Formspree)',
    m5l2: 'การฝังแผนที่ Google Maps และปุ่มติดต่อด่วน (Line OA, Facebook Messenger, โทรศัพท์)',
    m5l3: 'แนวทางการติดเครื่องมือวัดผลผู้เข้าชม (Google Analytics / Meta Pixel)',
    m5l4: 'ข้อควรระวังด้านความปลอดภัย ข้อมูลส่วนบุคคล (PDPA เบื้องต้น) และลิขสิทธิ์ภาพ/ฟอนต์',
    m5w: 'Workshop: เชื่อมต่อช่องทางรับออเดอร์และฟอร์มติดต่อเข้ากับเว็บไซต์',

    m6Title: 'การนำเว็บไซต์ขึ้นออนไลน์ (Deployment) และนำเสนอโปรเจกต์',
    m6l1: 'รู้จักโดเมนเนม (Domain Name) และโฮสติ้งยุคใหม่',
    m6l2: 'ขั้นตอนการนำเว็บไซต์ขึ้นออนไลน์ฟรีด้วย GitHub Pages / Netlify / Vercel',
    m6l3: 'การตรวจสอบคุณภาพเว็บไซต์ก่อนเปิดตัว (Pre-launch Checklist)',
    m6l4: 'การนำเสนอผลงานเว็บไซต์ธุรกิจ (Final Project Pitching) และรับคำแนะนำเพื่อพัฒนาต่อ',
    m6w: 'Final Project: เผยแพร่เว็บไซต์ธุรกิจจริงออนไลน์พร้อมลิงก์ใช้งาน',

    /* Tools */
    toolsTitle: 'เครื่องมือและเทคโนโลยีที่ใช้ในรายวิชา',
    toolsSubtitle: 'คัดสรรเครื่องมือที่ใช้งานง่าย มีเวอร์ชันฟรี และเป็นที่นิยมในวงการพัฒนาเว็บยุค AI',
    tool1Desc: 'ผู้ช่วย AI สำหรับสร้างและปรับแก้โค้ดเว็บไซต์จากภาษาธรรมชาติ (Prompt-to-Code)',
    tool2Desc: 'เครื่องมือสร้างภาพประกอบ แบนเนอร์ ไอคอน และร่างคำโฆษณาที่เหมาะกับธุรกิจ',
    tool3Desc: 'มาตรฐานเว็บไซต์สากลที่เปิดได้ทุกเบราว์เซอร์ น้ำหนักเบา และปรับแต่งได้เต็มที่',
    tool4Desc: 'แพลตฟอร์มนำเว็บไซต์ขึ้นออนไลน์ฟรี รวดเร็ว และรองรับ HTTPS อัตโนมัติ',

    /* Projects */
    projTitle: 'ตัวอย่างโปรเจกต์ที่สร้างได้จากรายวิชานี้',
    projSubtitle: 'ตัวอย่างรูปแบบเว็บไซต์ธุรกิจที่ผู้เรียนสามารถสร้างและนำไปใช้งานได้จริง คลิกเพื่อดูรายละเอียด',
    p1Title: 'เว็บไซต์ร้านคาเฟ่ & เบเกอรี่',
    p1Desc: 'นำเสนอเมนูซิกเนเจอร์ บรรยากาศร้าน รีวิวลูกค้า พร้อมปุ่มจองโต๊ะและแผนที่นำทาง',
    p2Title: 'เว็บไซต์เอเจนซี่ & ที่ปรึกษา',
    p2Desc: 'สร้างภาพลักษณ์องค์กรที่น่าเชื่อถือ แสดงบริการ แพ็กเกจราคา ผลงานที่ผ่านมา และฟอร์มขอใบเสนอราคา',
    p3Title: 'Landing Page เปิดตัวสินค้า',
    p3Desc: 'หน้าขายสินค้าแบบหน้าเดียว (Sale Page) เน้นจุดเด่น โปรโมชัน รีวิวผู้ใช้จริง และปุ่มสั่งซื้อที่ชัดเจน',
    p4Title: 'พอร์ตโฟลิโอรับงานฟรีแลนซ์',
    p4Desc: 'เว็บแนะนำตัวสำหรับผู้ให้บริการอิสระ เช่น ช่างภาพ นักออกแบบ หรือวิทยากร พร้อมตารางคิวและช่องทางติดต่องาน',
    viewProject: 'ดูรายละเอียดโปรเจกต์',

    /* Audience & Evaluation */
    evalSectionTitle: 'กลุ่มเป้าหมาย และเกณฑ์การประเมินผล',
    audTitle: 'รายวิชานี้เหมาะกับใคร?',
    audSubtitle: 'ออกแบบมาให้เข้าถึงง่าย เน้นความเข้าใจธุรกิจและการประยุกต์ใช้ AI อย่างสร้างสรรค์',
    aud1: 'นักศึกษาสาขาบริหารธุรกิจ การตลาด ดิจิทัล หรือสาขาที่สนใจสร้างเว็บไซต์ด้วย AI',
    aud2: 'ผู้ประกอบการ SME เจ้าของแบรนด์ หรือพ่อค้าแม่ค้าออนไลน์ที่อยากมีเว็บไซต์เป็นของตัวเอง',
    aud3: 'ผู้ที่ไม่มีพื้นฐานการเขียนโปรแกรมมาก่อน แต่อยากสร้างเว็บได้จริงอย่างรวดเร็ว',
    aud4: 'ผู้ที่ต้องการอัปสกิลการทำงานร่วมกับ AI เพื่อเพิ่มประสิทธิภาพและลดต้นทุน',
    evalTitle: 'สัดส่วนการวัดและประเมินผล (ตัวอย่าง)',
    eval1: '1. กิจกรรม Workshop ระหว่างเรียน',
    eval2: '2. การวางแผนโครงสร้างและ Brand Blueprint',
    eval3: '3. โปรเจกต์เว็บไซต์ธุรกิจ (Final Project & Deploy)',
    eval4: '4. การนำเสนอผลงาน (Pitching) และการมีส่วนร่วม',

    /* FAQ */
    faqTitle: 'คำถามที่พบบ่อย',
    faq1Q: 'ไม่เคยเขียนโค้ดมาก่อนเลย จะเรียนทันไหม?',
    faq1A: 'เรียนได้แน่นอนครับ รายวิชานี้ออกแบบด้วยแนวคิด AI Vibecode ที่เริ่มจากภาษาธรรมชาติและการเข้าใจโจทย์ธุรกิจ ผู้เรียนจะได้เรียนรู้วิธีสั่งงาน ตรวจสอบ และปรับแก้โค้ดทีละขั้นตอนโดยไม่ต้องมีพื้นฐานโปรแกรมมิ่งมาก่อน',
    faq2Q: 'ต้องใช้คอมพิวเตอร์สเปกสูง หรือเสียค่าซอฟต์แวร์เพิ่มเติมไหม?',
    faq2A: 'สามารถใช้คอมพิวเตอร์โน้ตบุ๊กทั่วไปที่เชื่อมต่ออินเทอร์เน็ตได้ครับ เครื่องมือ AI และแพลตฟอร์มนำเว็บไซต์ขึ้นออนไลน์ที่ใช้ในรายวิชามีเวอร์ชันฟรีที่เพียงพอสำหรับการเรียนและสร้างโปรเจกต์จริง',
    faq3Q: 'เรียนจบแล้วจะได้เว็บไซต์ที่ใช้งานได้จริงเลยหรือไม่?',
    faq3A: 'ใช่ครับ ผู้เรียนทุกคนจะมีโปรเจกต์เว็บไซต์ธุรกิจของตนเองอย่างน้อย 1 เว็บไซต์ ที่ถูกนำขึ้นออนไลน์จริง (มีลิงก์ URL สำหรับเปิดใช้งานบนคอมพิวเตอร์และมือถือ) พร้อมนำไปใช้ในธุรกิจหรือใส่ใน Portfolio ได้ทันที',

    /* CTA & Footer */
    ctaTitle: 'พร้อมเปลี่ยนไอเดียธุรกิจให้เป็นเว็บไซต์จริงหรือยัง?',
    ctaDesc: 'เริ่มต้นเรียนรู้ทักษะการสร้างเว็บไซต์ทางธุรกิจด้วย AI Vibecode สอบถามรายละเอียดตารางเรียน แผนการสอน หรือแจ้งความสนใจลงทะเบียนได้ทันที',
    metaCode: '<strong>รหัสวิชา:</strong> [ระบุรหัสวิชา เช่น BUS-301]',
    metaCredit: '<strong>หน่วยกิต:</strong> [เช่น 3 (2-2-5)]',
    metaInstructor: '<strong>ผู้สอน:</strong> [ระบุชื่อผู้สอน / ภาควิชา]',
    ctaBtn1: 'ลงทะเบียนความสนใจ / ติดต่อผู้สอน',
    ctaBtn2: 'ทบทวนแผนการเรียน',
    footerBrandTitle: 'การพัฒนาเว็บไซต์ทางธุรกิจ ด้วย AI Vibecode',
    footerBrandSub: '[ชื่อคณะ / สถาบันการศึกษา หรือ องค์กรของคุณ]',
    copyright: '© 2026 รายวิชา การพัฒนาเว็บไซต์ทางธุรกิจ ด้วย AI Vibecode • โครงสร้างแยกไฟล์ (HTML / CSS / JS)',

    /* Modals */
    regTitle: 'ลงทะเบียนความสนใจ / สอบถามข้อมูล',
    regDesc: 'กรอกข้อมูลเบื้องต้นเพื่อรับแผนการสอนหรือสอบถามรายละเอียดรายวิชา (แบบฟอร์มจำลองสำหรับหน้าเว็บ)',
    regNameLabel: 'ชื่อ - นามสกุล',
    regNamePh: 'เช่น นายสมชาย ใจดี',
    regEmailLabel: 'อีเมลติดต่อ',
    regRoleLabel: 'สถานะผู้สนใจ',
    regRole1: 'นักศึกษา',
    regRole2: 'ผู้ประกอบการ / เจ้าของธุรกิจ',
    regRole3: 'บุคคลทั่วไปที่สนใจอัปสกิล',
    regIdeaLabel: 'ไอเดียเว็บไซต์ธุรกิจที่อยากสร้าง (ไม่บังคับ)',
    regIdeaPh: 'เช่น เว็บร้านอาหาร, เว็บแนะนำบริการ, หรือ Landing Page สินค้า...',
    regSubmit: 'ส่งข้อมูลสอบถาม',
    regSuccessTitle: 'บันทึกข้อมูลเรียบร้อยแล้ว!',
    regSuccessDesc: 'ขอบคุณที่ให้ความสนใจรายวิชา การพัฒนาเว็บไซต์ทางธุรกิจ ด้วย AI Vibecode',
    closeBtn: 'ปิดหน้าต่าง',
    pmPromptHeading: 'แนวทางการสั่งงานด้วย AI Vibecode:',
    pmFeatHeading: 'องค์ประกอบธุรกิจที่ได้รับ:',
    gotItBtn: 'รับทราบ'
  },

  en: {
    pageTitle: 'Business Website Development with AI Vibecode',
    brandSub: 'Business Website Development',

    /* Utility Bar Labels */
    tplLabel: 'Template:',
    tplModern: 'Modern Tech',
    tplCorporate: 'Corporate',
    tplCreative: 'Creative',
    fontLabel: 'Font Size:',
    fontResetTitle: 'Click to reset to default size (100%)',
    modeDay: 'Day',
    modeNight: 'Night',

    /* Navigation */
    navAbout: 'Overview',
    navOutcomes: 'Outcomes',
    navSyllabus: 'Syllabus',
    navTools: 'AI Tools',
    navProjects: 'Projects',
    navFaq: 'FAQ',
    navCta: 'Register / Inquire',

    /* Hero */
    heroBadge: 'Modern Course • 100% Hands-on Workshop',
    heroTitle: 'Business Website Development<br />with <span class="gradient-text">AI Vibecode</span>',
    heroDesc: 'Turn your business ideas into polished, credible, and live websites faster than ever using <strong>Vibe Coding</strong> — guide, iterate, and ship with AI without coding from scratch.',
    heroCta1: 'Explore Syllabus',
    heroCta2: 'View Projects',
    stat1Title: '6 Modules',
    stat1Desc: 'From idea to live deployment',
    stat2Title: '100% Hands-on',
    stat2Desc: 'Build your own business site',
    stat3Title: '0 Coding Req.',
    stat3Desc: 'Beginner-friendly approach',

    vibeTabCafe: 'Café & Bakery',
    vibeTabAgency: 'Consulting Agency',
    vibeTabProduct: 'Product Launch',
    vibePromptLabel: 'Prompt to AI',
    vibeOutTag: '✓ Production-ready web structure generated in minutes',

    /* About */
    aboutTitle: 'Why Learn <span class="gradient-text">AI Vibecode</span> for Business?',
    aboutSubtitle: 'In an era where AI generates code in seconds, the most valuable skill is no longer memorizing syntax—it is understanding business goals, crafting great user experiences, and directing AI like a pro.',
    aboutC1Title: 'Build in Hours, Not Weeks',
    aboutC1Desc: 'Dramatically speed up rapid prototyping and launch business landing pages in just a few hours.',
    aboutC2Title: 'Business-First Mindset',
    aboutC2Desc: 'Structure pages for marketing impact, brand credibility, and higher customer conversion.',
    aboutC3Title: 'Full Creative Control',
    aboutC3Desc: 'Break free from rigid templates—direct AI to customize colors, typography, layouts, and interactions.',
    aboutC4Title: 'Deploy Live Online',
    aboutC4Desc: 'Learn how to publish your website on free modern hosting platforms and share a live URL immediately.',

    wfTitle: 'The AI Vibecode Workflow',
    wfDesc: 'Practice the real-world workflow used by modern entrepreneurs and builders: analyze customer needs, craft clear prompts, review output, and iterate rapidly until launch.',
    wfStep1: 'Define Business Goals & Target Customers',
    wfStep2: 'Draft Site Structure & Brand Vibe',
    wfStep3: 'Direct AI to Build & Refine HTML / CSS / JS',
    wfStep4: 'Test on Mobile & Deploy Live Online',

    /* Outcomes */
    outTitle: 'What You Will Achieve',
    outSubtitle: 'Practical skills you can immediately apply to your own business or client projects.',
    out1Title: 'Design High-Impact Business Site Structures',
    out1Desc: 'Plan clear Information Architecture for Landing Pages, corporate sites, and product catalogs that convert.',
    out2Title: 'Master Prompt Engineering for Web Creation',
    out2Desc: 'Guide AI Coding Assistants to produce clean, responsive HTML, CSS, and JavaScript aligned with your brand.',
    out3Title: 'Polish UX/UI & Interactive Experiences',
    out3Desc: 'Ensure seamless mobile responsiveness and add interactive features like forms, modals, tabs, and theme switchers.',
    out4Title: 'Debug & Deploy Independently',
    out4Desc: 'Collaborate with AI to troubleshoot issues, integrate business contact tools, and publish your site live.',

    /* Syllabus */
    sylTitle: 'Course Syllabus (6 Modules)',
    sylSubtitle: 'Click any module to view lesson topics and hands-on workshop activities.',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',

    m1Title: 'Business Web Foundations & AI Vibecode Mindset',
    m1l1: 'How websites build brand credibility and drive sales in the digital economy',
    m1l2: 'Understanding Vibe Coding: shifting from "typing code" to "directing AI"',
    m1l3: 'High-level overview of HTML, CSS, and JavaScript without rote memorization',
    m1l4: 'Setting up your AI workspace and browser tools for rapid creation',
    m1w: 'Workshop: Build your first business intro page with AI in 30 minutes',

    m2Title: 'Content Wireframing & Brand Identity',
    m2l1: 'Analyzing target audiences, Unique Selling Propositions (USP), and conversion goals',
    m2l2: 'Anatomy of a high-converting Landing Page (Hero, Benefits, Social Proof, CTA)',
    m2l3: 'Choosing color palettes, readable typography, and Mood & Tone for your industry',
    m2l4: 'Using AI for persuasive marketing copywriting and visual assets',
    m2w: 'Workshop: Create your Business Website Blueprint & brand copy deck',

    m3Title: 'Prompting Techniques & Building with AI Vibecode',
    m3l1: 'Crafting effective web prompts (Role, Context, Style, Sections, Constraints)',
    m3l2: 'Iterative prompting: refining sections step-by-step with precision',
    m3l3: 'Building core business sections: Navbar, Hero, Catalog, Pricing Table, and Footer',
    m3l4: 'Confidently reading and editing text or images directly in HTML files',
    m3w: 'Workshop: Build the first full version of your business homepage (index.html)',

    m4Title: 'Elevating UX/UI, Responsive Design & Interactivity',
    m4l1: 'Testing and perfecting layouts across mobile, tablet, and desktop screens',
    m4l2: 'Adding JavaScript interactivity with AI: tabs, font-size scaler, template switcher, and Day/Night mode',
    m4l3: 'Page speed basics and on-page SEO essentials (Title, Meta Description, Headings)',
    m4l4: 'AI-Assisted Debugging: how to describe issues clearly so AI fixes them fast',
    m4w: 'Workshop: Upgrade your site to 100% mobile-ready with interactive features',

    m5Title: 'Connecting Business & Online Marketing Tools',
    m5l1: 'Integrating customer inquiry forms (Contact Form / Google Forms / Formspree)',
    m5l2: 'Embedding Google Maps and quick-contact buttons (Line OA, Messenger, Phone)',
    m5l3: 'Introduction to visitor tracking (Google Analytics / Meta Pixel)',
    m5l4: 'Essentials of web security, privacy compliance (PDPA basics), and asset licensing',
    m5w: 'Workshop: Connect order/inquiry channels and contact forms to your site',

    m6Title: 'Live Deployment & Final Project Pitching',
    m6l1: 'Understanding domain names and modern static web hosting',
    m6l2: 'Step-by-step free deployment with GitHub Pages / Netlify / Vercel',
    m6l3: 'Pre-launch quality checklist before sharing your website publicly',
    m6l4: 'Final Project Pitching and constructive feedback for real-world growth',
    m6w: 'Final Project: Publish your live business website with a shareable URL',

    /* Tools */
    toolsTitle: 'Tools & Tech Stack',
    toolsSubtitle: 'Beginner-friendly, widely used tools with generous free tiers for modern AI web development.',
    tool1Desc: 'AI assistants that generate and refine website code from natural language prompts.',
    tool2Desc: 'AI tools for generating banners, illustrations, icons, and persuasive business copy.',
    tool3Desc: 'Universal web standards that run fast in any browser with complete flexibility.',
    tool4Desc: 'Free, fast cloud hosting platforms with automatic HTTPS for publishing live sites.',

    /* Projects */
    projTitle: 'Student Project Showcase',
    projSubtitle: 'Examples of real-world business websites you can build in this course. Click to inspect.',
    p1Title: 'Café & Bakery Website',
    p1Desc: 'Showcase signature menus, store ambiance, customer reviews, table booking, and map directions.',
    p2Title: 'Consulting & Agency Site',
    p2Desc: 'Build corporate trust with clear services, pricing packages, case studies, and quote request forms.',
    p3Title: 'Product Launch Landing Page',
    p3Desc: 'A focused single-page Sale Page highlighting product benefits, promotions, reviews, and order CTAs.',
    p4Title: 'Freelancer Portfolio Site',
    p4Desc: 'Personal brand website for designers, photographers, or speakers with work galleries and booking.',
    viewProject: 'View Project Details',

    /* Audience & Evaluation */
    evalSectionTitle: 'Target Audience & Assessment',
    audTitle: 'Who Is This Course For?',
    audSubtitle: 'Designed to be accessible, practical, and focused on real business outcomes.',
    aud1: 'Business, marketing, and digital students interested in building websites with AI',
    aud2: 'SME entrepreneurs, brand owners, and online sellers who want their own website',
    aud3: 'Complete beginners with zero coding background who want to build real sites fast',
    aud4: 'Professionals looking to upskill with AI workflows to save time and reduce costs',
    evalTitle: 'Grading & Evaluation Breakdown (Sample)',
    eval1: '1. In-Class Hands-on Workshops',
    eval2: '2. Website Structure & Brand Blueprint',
    eval3: '3. Final Business Website Project & Deployment',
    eval4: '4. Final Pitching & Class Participation',

    /* FAQ */
    faqTitle: 'Frequently Asked Questions',
    faq1Q: 'I have never written code before. Can I keep up?',
    faq1A: 'Absolutely! This course is built around AI Vibecode, starting from plain language and business goals. You will learn how to prompt, review, and refine websites step-by-step with zero prior programming experience.',
    faq2Q: 'Do I need a high-spec computer or paid software?',
    faq2A: 'Any standard laptop with an internet connection works great. All AI tools and hosting platforms used in the course offer free tiers that are more than enough to complete your projects.',
    faq3Q: 'Will I have a live, working website by the end of the course?',
    faq3A: 'Yes! Every learner completes at least one real business website published online with a live URL ready to share with customers or add to a portfolio.',

    /* CTA & Footer */
    ctaTitle: 'Ready to Turn Your Business Idea Into a Live Website?',
    ctaDesc: 'Start mastering business website creation with AI Vibecode. Reach out for the class schedule, full syllabus, or registration details.',
    metaCode: '<strong>Course Code:</strong> [e.g., BUS-301]',
    metaCredit: '<strong>Credits:</strong> [e.g., 3 (2-2-5)]',
    metaInstructor: '<strong>Instructor:</strong> [Instructor Name / Department]',
    ctaBtn1: 'Register Interest / Contact Instructor',
    ctaBtn2: 'Review Course Syllabus',
    footerBrandTitle: 'Business Website Development with AI Vibecode',
    footerBrandSub: '[Your Faculty / University or Organization Name]',
    copyright: '© 2026 Business Website Development with AI Vibecode • Modular Structure (HTML / CSS / JS)',

    /* Modals */
    regTitle: 'Register Interest / Course Inquiry',
    regDesc: 'Leave your details to request the course syllabus or ask questions (demo web form).',
    regNameLabel: 'Full Name',
    regNamePh: 'e.g., Alex Johnson',
    regEmailLabel: 'Email Address',
    regRoleLabel: 'Your Role',
    regRole1: 'Student',
    regRole2: 'Entrepreneur / Business Owner',
    regRole3: 'General Learner / Upskilling',
    regIdeaLabel: 'Business Website Idea (Optional)',
    regIdeaPh: 'e.g., Café website, consulting page, or product landing page...',
    regSubmit: 'Submit Inquiry',
    regSuccessTitle: 'Submission Received!',
    regSuccessDesc: 'Thank you for your interest in Business Website Development with AI Vibecode.',
    closeBtn: 'Close',
    pmPromptHeading: 'AI Vibecode Prompting Approach:',
    pmFeatHeading: 'Key Business Components Included:',
    gotItBtn: 'Got it'
  }
};

/* Dynamic Simulator Presets (TH & EN) */
const vibePresetImages = {
  cafe: 'images/project-cafe.jpg',
  agency: 'images/project-agency.jpg',
  product: 'images/project-product.jpg'
};

const projectImages = [
  'images/project-cafe.jpg',
  'images/project-agency.jpg',
  'images/project-product.jpg',
  'images/project-portfolio.jpg'
];

const vibePresets = {
  th: {
    cafe: {
      prompt: '"สร้างหน้าเว็บคาเฟ่สไตล์มินิมอล โทนสีอบอุ่น มีเมนูแนะนำ ปุ่มจองโต๊ะผ่าน Line OA และแผนที่ร้าน รองรับมือถือ"',
      title: 'Aroma Craft Café — Specialty Coffee',
      desc: 'เว็บไซต์หน้าร้านครบวงจร พร้อมแคตตาล็อกเมนูเครื่องดื่ม รีวิวลูกค้า และปุ่มแอดไลน์สั่งล่วงหน้า',
      chips: ['Responsive Mobile', 'Menu Showcase', 'Line OA CTA', 'Google Maps']
    },
    agency: {
      prompt: '"ออกแบบเว็บไซต์บริษัทที่ปรึกษาการตลาดดิจิทัล โทนสีน้ำเงินเข้มดูน่าเชื่อถือ มีตารางแพ็กเกจบริการและฟอร์มขอใบเสนอราคา"',
      title: 'Nova Digital Strategy — Business Consulting',
      desc: 'เว็บองค์กรระดับมืออาชีพ แสดงบริการหลัก เคสความสำเร็จลูกค้า และระบบรับข้อมูลเพื่อติดต่อกลับ',
      chips: ['Corporate Identity', 'Service Packages', 'Case Studies', 'Lead Form']
    },
    product: {
      prompt: '"ทำหน้า Landing Page เปิดตัวสินค้าสกินแคร์ออร์แกนิก เน้นจุดเด่นส่วนผสม รีวิวก่อน-หลัง และปุ่มสั่งซื้อด่วน"',
      title: 'Pure Botanica — Organic Glow Serum',
      desc: 'หน้า Sale Page ที่ออกแบบลำดับการเล่าเรื่องเพื่อเพิ่มอัตราการตัดสินใจซื้อ พร้อมส่วนคำถามที่พบบ่อย',
      chips: ['High Conversion', 'Product Highlights', 'Customer Reviews', 'Quick Order']
    }
  },
  en: {
    cafe: {
      prompt: '"Create a minimalist café website with warm tones, a featured menu grid, a Line OA table booking button, and Google Maps—fully mobile responsive."',
      title: 'Aroma Craft Café — Specialty Coffee',
      desc: 'Complete storefront site with signature drink catalog, customer reviews, and instant pre-order CTA.',
      chips: ['Responsive Mobile', 'Menu Showcase', 'Line OA CTA', 'Google Maps']
    },
    agency: {
      prompt: '"Design a digital marketing consulting website in trustworthy navy blue, featuring service pricing tiers, case studies, and a quote request form."',
      title: 'Nova Digital Strategy — Business Consulting',
      desc: 'Professional corporate presence highlighting core services, client wins, and lead capture.',
      chips: ['Corporate Identity', 'Service Packages', 'Case Studies', 'Lead Form']
    },
    product: {
      prompt: '"Build a high-converting product launch landing page for an organic skincare serum with ingredient highlights, reviews, and a quick-order CTA."',
      title: 'Pure Botanica — Organic Glow Serum',
      desc: 'Story-driven Sale Page structured to maximize conversions with clear benefits and FAQ.',
      chips: ['High Conversion', 'Product Highlights', 'Customer Reviews', 'Quick Order']
    }
  }
};

/* Dynamic Project Details Modal Data (TH & EN) */
const projectDetails = {
  th: [
    {
      category: 'F&B / Local Business',
      title: 'เว็บไซต์ร้านคาเฟ่ & เบเกอรี่',
      desc: 'เหมาะสำหรับธุรกิจร้านอาหาร คาเฟ่ และหน้าร้านที่ต้องการให้ลูกค้าค้นหาเจอบน Google ดูเมนูก่อนมาร้าน และติดต่อจองโต๊ะได้สะดวก',
      prompt: 'กำหนดโทนสีอบอุ่น เน้นภาพเมนูเด่น สร้างส่วนหมวดหมู่เครื่องดื่ม/เบเกอรี่ เพิ่มเวลาเปิด-ปิดร้าน แผนที่ Google Maps และปุ่มเพิ่มเพื่อน Line OA',
      features: [
        'หน้า Hero แสดงบรรยากาศร้านและปุ่มดูเมนูทันที',
        'ส่วนแนะนำเมนูซิกเนเจอร์พร้อมราคาและคำอธิบาย',
        'ช่องทางติดต่อ แผนที่นำทาง และปุ่มสั่งล่วงหน้า'
      ]
    },
    {
      category: 'B2B / Service',
      title: 'เว็บไซต์เอเจนซี่ & ที่ปรึกษาธุรกิจ',
      desc: 'เหมาะสำหรับบริษัทผู้ให้บริการ คลินิก สถาบันสอนพิเศษ หรือทีมที่ปรึกษาที่ต้องการสร้างความน่าเชื่อถือและเก็บรายชื่อลูกค้าเป้าหมาย (Leads)',
      prompt: 'ออกแบบสไตล์โมเดิร์น เรียบหรู มีส่วนแสดงจุดแข็งองค์กร ตารางเปรียบเทียบแพ็กเกจบริการ ผลงานที่ผ่านมา และฟอร์มขอใบเสนอราคา',
      features: [
        'โครงสร้างนำเสนอบริการที่ชัดเจน เข้าใจง่าย',
        'ตารางเปรียบเทียบแพ็กเกจราคาเพื่อช่วยตัดสินใจ',
        'ฟอร์มสอบถาม/ขอใบเสนอราคาพร้อมช่องทางติดต่อด่วน'
      ]
    },
    {
      category: 'E-Commerce / Launch',
      title: 'Landing Page เปิดตัวสินค้า (Sale Page)',
      desc: 'เหมาะสำหรับเจ้าของแบรนด์และนักการตลาดที่ยิงโฆษณาออนไลน์ ต้องการหน้าเว็บที่ปิดการขายได้รวดเร็วบนหน้าจอมือถือ',
      prompt: 'สร้าง Sale Page แบบหน้าเดียว เรียงลำดับจากปัญหาลูกค้า -> ทางออกด้วยสินค้า -> รีวิวผู้ใช้จริง -> โปรโมชัน -> ปุ่มสั่งซื้อและ FAQ',
      features: [
        'ลำดับเนื้อหาแบบเน้น Conversion ปิดการขาย',
        'การ์ดโปรโมชันและการรับประกันความพึงพอใจ',
        'ส่วนคำถามที่พบบ่อยช่วยลดข้อกังวลก่อนสั่งซื้อ'
      ]
    },
    {
      category: 'Personal Brand',
      title: 'พอร์ตโฟลิโอรับงานฟรีแลนซ์',
      desc: 'เหมาะสำหรับนักออกแบบ ช่างภาพ โปรแกรมเมอร์ วิทยากร หรือผู้สร้างคอนเทนต์ที่ต้องการรวบรวมผลงานอย่างเป็นมืออาชีพ',
      prompt: 'ออกแบบเว็บพอร์ตโฟลิโอสไตล์ครีเอทีฟ มีส่วนแนะนำตัว ทักษะ แกลเลอรีผลงานแบบคลิกดูรายละเอียดได้ และปุ่มติดต่องาน',
      features: [
        'ส่วนแนะนำตัวและจุดเด่นเฉพาะทาง (Personal Positioning)',
        'แกลเลอรีผลงานที่เปิดดูรายละเอียดผ่าน Modal ได้',
        'ลิงก์โซเชียลมีเดียและแบบฟอร์มติดต่องาน'
      ]
    }
  ],
  en: [
    {
      category: 'F&B / Local Business',
      title: 'Café & Bakery Website',
      desc: 'Ideal for restaurants, cafés, and local shops that want customers to discover them on Google, browse menus, and reserve tables easily.',
      prompt: 'Use warm cozy tones, highlight signature menu items, add drink/bakery categories, opening hours, Google Maps embed, and a Line OA booking button.',
      features: [
        'Inviting Hero section with immediate menu access',
        'Signature menu showcase with pricing and descriptions',
        'Store hours, map directions, and pre-order contact CTA'
      ]
    },
    {
      category: 'B2B / Service',
      title: 'Consulting & Agency Website',
      desc: 'Ideal for service agencies, clinics, academies, or consultants aiming to build strong credibility and capture qualified leads.',
      prompt: 'Design a sleek corporate layout featuring value propositions, service package comparison tables, past case studies, and a quote inquiry form.',
      features: [
        'Clear service positioning and trust indicators',
        'Comparison pricing table to simplify decision-making',
        'Lead capture form and direct consultation CTAs'
      ]
    },
    {
      category: 'E-Commerce / Launch',
      title: 'Product Launch Landing Page',
      desc: 'Built for brand owners and marketers running digital ads who need a mobile-first single-page site designed to convert visitors into buyers.',
      prompt: 'Create a single-page Sale Page flowing from Customer Pain Point -> Product Solution -> Social Proof -> Limited Offer -> Order CTA & FAQ.',
      features: [
        'Conversion-focused storytelling sequence',
        'Promotion cards and satisfaction guarantee badges',
        'FAQ section to address buyer objections'
      ]
    },
    {
      category: 'Personal Brand',
      title: 'Freelancer Portfolio Website',
      desc: 'Tailored for designers, photographers, developers, or speakers who need a polished online home to showcase work and book clients.',
      prompt: 'Build a creative portfolio with a personal bio, skills overview, clickable project gallery modals, and a client booking section.',
      features: [
        'Clear personal positioning and expertise summary',
        'Interactive project gallery with detail modals',
        'Social links and direct work inquiry form'
      ]
    }
  ]
};

/* =========================================
   2. App State (Template, Font Size, Theme, Language)
   ========================================= */
const FONT_SCALES = [90, 100, 112, 125]; // Percentages
let currentLang = localStorage.getItem('vibecode-lang') || 'th';
let currentTheme = localStorage.getItem('vibecode-theme') || 'dark';
let currentTemplate = localStorage.getItem('vibecode-template') || 'modern-tech';
let currentFontIndex = Number(localStorage.getItem('vibecode-font-idx'));
if (Number.isNaN(currentFontIndex) || currentFontIndex < 0 || currentFontIndex >= FONT_SCALES.length) {
  currentFontIndex = 1; // Default 100%
}

let currentPreset = 'cafe';
let allExpanded = false;

const htmlEl = document.documentElement;

/* Theme Switcher (Day / Night) */
function applyTheme(theme) {
  currentTheme = theme;
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('vibecode-theme', theme);
  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeBtn === theme);
  });
}

/* Template Switcher (Modern Tech / Corporate / Creative) */
function applyTemplate(template) {
  currentTemplate = template;
  htmlEl.setAttribute('data-template', template);
  localStorage.setItem('vibecode-template', template);
  document.querySelectorAll('[data-template-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.templateBtn === template);
  });
  requestAnimationFrame(recalcOpenAccordions);
}

/* Font Size Scaler (90% / 100% / 112% / 125%) */
function applyFontSize(index) {
  currentFontIndex = Math.max(0, Math.min(FONT_SCALES.length - 1, index));
  const pct = FONT_SCALES[currentFontIndex];
  htmlEl.style.fontSize = `${(16 * pct) / 100}px`;
  localStorage.setItem('vibecode-font-idx', String(currentFontIndex));

  const indicator = document.getElementById('fontIndicator');
  const decBtn = document.getElementById('fontDecBtn');
  const incBtn = document.getElementById('fontIncBtn');

  if (indicator) indicator.textContent = `${pct}%`;
  if (decBtn) decBtn.disabled = currentFontIndex === 0;
  if (incBtn) incBtn.disabled = currentFontIndex === FONT_SCALES.length - 1;

  // Recalculate open accordions after font size changes
  setTimeout(recalcOpenAccordions, 220);
}

function adjustFontSize(delta) {
  applyFontSize(currentFontIndex + delta);
}

function resetFontSize() {
  applyFontSize(1);
}

/* Simulator Render */
function renderVibeSimulator() {
  const data = vibePresets[currentLang][currentPreset];
  const imgEl = document.getElementById('vibeOutImg');
  if (imgEl) {
    imgEl.src = vibePresetImages[currentPreset];
    imgEl.alt = data.title;
  }
  document.getElementById('vibePromptText').textContent = data.prompt;
  document.getElementById('vibeOutTitle').textContent = data.title;
  document.getElementById('vibeOutDesc').textContent = data.desc;
  document.getElementById('vibeOutChips').innerHTML = data.chips.map(c => `<span>${c}</span>`).join('');
}

function recalcOpenAccordions() {
  document.querySelectorAll('.accordion-item.open .accordion-body').forEach(body => {
    body.style.maxHeight = body.scrollHeight + 'px';
  });
}

/* Language Switcher (TH / EN) */
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('vibecode-lang', lang);
  htmlEl.setAttribute('lang', lang);

  const dict = translations[lang];
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.langBtn === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
  });

  document.getElementById('toggleAllSyllabus').textContent = allExpanded ? dict.collapseAll : dict.expandAll;
  renderVibeSimulator();
  requestAnimationFrame(recalcOpenAccordions);
}

/* =========================================
   3. Mobile Navigation Menu
   ========================================= */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

/* =========================================
   4. Hero Interactive Vibecode Simulator Tabs
   ========================================= */
document.querySelectorAll('.vibe-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.vibe-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentPreset = tab.dataset.preset;
    renderVibeSimulator();
  });
});

/* =========================================
   5. Accordion (Syllabus & FAQ)
   ========================================= */
function setAccordionState(item, isOpen) {
  const header = item.querySelector('.accordion-header');
  const body = item.querySelector('.accordion-body');
  item.classList.toggle('open', isOpen);
  header.setAttribute('aria-expanded', String(isOpen));
  body.style.maxHeight = isOpen ? body.scrollHeight + 'px' : '0px';
}

document.querySelectorAll('.accordion-item').forEach(item => {
  const header = item.querySelector('.accordion-header');
  header.addEventListener('click', () => {
    const isOpen = !item.classList.contains('open');
    setAccordionState(item, isOpen);
  });
});

document.getElementById('toggleAllSyllabus').addEventListener('click', () => {
  allExpanded = !allExpanded;
  document.querySelectorAll('#syllabusAccordion .accordion-item').forEach(item => {
    setAccordionState(item, allExpanded);
  });
  const dict = translations[currentLang];
  document.getElementById('toggleAllSyllabus').textContent = allExpanded ? dict.collapseAll : dict.expandAll;
});

window.addEventListener('resize', recalcOpenAccordions);

/* =========================================
   6. Modals (Registration & Project Showcase)
   ========================================= */
function openRegisterModal() {
  document.getElementById('registerFormWrap').style.display = 'block';
  document.getElementById('registerSuccess').classList.remove('show');
  document.getElementById('inquiryForm').reset();
  document.getElementById('registerModal').classList.add('open');
}

function openProjectModal(index) {
  const p = projectDetails[currentLang][index];
  const pmImg = document.getElementById('pmImg');
  if (pmImg) {
    pmImg.src = projectImages[index];
    pmImg.alt = p.title;
  }
  document.getElementById('pmCategory').textContent = p.category;
  document.getElementById('projectModalTitle').textContent = p.title;
  document.getElementById('pmDesc').textContent = p.desc;
  document.getElementById('pmPrompt').textContent = p.prompt;
  document.getElementById('pmFeatures').innerHTML = p.features.map(f => `<li>${f}</li>`).join('');
  document.getElementById('projectModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
  }
});

document.getElementById('inquiryForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('registerFormWrap').style.display = 'none';
  document.getElementById('registerSuccess').classList.add('show');
});

/* =========================================
   7. Scroll Reveal & Active Nav Highlight
   ========================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

/* =========================================
   8. Initialize Preferences on Load
   ========================================= */
applyTemplate(currentTemplate);
applyTheme(currentTheme);
applyFontSize(currentFontIndex);
setLanguage(currentLang);
