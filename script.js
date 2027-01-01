function initPortfolio() {
  // 1. Chuyển trang mượt khi bấm nút có data-goto
  const pages = document.querySelectorAll('.page');
  const buttons = document.querySelectorAll('[data-goto]');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.dataset.goto);
      pages.forEach((p, i) => {
        p.classList.toggle('active', i === index);
      });

      // Tô màu hồng cho nút đang chọn trên thanh menu
      document.querySelectorAll('nav button[data-goto]').forEach((navBtn) => {
        navBtn.classList.toggle('active', Number(navBtn.dataset.goto) === index);
      });

      // Tự cuộn mượt lên đầu trang mỗi khi đổi trang
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 2. Cho phép tự chọn ảnh từ máy (nếu có input #upload)
  const upload = document.getElementById('upload');
  const preview = document.getElementById('preview');

  upload?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file || !preview) return;
    const reader = new FileReader();
    reader.onload = () => {
      preview.src = reader.result;
      localStorage.setItem('my_avatar', reader.result);
    };
    reader.readAsDataURL(file);
  });

  // 3. PHÓNG TO TRANH KHI NHẤN VÀO (TỰ TẠO KHUNG NẾU HTML CHƯA CÓ)
  let lightbox = document.getElementById('lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.id = 'lightbox';
    lightbox.innerHTML = `
      <div class="lightbox-box">
        <button class="lightbox-close" id="lightboxClose" type="button" aria-label="Đóng">×</button>
        <img class="lightbox-img" id="lightboxImg" src="" alt="" />
        <p class="lightbox-caption" id="lightboxCaption"></p>
      </div>
    `;
    document.body.appendChild(lightbox);
  }

  const lightboxImg = lightbox.querySelector('#lightboxImg');
  const lightboxCaption = lightbox.querySelector('#lightboxCaption');
  const lightboxClose = lightbox.querySelector('#lightboxClose');

  // Bắt click cho mọi ảnh nằm trong .gallery (kể cả trang Bust-Up, Half, Chibi)
  document.addEventListener('click', (e) => {
    const img = e.target.closest('.gallery img');
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = img.alt || '';
    lightbox.classList.add('open');
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
  }

  lightboxClose?.addEventListener('click', closeLightbox);

  // Nhấn ra nền mờ bên ngoài để đóng
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Nhấn phím Esc để đóng
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // 4. TẠO CÁNH HOA ANH ĐÀO RƠI NHẸ
  if (!document.querySelector('.petal-layer')) {
    const layer = document.createElement('div');
    layer.className = 'petal-layer';
    layer.setAttribute('aria-hidden', 'true');

    const totalPetals = 18;
    for (let i = 0; i < totalPetals; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';

      const size = 9 + Math.random() * 9;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 0.78}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${10 + Math.random() * 10}s`;
      petal.style.animationDelay = `${-Math.random() * 15}s`;
      petal.style.setProperty('--drift-x', `${(Math.random() - 0.3) * 140}px`);

      layer.appendChild(petal);
    }

    document.body.appendChild(layer);
  }
}

// Chạy an toàn dù thẻ <script> nằm ở đâu trong HTML
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}