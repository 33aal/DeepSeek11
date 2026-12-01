const form = document.querySelector('#chatForm');
const input = document.querySelector('#messageInput');
const sendButton = document.querySelector('#sendButton');
const conversation = document.querySelector('#conversation');
const messages = document.querySelector('#messages');
const welcome = document.querySelector('#welcome');
const sidebar = document.querySelector('#sidebar');
const scrim = document.querySelector('#scrim');

function resizeInput() {
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight, 150)}px`;
  sendButton.disabled = input.value.trim().length === 0;
}

function addMessage(text, role) {
  const article = document.createElement('article');
  article.className = `message ${role}`;
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = text;
  article.append(bubble);
  if (role === 'assistant') {
    const meta = document.createElement('div');
    meta.className = 'message-meta';
    meta.textContent = '本地演示回复 · 非 AI 生成';
    article.append(meta);
  }
  messages.append(article);
  welcome.hidden = true;
  conversation.scrollTo({ top: conversation.scrollHeight, behavior: 'smooth' });
}

function demoReply(prompt) {
  if (/代码|javascript|函数|编程/i.test(prompt)) {
    return '这是一个界面演示，目前没有连接 AI 模型，因此无法实际编写或运行代码。\n\n接入正式服务后，可以在这里展示代码、解释思路并支持复制。';
  }
  if (/计划|学习|安排/i.test(prompt)) {
    return '这是一个界面演示，目前不会调用 DeepSeek 模型。\n\n你可以先把目标拆分成小步骤：明确要完成什么、安排时间、留出复盘空间。连接模型服务后，这里就能根据你的具体需求生成个性化计划。';
  }
  return '收到！这是 DeepSeek 4.1 的移动端概念原型，目前使用本地演示回复，并未连接真实模型。\n\n要获得真实回答，需要配置有权限的模型 API 服务端；请勿把 API 密钥直接放进前端代码。';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  input.value = '';
  resizeInput();
  window.setTimeout(() => {
    addMessage(demoReply(text), 'assistant');
  }, 350);
});

input.addEventListener('input', resizeInput);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    form.requestSubmit();
  }
});

document.querySelectorAll('.suggestion').forEach((button) => {
  button.addEventListener('click', () => {
    input.value = button.dataset.prompt || '';
    resizeInput();
    form.requestSubmit();
    input.focus();
  });
});

function setSidebar(open) {
  sidebar.classList.toggle('open', open);
  scrim.classList.toggle('visible', open);
}
document.querySelector('#openSidebar').addEventListener('click', () => setSidebar(true));
document.querySelector('#closeSidebar').addEventListener('click', () => setSidebar(false));
scrim.addEventListener('click', () => setSidebar(false));

document.querySelector('#newChat').addEventListener('click', () => {
  messages.replaceChildren();
  welcome.hidden = false;
  input.value = '';
  resizeInput();
  setSidebar(false);
  input.focus();
});

document.querySelector('#shareButton').addEventListener('click', async () => {
  const shareData = { title: document.title, text: 'DeepSeek 4.1 移动端概念原型', url: window.location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      alert('页面链接已复制');
    } else alert('请复制浏览器地址栏中的链接');
  } catch (error) {
    if (error.name !== 'AbortError') alert('暂时无法分享此页面');
  }
});
