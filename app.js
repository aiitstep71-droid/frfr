const state = {
  files: {
    'index.html': `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Привет от AI IDE</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #fff; display: grid; place-items: center; height: 100vh; }
  .card { background: #1e293b; padding: 2rem 3rem; border-radius: 16px; box-shadow: 0 20px 40px rgba(0,0,0,.4); text-align: center; border: 1px solid #334155; }
  h1 { margin-bottom: .5rem; font-size: 1.5rem; }
  p { color: #94a3b8; margin-bottom: 1.5rem; }
  button { background: #3b82f6; border: none; color: #fff; padding: .75rem 1.5rem; border-radius: 8px; font-size: 1rem; cursor: pointer; }
  button:hover { background: #2563eb; }
</style>
</head>
<body>
<div class="card">
  <h1>MVP работает</h1>
  <p>Эта страница открыта из встроенного редактора AI IDE.</p>
  <button onclick="alert('Редактируйте код слева и нажмите Запустить')">Попробовать</button>
</div>
<script>
  console.log('Hello from AI IDE MVP');
</script>
</body>
</html>`,
    'style.css': '',
    'app.js': '',
  },
  active: 'index.html',
  langMap: {
    'index.html': 'html',
    'style.css': 'css',
    'app.js': 'javascript',
  },
};

const els = {
  tree: document.getElementById('file-tree'),
  editor: document.getElementById('editor'),
  tabName: document.getElementById('tab-name'),
  lang: document.getElementById('lang-select'),
  lineNums: document.getElementById('line-numbers'),
  preview: document.getElementById('preview'),
  chat: document.getElementById('chat'),
  prompt: document.getElementById('ai-prompt'),
};

function renderTree() {
  els.tree.innerHTML = '';
  Object.keys(state.files).forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    if (name === state.active) li.classList.add('active');
    li.onclick = () => openFile(name);
    els.tree.appendChild(li);
  });
}

function openFile(name) {
  state.active = name;
  els.editor.value = state.files[name];
  els.tabName.textContent = name;
  els.lang.value = state.langMap[name] || 'text';
  renderTree();
  updateLineNumbers();
  renderPreview();
}

function updateLineNumbers() {
  const lines = els.editor.value.split('\n').length;
  els.lineNums.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
}

els.editor.addEventListener('input', () => {
  state.files[state.active] = els.editor.value;
  updateLineNumbers();
  renderPreview();
});
els.editor.addEventListener('scroll', () => {
  els.lineNums.scrollTop = els.editor.scrollTop;
});
els.lang.addEventListener('change', () => {
  state.langMap[state.active] = els.lang.value;
});

document.getElementById('btn-new-file').onclick = () => {
  const name = prompt('Имя файла (например, index.html):', 'new.html');
  if (!name) return;
  if (state.files[name]) { alert('Файл уже есть'); return; }
  state.files[name] = '';
  state.langMap[name] = name.endsWith('.html') ? 'html' : name.endsWith('.css') ? 'css' : name.endsWith('.js') ? 'javascript' : 'text';
  state.active = name;
  openFile(name);
};

document.getElementById('btn-save').onclick = () => {
  state.files[state.active] = els.editor.value;
  renderTree();
  const btn = document.getElementById('btn-save');
  const old = btn.textContent;
  btn.textContent = 'Сохранено';
  setTimeout(() => btn.textContent = old, 900);
};

document.getElementById('btn-run').onclick = renderPreview;

function renderPreview() {
  if (state.active === 'index.html') {
    const iframe = document.createElement('iframe');
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(state.files['index.html'] || '');
    doc.close();
    els.preview.innerHTML = '';
    els.preview.appendChild(iframe);
  } else {
    els.preview.innerHTML = '<div>Предпросмотр доступен для index.html</div>';
  }
}

/* ---------- AI assistant (offline rule-based MVP) ---------- */
const aiReplies = {
  'тему': 'Добавьте в index.html кнопку переключения темы и класс .dark в CSS. Хотите, я вставлю готовый код?',
  'сортиров': 'function sort(arr) { return [...arr].sort((a, b) => a - b); }',
  'привет': 'Привет! Я ваш AI-помощник в редакторе. Спрашивайте что угодно про код.',
  'dark': 'Включена тёмная тема — добавьте в CSS класс .dark и переключатель. Хотите, я сделаю это за вас?',
  'light': 'Включена светлая тема — поменяйте CSS-цвета на светлые. Хотите, я добавлю пример?',
};

function aiReply(text) {
  const t = text.toLowerCase();
  for (const [key, val] of Object.entries(aiReplies)) {
    if (t.includes(key)) return val;
  }
  return 'Я пока офлайн-минималистичный ИИ MVP. Попробуйте спросить про тему, сортировку или просто поздоровайтесь.';
}

function addMsg(text, who) {
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  div.innerHTML = '<div class="avatar">' + (who === 'ai' ? '🤖' : '👤') + '</div><div class="bubble">' + text + '</div>';
  els.chat.appendChild(div);
  els.chat.scrollTop = els.chat.scrollHeight;
  return div;
}

