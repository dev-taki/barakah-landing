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

// TODO: replace with the real Cloud Supabase project's submit-order function URL
// once it's deployed (see barakah-budget-cloud/README.md). Until then this stays
// a placeholder and the beacon below is skipped — Netlify Forms alone still works.
const CLOUD_SUBMIT_ORDER_URL = 'https://YOUR-CLOUD-PROJECT-REF.supabase.co/functions/v1/submit-order';

function planIdFromSelectValue(value) {
  if (value.startsWith('Setup')) return 'setup';
  if (value.startsWith('Cloud')) return 'cloud';
  return null;
}

/**
 * Fire-and-forget notice to the Cloud backend that an order was placed, so a
 * pending order exists the moment someone submits — in addition to, never
 * instead of, the form's own Netlify Forms submission. Uses sendBeacon so the
 * request is still queued even as the page navigates to success.html right
 * after; a Blob with text/plain avoids a CORS preflight sendBeacon can't wait
 * for, while the Cloud backend's submit-order function parses the body as
 * JSON regardless of the declared content type.
 */
function notifyCloudBackend(form) {
  if (CLOUD_SUBMIT_ORDER_URL.includes('YOUR-CLOUD-PROJECT-REF')) return;
  if (typeof navigator.sendBeacon !== 'function') return;

  const data = new FormData(form);
  const planId = planIdFromSelectValue(data.get('plan') || '');
  if (!planId) return;

  const payload = {
    name: data.get('name') || '',
    phone: data.get('phone') || '',
    email: data.get('email') || null,
    plan: planId,
    paymentMethod: data.get('payment_method') || '',
  };

  navigator.sendBeacon(CLOUD_SUBMIT_ORDER_URL, new Blob([JSON.stringify(payload)], { type: 'text/plain' }));
}

document.addEventListener('DOMContentLoaded', () => {
  const orderForm = document.querySelector('form[name="order"]');
  if (orderForm) {
    orderForm.addEventListener('submit', () => notifyCloudBackend(orderForm));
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
