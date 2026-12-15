'use strict';

(() => {
const starterHtml = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Привет от AI IDE</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f172a; color: #fff; font-family: system-ui, sans-serif; }
  .card { max-width: 480px; text-align: center; padding: 32px; background: #1e293b; border-radius: 16px; border: 1px solid #334155; }
</style>
</head>
<body><div class="card"><h1>MVP работает</h1><p>Редактируйте код и нажмите «Запустить».</p></div></body>
</html>`;

const defaultState = {
  files: { 'index.html': starterHtml, 'style.css': '', 'app.js': '' },
  active: 'index.html',
  langMap: { 'index.html': 'html', 'style.css': 'css', 'app.js': 'javascript' }
};

const templates = {
  landing: {
    title: 'HTML-карточка / лендинг',
    keywords: ['карточка', 'лендинг', 'landing', 'главная страница', 'красивая страница'],
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Новый продукт</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: linear-gradient(135deg, #0f172a, #312e81); color: #fff; }
    .card { width: min(90%, 560px); padding: 40px; text-align: center; border: 1px solid #ffffff30; border-radius: 24px; background: #ffffff12; box-shadow: 0 24px 60px #0005; }
    h1 { margin-top: 0; font-size: clamp(2rem, 8vw, 3.5rem); }
    p { color: #e2e8f0; line-height: 1.6; }
    a { display: inline-block; margin-top: 16px; padding: 12px 24px; border-radius: 999px; background: #fbbf24; color: #1e293b; font-weight: 700; text-decoration: none; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Создавайте быстрее</h1>
    <p>Современный лендинг, готовый к редактированию и публикации.</p>
    <a href="#start">Начать проект</a>
  </main>
</body>
</html>`
  },
  clicks: {
    title: 'Интерактивный счётчик кликов',
    keywords: ['счетчик кликов', 'счётчик кликов', 'клики', 'clicks'],
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Счётчик кликов</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef2ff; font-family: system-ui, sans-serif; }
    .panel { display: grid; gap: 16px; justify-items: center; padding: 32px; border-radius: 18px; background: #fff; box-shadow: 0 12px 32px #312e8122; }
    output { font-size: 52px; font-weight: 700; color: #4f46e5; }
    button { padding: 12px 20px; border: 0; border-radius: 8px; background: #4f46e5; color: #fff; cursor: pointer; }
  </style>
</head>
<body>
  <section class="panel">
    <h1>Счётчик кликов</h1>
    <output id="count">0</output>
    <button id="click-button" type="button">Нажать</button>
  </section>
  <script>
    let clicks = 0;
    const output = document.querySelector('#count');
    document.querySelector('#click-button').addEventListener('click', () => {
      clicks += 1;
      output.value = String(clicks);
    });
  <\/script>
</body>
</html>`
  },
  syntax: {
    title: 'Мини-редактор с подсветкой',
    keywords: ['подсветк', 'синтаксис', 'мини-редактор', 'редактор кода', 'syntax'],
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Мини-редактор</title>
  <style>
    body { margin: 0; padding: 24px; background: #0f172a; color: #e2e8f0; font-family: system-ui, sans-serif; }
    .editor { max-width: 720px; margin: auto; border: 1px solid #334155; border-radius: 12px; overflow: hidden; }
    textarea, pre { width: 100%; min-height: 240px; margin: 0; padding: 16px; border: 0; font: 14px/1.6 monospace; }
    textarea { display: block; resize: vertical; background: #111827; color: #e2e8f0; outline: none; }
    pre { background: #020617; white-space: pre-wrap; }
    .keyword { color: #f472b6; } .string { color: #86efac; }
  </style>
</head>
<body>
  <section class="editor">
    <textarea id="code" spellcheck="false">const message = "Привет";</textarea>
    <pre id="preview"></pre>
  </section>
  <script>
    const input = document.querySelector('#code');
    const output = document.querySelector('#preview');
    function update() {
      output.replaceChildren();
      const pattern = /(\\b(?:const|let|var|function|return)\\b|".*?")/g;
      let end = 0;
      for (const match of input.value.matchAll(pattern)) {
        output.append(document.createTextNode(input.value.slice(end, match.index)));
        const token = document.createElement('span');
        token.className = match[1].startsWith('"') ? 'string' : 'keyword';
        token.textContent = match[1];
        output.append(token);
        end = match.index + match[0].length;
      }
      output.append(document.createTextNode(input.value.slice(end)));
    }
    input.addEventListener('input', update);
    update();
  <\/script>
</body>
</html>`
  },
  counter: {
    title: 'Интерактивный счётчик',
    keywords: ['счетчик', 'счётчик', 'калькулятор', 'counter', 'calculator'],
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Счётчик</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef2ff; font-family: system-ui, sans-serif; }
    .counter { display: grid; gap: 16px; justify-items: center; padding: 32px; border-radius: 18px; background: #fff; box-shadow: 0 12px 32px #312e8122; }
    output { font-size: 48px; font-weight: 700; }
    .buttons { display: flex; gap: 8px; }
    button { padding: 10px 18px; border: 0; border-radius: 8px; background: #4f46e5; color: #fff; cursor: pointer; }
  </style>
</head>
<body>
  <section class="counter">
    <output id="value">0</output>
    <div class="buttons">
      <button id="minus" type="button">− 1</button>
      <button id="reset" type="button">Сброс</button>
      <button id="plus" type="button">+ 1</button>
    </div>
  </section>
  <script>
    let count = 0;
    const value = document.querySelector('#value');
    function render() { value.value = String(count); }
    document.querySelector('#minus').addEventListener('click', () => { count -= 1; render(); });
    document.querySelector('#plus').addEventListener('click', () => { count += 1; render(); });
    document.querySelector('#reset').addEventListener('click', () => { count = 0; render(); });
  <\/script>
</body>
</html>`
  },
  form: {
    title: 'Форма с валидацией',
    keywords: ['форма', 'валидац', 'email', 'почта', 'проверка ввода'],
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Форма</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f1f5f9; font-family: system-ui, sans-serif; }
    form { width: min(90%, 420px); display: grid; gap: 12px; padding: 28px; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px #0f172a22; }
    input, button { padding: 11px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; }
    button { border: 0; background: #2563eb; color: #fff; cursor: pointer; }
    .error { color: #dc2626; min-height: 20px; }
  </style>
</head>
<body>
  <form id="contact-form" novalidate>
    <h1>Связаться с нами</h1>
    <input id="name" name="name" placeholder="Имя" autocomplete="name">
    <input id="email" name="email" type="email" placeholder="Email" autocomplete="email">
    <div id="error" class="error" role="alert"></div>
    <button type="submit">Отправить</button>
  </form>
  <script>
    const form = document.querySelector('#contact-form');
    const error = document.querySelector('#error');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      if (!name || !email) {
        error.textContent = 'Заполните имя и email.';
        return;
      }
      if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
        error.textContent = 'Введите корректный email.';
        return;
      }
      error.textContent = 'Форма заполнена корректно!';
    });
  <\/script>
</body>
</html>`
  },
  todo: {
    title: 'Список задач',
    keywords: ['задач', 'todo', 'список дел', 'дела'],
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Список задач</title>
  <style>
    body { margin: 0; padding: 24px; background: #f8fafc; font-family: system-ui, sans-serif; }
    .todo { max-width: 520px; margin: auto; padding: 24px; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px #0f172a18; }
    .row { display: flex; gap: 8px; }
    input { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
    button { padding: 10px 14px; border: 0; border-radius: 8px; background: #0f766e; color: #fff; cursor: pointer; }
    ul { padding-left: 22px; } li { margin: 10px 0; cursor: pointer; }
    .done { color: #64748b; text-decoration: line-through; }
  </style>
</head>
<body>
  <section class="todo">
    <h1>Мои задачи</h1>
    <div class="row"><input id="task" placeholder="Новая задача"><button id="add" type="button">Добавить</button></div>
    <ul id="list"></ul>
  </section>
  <script>
    const input = document.querySelector('#task');
    const list = document.querySelector('#list');
    function addTask() {
      const text = input.value.trim();
      if (!text) return;
      const item = document.createElement('li');
      item.textContent = text;
      item.addEventListener('click', () => item.classList.toggle('done'));
      list.appendChild(item);
      input.value = '';
    }
    document.querySelector('#add').addEventListener('click', addTask);
    input.addEventListener('keydown', event => { if (event.key === 'Enter') addTask(); });
  <\/script>
</body>
</html>`
  },
  tabs: {
    title: 'Интерактивные вкладки',
    keywords: ['вкладк', 'таб', 'tabs', 'tab'],
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Вкладки</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f172a; color: #fff; font-family: system-ui, sans-serif; }
    .tabs { width: min(90%, 520px); }
    .tab-list { display: flex; gap: 6px; }
    .tab { padding: 10px 16px; border: 0; border-radius: 8px 8px 0 0; background: #334155; color: #fff; cursor: pointer; }
    .tab.active { background: #fff; color: #0f172a; }
    .panel { display: none; padding: 24px; background: #fff; color: #0f172a; border-radius: 0 12px 12px 12px; }
    .panel.active { display: block; }
  </style>
</head>
<body>
  <section class="tabs">
    <div class="tab-list">
      <button class="tab active" data-tab="one" type="button">О проекте</button>
      <button class="tab" data-tab="two" type="button">Возможности</button>
    </div>
    <div class="panel active" data-panel="one">Это пример простых вкладок.</div>
    <div class="panel" data-panel="two">Переключайте панели без перезагрузки страницы.</div>
  </section>
  <script>
    const tabs = document.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.panel');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(item => item.classList.toggle('active', item === tab));
      panels.forEach(panel => panel.classList.toggle('active', panel.dataset.panel === tab.dataset.tab));
    }));
  <\/script>
</body>
</html>`
  }
};

function loadState() {
  try {
    const savedText = localStorage.getItem('ai-ide-state');
    if (!savedText) return structuredClone(defaultState);

    const saved = JSON.parse(savedText);
    const validFiles = saved && typeof saved.files === 'object' && !Array.isArray(saved.files);
    const validActive = validFiles && typeof saved.active === 'string'
      && isValidFileName(saved.active)
      && Object.prototype.hasOwnProperty.call(saved.files, saved.active);

    if (validFiles && validActive) {
      const langMap = saved.langMap && typeof saved.langMap === 'object'
        ? saved.langMap
        : {};
      return {
        files: Object.fromEntries(
          Object.entries(saved.files).filter(([name, content]) =>
            isValidFileName(name) && typeof content === 'string'
          )
        ),
        active: saved.active,
        langMap
      };
    }
  } catch (error) {
    console.warn('Не удалось восстановить сохранённое состояние.', error);
  }
  return structuredClone(defaultState);
}

const state = loadState();

const els = {
  tree: document.getElementById('file-tree'),
  editor: document.getElementById('editor'),
  tabName: document.getElementById('tab-name'),
  lang: document.getElementById('lang-select'),
  preview: document.getElementById('preview'),
  chat: document.getElementById('chat'),
  prompt: document.getElementById('ai-prompt'),
  hints: document.querySelector('.ai-hints')
};

function saveState(showMessage = false) {
  state.files[state.active] = els.editor.value;
  try {
    localStorage.setItem('ai-ide-state', JSON.stringify(state));
    if (showMessage) showSaveStatus();
  } catch (error) {
    console.warn('Не удалось сохранить проект.', error);
    alert('Не удалось сохранить проект в браузере.');
  }
}

function showSaveStatus() {
  const button = document.getElementById('btn-save');
  const previous = button.textContent;
  button.textContent = 'Сохранено';
  setTimeout(() => { button.textContent = previous; }, 900);
}

function languageFor(name) {
  const extension = name.split('.').pop().toLowerCase();
  return ({ html: 'html', htm: 'html', css: 'css', js: 'javascript', json: 'json', py: 'python' })[extension] || 'text';
}

function isHtmlFile(name) {
  return /\.html?$/i.test(name);
}

function isValidFileName(name) {
  const trimmed = name.trim();
  return trimmed === name
    && trimmed.length > 0
    && trimmed.length <= 80
    && trimmed !== '.'
    && trimmed !== '..'
    && trimmed !== '__proto__'
    && !trimmed.startsWith('.')
    && !/[\/\\]/.test(trimmed)
    && /^[A-Za-zА-Яа-яЁё0-9_.-]+$/.test(trimmed);
}

function renderTree() {
  els.tree.replaceChildren();
  Object.keys(state.files).forEach(name => {
    const item = document.createElement('li');
    if (name === state.active) item.classList.add('active');

    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'file-name';
    openButton.textContent = name;
    openButton.addEventListener('click', () => openFile(name));
    openButton.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') openFile(name);
    });

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'file-delete';
    deleteButton.textContent = '×';
    deleteButton.title = `Удалить ${name}`;
    deleteButton.setAttribute('aria-label', `Удалить ${name}`);
    deleteButton.addEventListener('click', event => {
      event.stopPropagation();
      deleteFile(name);
    });

    item.append(openButton, deleteButton);
    els.tree.appendChild(item);
  });
}

function openFile(name) {
  if (!Object.prototype.hasOwnProperty.call(state.files, name)) return;
  state.active = name;
  els.editor.value = state.files[name];
  els.tabName.textContent = name;
  els.lang.value = state.langMap[name] || languageFor(name);
  renderTree();
  renderPreview();
}

function renderPreview() {
  els.preview.replaceChildren();
  if (!isHtmlFile(state.active)) {
    const message = document.createElement('div');
    message.textContent = 'Предпросмотр доступен для HTML-файлов';
    els.preview.appendChild(message);
    return;
  }
  const iframe = document.createElement('iframe');
  iframe.title = 'Предпросмотр страницы';
  iframe.sandbox = 'allow-scripts';
  iframe.srcdoc = state.files[state.active] || '';
  els.preview.appendChild(iframe);
}

function normalizePrompt(text) {
  return text.toLowerCase().replaceAll('ё', 'е');
}

function aiReply(text) {
  const normalized = normalizePrompt(text);
  const template = Object.values(templates).find(item =>
    item.keywords.some(keyword => normalized.includes(normalizePrompt(keyword)))
  );

  if (template) {
    return {
      text: `Готовый пример: ${template.title}. Можно вставить код в текущий файл или заменить содержимое.`,
      code: template.code
    };
  }
  if (normalized.includes('привет') || normalized.includes('здравств')) {
    return { text: 'Привет! Выберите подсказку или опишите, какой шаблон вам нужен.' };
  }
  return { text: 'Это офлайн-ИИ. Попробуйте запрос про лендинг, редактор, счётчик, форму, задачи или вкладки.' };
}

function addMessage(text, type) {
  const message = document.createElement('div');
  message.className = `msg ${type}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = type === 'ai' ? 'AI' : 'Вы';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  message.append(avatar, bubble);
  els.chat.appendChild(message);
  els.chat.scrollTop = els.chat.scrollHeight;
  return bubble;
}

function renderAiReply(container, response) {
  container.replaceChildren();

  const text = document.createElement('span');
  text.textContent = response.text;
  container.appendChild(text);

  if (!response.code) return;

  const codeBlock = document.createElement('pre');
  codeBlock.className = 'code-block';
  const code = document.createElement('code');
  code.textContent = response.code;
  codeBlock.appendChild(code);

  const actions = document.createElement('div');
  actions.className = 'code-actions';

  const insertButton = document.createElement('button');
  insertButton.type = 'button';
  insertButton.className = 'btn';
  insertButton.textContent = 'Вставить в активный файл';
  insertButton.addEventListener('click', () => insertCode(response.code, 'append', insertButton));

  const replaceButton = document.createElement('button');
  replaceButton.type = 'button';
  replaceButton.className = 'btn';
  replaceButton.textContent = 'Заменить код';
  replaceButton.addEventListener('click', () => insertCode(response.code, 'replace', replaceButton));

  actions.append(insertButton, replaceButton);
  container.append(codeBlock, actions);
}

function insertCode(code, mode, button) {
  const separator = els.editor.value && !els.editor.value.endsWith('\n') ? '\n\n' : '\n';
  els.editor.value = mode === 'replace'
    ? code
    : `${els.editor.value}${separator}${code}`;
  state.files[state.active] = els.editor.value;
  saveState();
  if (isHtmlFile(state.active)) renderPreview();

  const previous = button.textContent;
  button.textContent = 'Готово';
  setTimeout(() => { button.textContent = previous; }, 900);
}

function deleteFile(name) {
  if (name === 'index.html') {
    alert('Файл index.html нельзя удалить.');
    return;
  }
  if (Object.keys(state.files).length === 1) {
    alert('Нельзя удалить единственный файл.');
    return;
  }
  if (!window.confirm(`Удалить файл "${name}"?`)) return;

  delete state.files[name];
  delete state.langMap[name];
  state.active = 'index.html';
  openFile(state.active);
  saveState();
}

function sendPrompt(text) {
  const prompt = text.trim();
  if (!prompt) {
    els.prompt.setAttribute('aria-invalid', 'true');
    els.prompt.placeholder = 'Введите вопрос или выберите подсказку';
    els.prompt.focus();
    return;
  }
  els.prompt.removeAttribute('aria-invalid');
  els.prompt.placeholder = 'Спросите ИИ-помощника...';
  els.prompt.value = '';
  addMessage(prompt, 'user');
  const reply = addMessage('Думаю…', 'ai');
  setTimeout(() => {
    renderAiReply(reply, aiReply(prompt));
  }, 500);
}

document.getElementById('btn-new-file').addEventListener('click', () => {
  const name = window.prompt('Имя файла (например, page.html):');
  if (name === null) return;
  const trimmed = name.trim();
  if (!isValidFileName(trimmed)) {
    alert('Имя файла должно содержать от 1 до 80 допустимых символов без слешей и точек в начале.');
    return;
  }
  if (Object.prototype.hasOwnProperty.call(state.files, trimmed)) {
    alert('Файл с таким именем уже существует.');
    return;
  }
  state.files[trimmed] = '';
  state.langMap[trimmed] = languageFor(trimmed);
  openFile(trimmed);
  saveState();
});

document.getElementById('btn-save').addEventListener('click', () => saveState(true));
document.getElementById('btn-delete-file').addEventListener('click', () => deleteFile(state.active));
document.getElementById('btn-run').addEventListener('click', () => {
  saveState();
  renderPreview();
});
els.editor.addEventListener('input', () => {
  state.files[state.active] = els.editor.value;
});
els.lang.addEventListener('change', () => {
  state.langMap[state.active] = els.lang.value;
});
els.prompt.addEventListener('keydown', event => {
  if (event.key === 'Enter') sendPrompt(els.prompt.value);
});
document.getElementById('btn-ai-send').addEventListener('click', () => sendPrompt(els.prompt.value));
els.hints.addEventListener('click', event => {
  const chip = event.target.closest('.chip[data-prompt]');
  if (!chip || !els.hints.contains(chip)) return;
  sendPrompt(chip.dataset.prompt);
});

renderTree();
openFile(state.active);
})();
