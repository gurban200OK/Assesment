(function () {
  'use strict';

  const form = document.getElementById('order-form');
  const steps = form.querySelectorAll('.form-step');
  const progressSteps = form.querySelectorAll('.progress__step');
  const progressFill = form.querySelector('.progress__fill');
  const progressBar = form.querySelector('.progress');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');
  let current = 1;

  function showStep(n) {
    steps.forEach((s) => {
      const step = Number(s.dataset.step);
      s.hidden = step !== n;
      s.classList.toggle('form-step--active', step === n);
    });
    progressSteps.forEach((p) => {
      const step = Number(p.dataset.step);
      p.classList.toggle('progress__step--active', step === n);
      p.classList.toggle('progress__step--done', step < n);
    });
    progressFill.style.width = (n / 3) * 100 + '%';
    progressBar.setAttribute('aria-valuenow', String(n));
    btnPrev.hidden = n === 1;
    btnNext.hidden = n === 3;
    btnSubmit.hidden = n !== 3;
    current = n;
  }

  btnNext.addEventListener('click', () => {
    const active = form.querySelector('.form-step--active');
    if (!active.checkValidity()) {
      active.reportValidity();
      return;
    }
    if (current < 3) showStep(current + 1);
  });

  btnPrev.addEventListener('click', () => {
    if (current > 1) showStep(current - 1);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Order received! (Demo)');
  });

  const cartBtn = document.querySelector('.btn--cart');
  const overlay = document.getElementById('loading-overlay');
  cartBtn.addEventListener('click', () => {
    overlay.hidden = false;
    setTimeout(() => {
      overlay.hidden = true;
      alert('AuraPods Pro added to cart!');
    }, 1800);
  });

  const mainImage = document.getElementById('product-main-image');
  document.querySelectorAll('.thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.thumb').forEach((t) => t.classList.remove('thumb--active'));
      thumb.classList.add('thumb--active');
      mainImage.src = thumb.dataset.src;
    });
  });
})();
