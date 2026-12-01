function openOrderModal(planLabel) {
  const input = document.getElementById('plan-input');
  if (input && planLabel) input.value = planLabel;

  const display = document.getElementById('plan-display');
  if (display && input) {
    const selected = input.options[input.selectedIndex];
    display.textContent = selected && selected.value ? selected.text : '—';
  }

  const modal = document.getElementById('order-modal');
  if (modal) {
    modal.hidden = false;
    document.body.classList.add('modal-open');
  }
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (modal) {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('order-modal');
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeOrderModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeOrderModal();
  });

  const planInput = document.getElementById('plan-input');
  const planDisplay = document.getElementById('plan-display');
  if (planInput && planDisplay) {
    planInput.addEventListener('change', () => {
      const selected = planInput.options[planInput.selectedIndex];
      planDisplay.textContent = selected && selected.value ? selected.text : '—';
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
});
