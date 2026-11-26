const menu = document.querySelector('.menu');
const navLinks = [...document.querySelectorAll('.side-links a')];
const checks = [...document.querySelectorAll('[data-check]')];
const progress = document.querySelector('.progress');
const progressText = document.querySelector('#tien-do');
const progressFill = progress.querySelector('i');
const storageKey = 'zalo-pc-codex-tien-do';
let saved = {};

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

function markCurrentLesson() {
  const currentHash = location.hash || '#lo-trinh';
  for (const link of navLinks) {
    const active = link.hash === currentHash;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

for (const link of navLinks) {
  link.addEventListener('click', () => setMenu(false));
}
window.addEventListener('hashchange', markCurrentLesson);
markCurrentLesson();

try {
  saved = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // Bài học vẫn dùng được nếu trình duyệt chặn lưu tiến độ.
}

function updateProgress() {
  const done = checks.filter((check) => check.checked).length;
  progressFill.style.width = `${100 * done / checks.length}%`;
  progress.setAttribute('aria-valuenow', String(done));
  progressText.textContent = `${done}/${checks.length} bài đã đánh dấu`;
}

for (const check of checks) {
  check.checked = saved[check.dataset.check] === true;
  check.addEventListener('change', () => {
    saved[check.dataset.check] = check.checked;
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      // Dấu vẫn hiển thị cho tới khi tải lại trang.
    }
    updateProgress();
  });
}
updateProgress();

for (const button of document.querySelectorAll('[data-copy]')) {
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    const command = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(command.textContent);
      button.textContent = 'Đã sao chép';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(command);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Đã chọn. Nhấn Ctrl+C';
    }
  });
}
