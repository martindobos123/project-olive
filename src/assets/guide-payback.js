const form = document.querySelector('[data-guide-payback]');

if (form) {
  const format = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });
  const forints = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 0 });
  const messages = JSON.parse(form.dataset.messages);
  const fields = form.elements;
  const originalConditionMultiplier = 2.5;
  const daysPerMonth = 365 / 12;
  const money = amount => forints.format(Math.round(amount)) + ' Ft';

  function rentalPayback(investment, oldDays, newDays, oldRent, newRent) {
    const oldDailyRent = oldRent / daysPerMonth;
    const newDailyRent = newRent / daysPerMonth;
    const earlyIncome = (oldDays - newDays) * newDailyRent;
    const dailyIncrease = newDailyRent - oldDailyRent;
    const firstYear = Math.max(0, 365 - newDays) * newDailyRent
      - Math.max(0, 365 - oldDays) * oldDailyRent;

    if (dailyIncrease >= 0 && newDailyRent > 0 && earlyIncome >= investment) {
      return { firstYear, days: newDays + investment / newDailyRent };
    }
    const days = dailyIncrease > 0 ? oldDays + (investment - earlyIncome) / dailyIncrease : null;
    return { firstYear, days };
  }

  function updatePayback() {
    const sale = fields.mode.value === 'sale';
    for (const group of form.querySelectorAll('[data-for-mode]')) {
      group.hidden = group.disabled = group.dataset.forMode !== fields.mode.value;
    }

    const read = name => fields[name].valueAsNumber;
    const investment = read('investment');
    const newDays = read('daysAfter');
    const oldDays = newDays * originalConditionMultiplier;
    const daysSaved = oldDays - newDays;

    form.querySelector('[data-financial-label="secondary"]').textContent = sale ? messages.saleHolding : messages.rentYear;
    form.querySelector('[data-financial-label="primary"]').textContent = sale ? messages.saleResult : messages.rentResult;
    if (!form.checkValidity()) {
      fields.oldTime.value = fields.listingTime.value = fields.secondary.value = '–';
      fields.primary.value = messages.incomplete;
      return;
    }

    fields.oldTime.value = messages.dayCount.replace('{days}', format.format(oldDays));
    fields.listingTime.value = daysSaved ? messages.earlier.replace('{days}', format.format(daysSaved)) : messages.same;
    if (sale) {
      const carryingSavings = daysSaved * read('holding') / daysPerMonth;
      fields.secondary.value = money(carryingSavings);
      fields.primary.value = money(read('saleAfter') - read('saleBefore') - investment + carryingSavings);
      return;
    }

    const result = rentalPayback(investment, oldDays, newDays, read('rentBefore'), read('rentAfter'));
    fields.secondary.value = money(result.firstYear);
    fields.primary.value = result.days === null ? messages.noPayback
      : messages.months.replace('{months}', format.format(result.days / daysPerMonth));
  }

  form.addEventListener('input', updatePayback);
  form.addEventListener('change', updatePayback);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updatePayback();
  });
  updatePayback();
}