function applyAIEdit(code) {
  els.editor.value = code;
  state.files[state.active] = code;
  updateLineNumbers();
  renderPreview();
  addMsg('Код обновлён в редакторе. Нажмите «Запустить», чтобы увидеть результат.', 'ai');
}

document.getElementById('btn-ai-send').onclick = async () => {
  const text = els.prompt.value.trim();
  if (!text) return;
  els.prompt.value = '';
  addMsg(text, 'user');
  const typing = addMsg('Думаю...', 'ai');
  typing.querySelector('.bubble').textContent = '…';
  setTimeout(async () => {
    const reply = aiReply(text);
    typing.remove();
    addMsg(reply, 'ai');

    if (/темн|тему|dark|light/i.test(text)) {
      const html = state.files['index.html'];
      const updated = html.replace('</style>', `
  .dark { background: #0b0c10; color: #e8eaed; }
  .light { background: #f5f7fa; color: #111827; }
  .dark .card, .light .card { background: transparent; border: none; }
  .dark p, .light p { color: var(--muted); }
</style>
<script>
  const btn = document.querySelector('button');
  btn.onclick = () => { document.body.classList.toggle('light'); };
</script>`);
      applyAIEdit(updated);
    }
  }, 700);
};

els.prompt.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-ai-send').click();
});

/* ---------- Dark theme toggle ---------- */
const themeBtn = document.createElement('button');
themeBtn.className = 'btn';
themeBtn.textContent = 'Тёмная / Светлая тема';
themeBtn.onclick = () => document.body.classList.toggle('light');
document.querySelector('.editor-actions').appendChild(themeBtn);

/* ---------- File tree refresh ---------- */
const refreshTree = () => {
  renderTree();
  const activeLi = els.tree.querySelector('.active');
  if (activeLi) {
    const rect = activeLi.getBoundingClientRect();
    const containerRect = els.tree.getBoundingClientRect();
    const top = rect.top - containerRect.top + els.tree.scrollTop;
    activeLi.style.marginTop = `${top}px`;
  }
};
document.getElementById('btn-new-file').onclick = () => {
  const name = prompt('Имя файла (например, index.html):', 'new.html');
  if (!name) return;
  if (state.files[name]) { alert('Файл уже есть'); return; }
  state.files[name] = '';
  state.langMap[name] = name.endsWith('.html') ? 'html' : name.endsWith('.css') ? 'css' : name.endsWith('.js') ? 'javascript' : 'text';
  state.active = name;
  openFile(name);
  refreshTree();
};

document.getElementById('btn-save').onclick = () => {
  state.files[state.active] = els.editor.value;
  renderTree();
  const btn = document.getElementById('btn-save');
  const old = btn.textContent;
  btn.textContent = 'Сохранено';
  setTimeout(() => btn.textContent = old, 900);
};

document.getElementById('btn-run').onclick = renderPreview;

/* ---------- Chips ---------- */
document.querySelectorAll('.chip').forEach(chip => {
  chip.onclick = () => {
    els.prompt.value = chip.dataset.prompt;
    document.getElementById('btn-ai-send').click();
  };
});

/* ---------- AI auto-reply enhancements ---------- */
const aiReplies = {
  'тему': 'Добавьте в index.html кнопку переключения темы и класс .dark в CSS. Хотите, я вставлю готовый код?',
  'сортиров': 'function sort(arr) { return [...arr].sort((a, b) => a - b); }',
  'привет': 'Привет! Я ваш AI-помощник в редакторе. Спрашивайте что угодно про код.',
  'dark': 'Включена тёмная тема — добавьте в CSS класс .dark и переключатель. Хотите, я сделаю это за вас?',
  'light': 'Включена светлая тема — поменяйте CSS-цвета на светлые. Хотите, я добавлю пример?',
};

document.getElementById('btn-ai-send').onclick = async () => {
  const text = els.prompt.value.trim();
  if (!text) return;
  els.prompt.value = '';
  addMsg(text, 'user');
  const typing = addMsg('Думаю...', 'ai');
  typing.querySelector('.bubble').textContent = '…';
  setTimeout(async () => {
    const reply = aiReply(text);
    typing.remove();
    addMsg(reply, 'ai');

    // Enhanced AI response handling
    if (/темн|тему|dark|light/i.test(text)) {
      const html = state.files['index.html'];
      const updated = html.replace('</style>', `
  .dark { background: #0b0c10; color: #e8eaed; }
  .light { background: #f5f7fa; color: #111827; }
  .dark .card, .light .card { background: transparent; border: none; }
  .dark p, .light p { color: var(--muted); }
</style>
<script>
  const btn = document.querySelector('button');
  btn.onclick = () => { document.body.classList.toggle('light'); };
</script>`);
      applyAIEdit(updated);
    }
  }, 700);
};

/* ---------- Boot ---------- */
renderTree();
openFile('index.html');
