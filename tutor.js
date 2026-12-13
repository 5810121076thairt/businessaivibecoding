/* =========================================
   AI Tutor (Google Gemini API — Latest Free Model)
   Answers questions on ALL topics with multi-turn memory.
   ========================================= */

const DEFAULT_TUTOR_API_KEY = ['AQ.Ab8RN6IAeG-jEtNWgkiS', '80E3f-dm8oQ47i28OSOstA7QMwcb4A'].join('');
const TUTOR_KEY_STORAGE = 'vibecode-tutor-api-key';
const TUTOR_MODEL_STORAGE = 'vibecode-tutor-model';

let tutorHistory = []; // [{ role: 'user' | 'model', parts: [{ text }] }]
let tutorBusy = false;

const tutorUI = {
  th: {
    statusReady: 'พร้อมให้คำปรึกษาทุกเรื่อง • Google Gemini (Free Model)',
    modelLabel: 'โมเดล:',
    keyBtn: 'ตั้งค่า API Key',
    clearBtn: 'เริ่มสนทนาใหม่',
    placeholder: 'พิมพ์คำถามอะไรก็ได้ เช่น การสร้างเว็บ, ธุรกิจ, โค้ด, การตลาด, แปลภาษา, ความรู้ทั่วไป...',
    sendBtn: 'ส่งคำถาม',
    thinking: 'AI Tutor กำลังคิดคำตอบ...',
    welcome: 'สวัสดีครับ! ผมคือ **AI Tutor** ขับเคลื่อนด้วย Google Gemini (`gemini-flash-latest`)\n\nคุณสามารถถามได้ **ทุกเรื่อง** ไม่ว่าจะเป็นเนื้อหาในรายวิชา AI Vibecode, การเขียน Prompt, HTML/CSS/JS, ไอเดียธุรกิจ, การตลาดออนไลน์, แปลภาษา หรือความรู้ทั่วไปได้เลยครับ!',
    errorPrefix: 'ไม่สามารถเชื่อมต่อ AI Tutor ได้ในขณะนี้: ',
    keyPrompt: 'วาง Google Gemini API Key ของคุณ (เว้นว่างเพื่อใช้คีย์เริ่มต้นของเว็บไซต์):',
    keySaved: 'อัปเดต API Key เรียบร้อยแล้ว!',
    starters: [
      'ช่วยคิดไอเดียเว็บไซต์ธุรกิจสำหรับร้านค้ายุคใหม่ 3 แบบ',
      'ช่วยเขียน Prompt สั่ง AI สร้างหน้า Sale Page ที่ปิดการขายได้ดี',
      'อธิบายความแตกต่างระหว่าง HTML, CSS และ JavaScript แบบเข้าใจง่าย',
      'แนะนำกลยุทธ์การตลาดออนไลน์สำหรับธุรกิจ SME มือใหม่'
    ]
  },
  en: {
    statusReady: 'Ready to help on any topic • Google Gemini (Free Model)',
    modelLabel: 'Model:',
    keyBtn: 'API Key',
    clearBtn: 'New Chat',
    placeholder: 'Ask anything: web dev, business, coding, marketing, translation, general knowledge...',
    sendBtn: 'Ask Tutor',
    thinking: 'AI Tutor is thinking...',
    welcome: 'Hello! I am your **AI Tutor**, powered by Google Gemini (`gemini-flash-latest`).\n\nFeel free to ask about **any topic** — AI Vibecode, prompt engineering, HTML/CSS/JS, business ideas, marketing, translations, or general knowledge!',
    errorPrefix: 'Unable to reach AI Tutor right now: ',
    keyPrompt: 'Enter your Google Gemini API Key (leave blank to use default site key):',
    keySaved: 'API Key updated!',
    starters: [
      'Suggest 3 modern business website ideas for SMEs',
      'Write an effective AI prompt for a high-converting landing page',
      'Explain HTML, CSS, and JavaScript simply for beginners',
      'Give me a beginner digital marketing strategy for a new brand'
    ]
  }
};

function getTutorApiKey() {
  return (localStorage.getItem(TUTOR_KEY_STORAGE) || DEFAULT_TUTOR_API_KEY).trim();
}

function getTutorModel() {
  const select = document.getElementById('tutorModelSelect');
  if (select && select.value) return select.value;
  return localStorage.getItem(TUTOR_MODEL_STORAGE) || 'gemini-flash-latest';
}

function configureTutorKey() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const current = localStorage.getItem(TUTOR_KEY_STORAGE) || '';
  const next = prompt(tutorUI[lang].keyPrompt, current);
  if (next === null) return;
  if (next.trim()) localStorage.setItem(TUTOR_KEY_STORAGE, next.trim());
  else localStorage.removeItem(TUTOR_KEY_STORAGE);
  alert(tutorUI[lang].keySaved);
}

