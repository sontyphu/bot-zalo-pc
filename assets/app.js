const menu = document.querySelector('.menu');
const navLinks = [...document.querySelectorAll('.side-links a')];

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

for (const link of navLinks) {
  link.addEventListener('click', () => setMenu(false));
}

// Link cũ dạng "#bai-3" của bản một trang: chuyển sang trang riêng tương ứng.
const MOC_CU = {
  'bai-1': 'cai-dat', 'bai-0': 'cai-dat', 'nhan-file': 'cai-dat', 'kiem-bo-chay': 'cai-dat', 'chuan-bi': '', 'ba-viec': 'cai-dat',
  'bai-2': 'file-goc', 'cau-hoi': 'file-goc', 'cau-truc': 'file-goc',
  'bai-3': 'nap-du-lieu', 'gom-tai-lieu': 'nap-du-lieu', 'nap-du-lieu': 'nap-du-lieu', 'ai-tu-lam': 'nap-du-lieu', 'kiem-tra': 'nap-du-lieu', 'cap-nhat': 'nap-du-lieu',
  'bai-4': 'dung-tro-ly', 'chat-rieng': 'dung-tro-ly', 'chat-nhom': 'dung-tro-ly',
  'bai-5': 'van-hanh', 'bai-6': 'van-hanh', 'sao-luu': 'van-hanh', 'nhieu-may': 'van-hanh', 'su-co': 'van-hanh', 'an-toan': 'van-hanh',
};
// Mốc cũ của Bài 1 bản 9 bước: chuyển tới mục mới ở trang Khái niệm hoặc Bài 1.
const MOC_BAI1_CU = {
  'chuan-bi': '#chuan-bi', 'nick-quan-ly': '#zalo-quan-ly', 'vi-sao-nick-rieng': '#zalo-bot', 'so-do-tin-nhan': '#so-do-tin-nhan',
  'dien-ra': 'cai-dat/#cau-lenh', 'buoc-1': 'cai-dat/#cau-lenh', 'buoc-3': 'cai-dat/#cau-lenh',
  'buoc-2': 'cai-dat/#tra-loi', 'buoc-7': 'cai-dat/#tra-loi',
  'buoc-4': 'cai-dat/#dang-nhap', 'buoc-5': 'cai-dat/#dang-nhap',
  'buoc-6': 'cai-dat/#cai-zalo-quan-ly', 'ma-chu': 'cai-dat/#cai-zalo-quan-ly',
  'buoc-8': 'cai-dat/#dieu-kien', 'buoc-9': 'cai-dat/#dieu-kien',
};
const neo = location.hash.slice(1);
if (neo && !document.getElementById(neo)) {
  const goc = document.querySelector('link[rel=stylesheet]').href.replace(/assets\/.*$/, '');
  const laBai1 = /\/cai-dat\/(index\.html)?$/.test(location.pathname);
  if (laBai1 && Object.hasOwn(MOC_BAI1_CU, neo)) {
    location.replace(goc + MOC_BAI1_CU[neo]);
  } else if (Object.hasOwn(MOC_CU, neo) && !location.pathname.endsWith('/' + MOC_CU[neo] + '/')) {
    const giuNeo = /^(bai-\d|nhan-file|kiem-bo-chay)$/.test(neo) ? '' : '#' + neo;
    location.replace(goc + (MOC_CU[neo] ? MOC_CU[neo] + '/' : '') + giuNeo);
  }
}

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
