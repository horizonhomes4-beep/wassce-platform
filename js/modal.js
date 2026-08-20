/* =========================================================
   MathCloud UI — Modal & Toast system
   No native alert()/confirm() is used anywhere in this app.
   ========================================================= */
const MCModal = (() => {
  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function close(overlay) {
    if (!overlay || !overlay.parentNode) return;
    overlay.style.animation = 'fadeIn .15s ease reverse';
    setTimeout(() => overlay.remove(), 140);
  }

  /**
   * show({type, title, message, wide, contact, actions, dismissible})
   * type: 'info'|'warn'|'error'|'success'
   * actions: [{label, primary, danger, onClick}]
   */
  function show(opts) {
    const {
      type = 'info', title = '', message = '', wide = false,
      contact = false, actions = null, dismissible = true, bodyHtml = null
    } = opts;

    const overlay = el('div', 'modal-overlay');
    const box = el('div', 'modal-box' + (wide ? ' modal-wide' : ''));
    overlay.appendChild(box);

    if (dismissible) {
      const x = el('button', 'modal-close-x', '&times;');
      x.setAttribute('aria-label', 'Close');
      x.onclick = () => close(overlay);
      box.appendChild(x);
    }

    const icons = { info: 'ℹ', warn: '⚠', error: '✕', success: '✓' };
    const icon = el('div', `modal-icon i-${type}`, icons[type] || 'ℹ');
    box.appendChild(icon);

    if (title) box.appendChild(el('div', 'modal-title', title));
    if (bodyHtml) {
      box.appendChild(el('div', 'modal-body', bodyHtml));
    } else if (message) {
      box.appendChild(el('div', 'modal-body', message));
    }

    if (contact) {
      const list = el('ul', 'contact-list', `
        <li><b>Tutorial</b> MathCloud Tutorial</li>
        <li><b>Owner</b> Marshall Jacob</li>
        <li><b>Email</b> <a href="mailto:marshall12340@gmail.com">marshall12340@gmail.com</a></li>
        <li><b>Phone</b> <a href="tel:+2349129225442">+234 912 922 5442</a></li>
        <li><b>WhatsApp</b> <a href="https://wa.me/2348102341648" target="_blank" rel="noopener">+234 810 234 1648</a></li>
      `);
      box.appendChild(list);
    }

    const actionsRow = el('div', 'modal-actions');
    if (actions && actions.length) {
      actions.forEach(a => {
        const b = el('button', 'btn ' + (a.primary ? 'btn-primary' : a.danger ? 'btn-danger' : 'btn-ghost'), a.label);
        b.onclick = () => { if (a.onClick) a.onClick(); if (a.closeOnClick !== false) close(overlay); };
        actionsRow.appendChild(b);
      });
    } else if (dismissible) {
      const b = el('button', 'btn btn-primary', 'OK');
      b.onclick = () => close(overlay);
      actionsRow.appendChild(b);
    }
    box.appendChild(actionsRow);

    if (dismissible) {
      overlay.addEventListener('click', (e) => { if (e.target === overlay) close(overlay); });
      document.addEventListener('keydown', function esc(e) {
        if (e.key === 'Escape') { close(overlay); document.removeEventListener('keydown', esc); }
      });
    }

    document.body.appendChild(overlay);
    (actionsRow.querySelector('button') || box).focus?.();
    return overlay;
  }

  function info(title, message, opts = {}) { return show({ type: 'info', title, message, ...opts }); }
  function success(title, message, opts = {}) { return show({ type: 'success', title, message, ...opts }); }
  function warn(title, message, opts = {}) { return show({ type: 'warn', title, message, ...opts }); }
  function error(title, message, opts = {}) { return show({ type: 'error', title, message, ...opts }); }

  function confirm(title, message, onYes, opts = {}) {
    return show({
      type: opts.type || 'warn', title, message, dismissible: true,
      actions: [
        { label: opts.cancelLabel || 'Cancel' },
        { label: opts.yesLabel || 'Yes, continue', primary: true, danger: opts.danger, onClick: onYes }
      ]
    });
  }

  /** Device-lock specific modal, always shows contact info */
  function deviceLocked(deviceInfo) {
    return show({
      type: 'error',
      title: 'This account is already signed in on another device',
      bodyHtml: `<p>Your MathCloud account can only be active on <b>one device</b> at a time.</p>
        ${deviceInfo ? `<p class="text-sm text-muted">Currently active on: ${deviceInfo}</p>` : ''}
        <p>Ask your administrator to release this device, or contact MathCloud Tutorial for help below.</p>`,
      contact: true,
      dismissible: true,
      actions: [{ label: 'OK, I understand', primary: true }]
    });
  }

  function toast(message, type = 'info') {
    let stack = document.querySelector('.toast-stack');
    if (!stack) { stack = el('div', 'toast-stack'); document.body.appendChild(stack); }
    const t = el('div', 'toast', message);
    if (type === 'error') t.style.background = '#7a2323';
    if (type === 'success') t.style.background = '#1f6b48';
    stack.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(20px)'; t.style.transition = 'all .25s ease'; setTimeout(() => t.remove(), 260); }, 3200);
  }

  return { show, info, success, warn, error, confirm, deviceLocked, toast, close };
})();
