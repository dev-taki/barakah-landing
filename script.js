function selectPlan(planLabel) {
  const input = document.getElementById('plan-input');
  if (input) input.value = planLabel;
  const display = document.getElementById('plan-display');
  if (display) display.textContent = planLabel;
  const form = document.getElementById('order-form');
  if (form) form.scrollIntoView({ behavior: 'smooth' });
}