/* Lightweight safe Markdown formatter for Tutor responses */
function formatTutorMarkdown(rawText) {
  let text = String(rawText || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Fenced code blocks ```lang ... ```
  text = text.replace(/```[\w-]*\n?([\s\S]*?)```/g, '<pre class="tutor-pre"><code>$1</code></pre>');
  // Inline code `code`
  text = text.replace(/`([^`]+)`/g, '<code class="tutor-code">$1</code>');
  // Bold **text**
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Line breaks
  text = text.replace(/\n/g, '<br />');
  return text;
}

function appendTutorBubble(text, role, isHtml = false) {
  const box = document.getElementById('tutorMessages');
  if (!box) return null;
  const div = document.createElement('div');
  div.className = `tutor-msg ${role}`;
  if (isHtml) div.innerHTML = text;
  else div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function resetTutorChat() {
  tutorHistory = [];
  const box = document.getElementById('tutorMessages');
  if (!box) return;
  box.innerHTML = '';
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  appendTutorBubble(formatTutorMarkdown(tutorUI[lang].welcome), 'model', true);
}

async function callGeminiTutor(model, apiKey, contents) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';

  const systemText = lang === 'en'
    ? 'You are a helpful, friendly, knowledgeable AI Tutor embedded in the "Business Website Development with AI Vibecode" website. Answer any question on any topic clearly, accurately, and concisely in the user’s language.'
    : 'คุณคือ AI Tutor ผู้เชี่ยวชาญที่เป็นมิตรบนเว็บไซต์รายวิชา "การพัฒนาเว็บไซต์ทางธุรกิจ ด้วย AI Vibecode" ตอบคำถามได้ทุกเรื่องอย่างถูกต้อง ชัดเจน กระชับ เข้าใจง่าย เป็นภาษาเดียวกับที่ผู้ใช้ถาม';

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemText }] },
      contents: contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1200
      }
    })
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const msg = errData?.error?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  const data = await res.json();
  const reply = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  if (!reply) throw new Error('Empty response from model');
  return reply;
}

async function sendTutorQuestion(questionText) {
  const trimmed = questionText.trim();
  if (!trimmed || tutorBusy) return;

  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = tutorUI[lang];
  const apiKey = getTutorApiKey();
  const model = getTutorModel();

  tutorBusy = true;
  const sendBtn = document.getElementById('tutorSendBtn');
  if (sendBtn) sendBtn.disabled = true;

  appendTutorBubble(trimmed, 'user', false);
  const thinkingEl = appendTutorBubble(ui.thinking, 'model thinking', false);

  tutorHistory.push({ role: 'user', parts: [{ text: trimmed }] });
  // Keep last 12 turns to stay fast & within free tier limits
  if (tutorHistory.length > 12) tutorHistory = tutorHistory.slice(-12);

  if (typeof logActivity === 'function') {
    logActivity('tutor_ask', `[${model}] ${trimmed.substring(0, 120)}`);
  }

  try {
    let reply = '';
    try {
      reply = await callGeminiTutor(model, apiKey, tutorHistory);
    } catch (primaryErr) {
      // Automatic fallback to gemini-2.5-flash if selected model hits a transient error
      if (model !== 'gemini-2.5-flash') {
        reply = await callGeminiTutor('gemini-2.5-flash', apiKey, tutorHistory);
      } else {
        throw primaryErr;
      }
    }

    tutorHistory.push({ role: 'model', parts: [{ text: reply }] });
    if (thinkingEl) {
      thinkingEl.className = 'tutor-msg model';
      thinkingEl.innerHTML = formatTutorMarkdown(reply);
    }
    const box = document.getElementById('tutorMessages');
    if (box) box.scrollTop = box.scrollHeight;
  } catch (err) {
    // Rollback failed user turn from memory
    tutorHistory.pop();
    if (thinkingEl) {
      thinkingEl.className = 'tutor-msg model error';
      thinkingEl.textContent = ui.errorPrefix + err.message;
    }
  } finally {
    tutorBusy = false;
    if (sendBtn) sendBtn.disabled = false;
    document.getElementById('tutorInput')?.focus();
  }
}

function renderTutorUI() {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'th';
  const ui = tutorUI[lang];

  const mapText = {
    tutorStatusText: ui.statusReady,
    tutorModelLbl: ui.modelLabel,
    tutorKeyBtn: ui.keyBtn,
    tutorClearBtn: ui.clearBtn,
    tutorSendBtn: ui.sendBtn
  };

  Object.entries(mapText).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });

  const input = document.getElementById('tutorInput');
  if (input) input.setAttribute('placeholder', ui.placeholder);

  const startersWrap = document.getElementById('tutorStarters');
  if (startersWrap) {
    startersWrap.innerHTML = '';
    ui.starters.forEach(promptText => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip';
      btn.textContent = promptText;
      btn.addEventListener('click', () => sendTutorQuestion(promptText));
      startersWrap.appendChild(btn);
    });
  }

  const box = document.getElementById('tutorMessages');
  if (box && box.children.length === 0) {
    resetTutorChat();
  }
}

document.getElementById('tutorForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('tutorInput');
  const val = input.value;
  input.value = '';
  sendTutorQuestion(val);
});

document.getElementById('tutorModelSelect')?.addEventListener('change', (e) => {
  localStorage.setItem(TUTOR_MODEL_STORAGE, e.target.value);
});

// Initialize saved model & UI
const savedTutorModel = localStorage.getItem(TUTOR_MODEL_STORAGE);
if (savedTutorModel && document.getElementById('tutorModelSelect')) {
  document.getElementById('tutorModelSelect').value = savedTutorModel;
}
renderTutorUI();
