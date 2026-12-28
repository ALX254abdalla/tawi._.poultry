(function () {
  const config = window.TAWI_CONFIG || {};
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('[data-contact="phone"]').forEach(el => {
    if (config.phoneDisplay) { el.textContent = config.phoneDisplay; el.href = 'tel:' + config.phoneDisplay.replace(/[^+\d]/g, ''); }
    else el.closest('[data-contact-wrap]')?.remove();
  });
  document.querySelectorAll('[data-contact="email"]').forEach(el => {
    if (config.email) { el.textContent = config.email; el.href = 'mailto:' + config.email; }
    else el.closest('[data-contact-wrap]')?.remove();
  });
  document.querySelectorAll('[data-contact="whatsapp"]').forEach(el => {
    if (config.whatsappNumber) el.href = 'https://wa.me/' + config.whatsappNumber;
    else el.remove();
  });
  document.querySelectorAll('[data-social]').forEach(el => {
    const value = config[el.dataset.social];
    if (value) el.href = value; else el.remove();
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const form = document.querySelector('#enquiry-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      if (!config.email) {
        status.textContent = 'The enquiry form is ready, but the business email has not been configured yet. Please add it in assets/site-config.js.';
        status.className = 'form-status error';
        return;
      }
      const data = new FormData(form);
      const subject = encodeURIComponent('Website enquiry: ' + data.get('subject'));
      const body = encodeURIComponent('Name: ' + data.get('name') + '\nPhone: ' + data.get('phone') + '\nEmail: ' + data.get('email') + '\n\nMessage:\n' + data.get('message'));
      window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
      status.textContent = 'Your email app should open with the enquiry prepared. Please send it from there.';
      status.className = 'form-status success';
    });
  }
})();
