const studioToggle = document.querySelector('.studio-calling__toggle');
if (studioToggle) {
  const studioMore = document.getElementById(studioToggle.getAttribute('aria-controls'));
  const compactStudio = window.matchMedia('(width < 760px)');

  function updateStudioDisclosure() {
    const expanded = studioToggle.getAttribute('aria-expanded') === 'true';
    studioToggle.hidden = !compactStudio.matches;
    studioMore.hidden = compactStudio.matches && !expanded;
  }

  studioToggle.addEventListener('click', () => {
    const expanded = studioToggle.getAttribute('aria-expanded') === 'true';
    studioToggle.setAttribute('aria-expanded', String(!expanded));
    updateStudioDisclosure();
  });

  compactStudio.addEventListener('change', updateStudioDisclosure);
  updateStudioDisclosure();
}

const tour = document.querySelector('.home-tour');
if (tour) {
  const slides = [...tour.querySelectorAll('.home-tour__scene')];
  const controls = tour.querySelector('.home-tour__buttons');
  const number = controls.querySelector('[data-current]');
  const status = tour.querySelector('[role="status"]');
  let current = 0;
  let target = 0;
  for (const slide of slides) {
    const range = slide.querySelector('.ba__range');
    if (range && range.value === '50' && slide.dataset.split !== '50') {
      range.value = slide.dataset.split;
      range.dispatchEvent(new Event('input'));
    }
  }

  // Keep the previous pair visible while the requested photos load.
  async function turn(step) {
    target = (target + step + slides.length) % slides.length;
    const next = slides[target];
    controls.setAttribute('aria-busy', 'true');
    await Promise.all([...next.querySelectorAll('img')].map(img => {
      img.loading = 'eager';
      return img.decode?.().catch(() => {});
    }));
    if (next !== slides[target]) return;
    slides[current].hidden = true;
    next.hidden = false;
    current = target;
    controls.removeAttribute('aria-busy');
    number.textContent = String(current+1).padStart(2,'0');
    status.textContent = number.textContent+' / '+slides.length+' · '+next.querySelector('.ba').dataset.room;
  }
  controls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => turn(Number(button.dataset.turn)));
  });
  controls.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    turn(event.key === 'ArrowLeft' ? -1 : 1);
  });
  controls.hidden = slides.length < 2;
}
