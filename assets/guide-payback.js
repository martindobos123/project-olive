const form = document.querySelector('[data-guide-payback]');

if (form) {
  const format = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });
  const forints = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 0 });
  const messages = JSON.parse(form.dataset.messages);
  const fields = form.elements;
  const presets = form.querySelectorAll('[data-days-factor]');
  const daysPerMonth = 365 / 12;
  const money = amount => forints.format(Math.round(amount)) + ' Ft';

  function timeDifference(daysSaved) {
    if (!daysSaved) return messages.same;
    const message = daysSaved > 0 ? messages.earlier : messages.later;
    return message.replace('{days}', format.format(Math.abs(daysSaved)));
  }

  function rentalPayback(investment, oldDays, newDays, oldRent, newRent) {
    const oldDailyRent = oldRent / daysPerMonth;
    const newDailyRent = newRent / daysPerMonth;
    const bothLetAt = Math.max(oldDays, newDays);
    const income = (days, wait, dailyRent) => Math.max(0, days - wait) * dailyRent;
    const lead = income(bothLetAt, newDays, newDailyRent) - income(bothLetAt, oldDays, oldDailyRent);
    const dailyIncrease = newDailyRent - oldDailyRent;
    const firstYear = income(365, newDays, newDailyRent) - income(365, oldDays, oldDailyRent);

    if (dailyIncrease >= 0 && newDailyRent > 0 && lead >= investment) {
      return { firstYear, days: newDays + investment / newDailyRent };
    }
    const days = dailyIncrease > 0 ? bothLetAt + (investment - lead) / dailyIncrease : null;
    return { firstYear, days };
  }

  function updatePayback() {
    const sale = fields.mode.value === 'sale';
    for (const group of form.querySelectorAll('[data-for-mode]')) {
      group.hidden = group.disabled = group.dataset.forMode !== fields.mode.value;
    }

    const read = name => fields[name].valueAsNumber;
    const investment = read('investment');
    const oldDays = read('daysBefore');
    const readyDays = read('daysAfter');
    const newDays = readyDays + read('workDays');
    for (const preset of presets) {
      preset.disabled = !fields.daysAfter.validity.valid;
      preset.setAttribute('aria-pressed', String(Number.isFinite(oldDays) && Number.isFinite(readyDays)
        && Math.round(readyDays * Number(preset.dataset.daysFactor)) === oldDays
        && readyDays > 0));
    }

    form.querySelector('[data-financial-label="secondary"]').textContent = sale ? messages.saleHolding : messages.rentYear;
    form.querySelector('[data-financial-label="primary"]').textContent = sale ? messages.saleResult : messages.rentResult;
    if (!form.checkValidity()) {
      fields.listingTime.value = fields.totalTime.value = fields.secondary.value = '–';
      fields.primary.value = messages.incomplete;
      return;
    }

    fields.listingTime.value = timeDifference(oldDays - readyDays);
    fields.totalTime.value = timeDifference(oldDays - newDays);
    if (sale) {
      const carryingSavings = (oldDays - newDays) * read('holding') / daysPerMonth;
      fields.secondary.value = money(carryingSavings);
      fields.primary.value = money(read('saleAfter') - read('saleBefore') - investment + carryingSavings);
      return;
    }

    const result = rentalPayback(investment, oldDays, newDays, read('rentBefore'), read('rentAfter'));
    fields.secondary.value = money(result.firstYear);
    fields.primary.value = result.days === null ? messages.noPayback
      : messages.months.replace('{months}', format.format(result.days / daysPerMonth));
  }

  for (const preset of presets) {
    preset.addEventListener('click', () => {
      fields.daysBefore.value = Math.round(fields.daysAfter.valueAsNumber * Number(preset.dataset.daysFactor));
      updatePayback();
    });
  }
  form.addEventListener('input', updatePayback);
  form.addEventListener('change', updatePayback);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updatePayback();
  });
  updatePayback();
}
