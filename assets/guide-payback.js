const form = document.querySelector('[data-guide-payback]');

if (form) {
  const format = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });
  const result = form.querySelector('output');

  function updatePayback() {
    const cost = form.elements.investment.valueAsNumber;
    const before = form.elements.rentBefore.valueAsNumber;
    const after = form.elements.rentAfter.valueAsNumber;
    if (!form.checkValidity() || ![cost, before, after].every(Number.isFinite)) {
      result.value = form.dataset.incomplete;
      return;
    }
    const increase = after - before;
    result.value = increase > 0
      ? form.dataset.result.replace('{months}', format.format(cost / increase)).replace('{increase}', format.format(increase))
      : form.dataset.noIncrease;
  }

  form.addEventListener('input', updatePayback);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updatePayback();
  });
  updatePayback();
}
