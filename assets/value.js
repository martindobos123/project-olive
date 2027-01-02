// Customer-facing gross service fee in HUF, independent of the sale price.
export const staging = { rate: 21900, min: 15, max: 300, initial: 60 };
export function stagingTotal(area) {
  if (!Number.isFinite(area) || area < staging.min || area > staging.max) return null;
  return Math.round(area * staging.rate);
}
export function formatFee(amount, lang) {
  const en = lang === 'en';
  return amount.toLocaleString(en ? 'en-GB' : 'hu-HU').replace(/\s/g, ' ') + (en ? ' HUF' : ' Ft');
}

function setupStaging(root) {
  const lang = document.documentElement.lang;
  const en = lang === 'en';
  const money = n => formatFee(n, lang);
  const size = n => n.toLocaleString(en ? 'en-GB' : 'hu-HU') + ' m²';
  const range = root.querySelector('#hs-range');
  const minus = root.querySelector('[data-less]');
  const plus = root.querySelector('[data-more]');
  const form = document.querySelector('[data-preparation-form]');
  const area = form.elements.namedItem('area');
  const summary = form.querySelector('#hs-summary');
  const formula = n => size(n) + ' × ' + money(staging.rate) + '/m²';

  function updateEnquiry() {
    const n = area.valueAsNumber;
    const total = stagingTotal(n);
    summary.hidden = !area.value || !area.validity.valid;
    summary.textContent = summary.hidden ? '' : total === null
      ? (en ? 'We will quote individually for this floor area.' : 'Erre az alapterületre egyedi ajánlatot adunk.')
      : (en ? 'Estimated gross home staging fee' : 'Becsült bruttó home staging díj') +
        ' · ' + formula(n) + ' = ' + money(total);
  }
  function render() {
    const n = range.valueAsNumber;
    minus.disabled = n <= staging.min;
    plus.disabled = n >= staging.max;
    range.setAttribute('aria-valuetext', size(n));
    range.style.setProperty('--fill', (n - staging.min) / (staging.max - staging.min) * 100 + '%');
    root.querySelector('[data-area]').textContent = size(n);
    root.querySelector('[data-formula]').textContent = formula(n);
    root.querySelector('#hs-total').textContent = money(stagingTotal(n));
  }
  function applySize() {
    area.value = range.value;
    updateEnquiry();
  }
  range.addEventListener('input', () => {
    // Dragging uses whole square metres. Retain a manually entered fraction until then.
    range.step = '1';
    render();
    applySize();
  });
  for (const [button, step] of [[minus, -1], [plus, 1]]) {
    button.addEventListener('click', () => {
      range.valueAsNumber = range.valueAsNumber + step;
      render();
      applySize();
      range.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
  root.querySelector('a').addEventListener('click', applySize);
  function syncFromForm() {
    if (stagingTotal(area.valueAsNumber) !== null) {
      range.step = Number.isInteger(area.valueAsNumber) ? '1' : 'any';
      range.value = area.value;
      render();
    }
    updateEnquiry();
  }
  area.addEventListener('input', syncFromForm);
  // The existing mailto form reads the message via FormData. Keep the user's text intact.
  form.addEventListener('formdata', ({formData}) => {
    updateEnquiry();
    if (!summary.hidden && stagingTotal(area.valueAsNumber) !== null) {
      formData.set('message', [formData.get('message'), summary.textContent].filter(Boolean).join('\n\n'));
    }
  });
  render();
  syncFromForm();
  root.querySelector('.hs-controls').hidden = false;
  const sticky = document.querySelector('.value-mobile-cta');
  if (sticky && 'IntersectionObserver' in window) {
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sticky.hidden = visible.size > 0;
    });
    observer.observe(root);
    observer.observe(form);
  }
}
if (typeof document !== 'undefined') {
  const root = document.querySelector('[data-preparation-fee]');
  if (root) setupStaging(root);
}
