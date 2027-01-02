(() => {
  const stage = document.querySelector('[data-comparisons]');
  if (!stage) return;
  const scenes = [...stage.querySelectorAll('[data-scene]')];
  stage.querySelectorAll('[data-split]').forEach(visual => {
    const slider = visual.querySelector('.ba__range');
    if (!slider || slider.value !== '50' || visual.dataset.split === '50') return;
    slider.value = visual.dataset.split;
    slider.dispatchEvent(new Event('input'));
  });
  const picks = [...stage.querySelectorAll('.ga-picks button')];
  const number = stage.querySelector('[data-current]');
  const status = stage.querySelector('[data-status]');
  let current = 0;
  function show(n, bringIntoView = true) {
    current = (n + scenes.length) % scenes.length;
    scenes.forEach((s,i) => {
      s.hidden = i !== current;
      picks[i].setAttribute('aria-pressed', String(i === current));
    });
    number.textContent = String(current + 1).padStart(2,'0');
    status.textContent = number.textContent+' / '+scenes.length+' · '+picks[current].getAttribute('aria-label');
    if (bringIntoView && scenes.some(scene => scene.id === location.hash.slice(1))) {
      history.replaceState(history.state, '', '#' + scenes[current].id);
    }
    if (bringIntoView && stage.getBoundingClientRect().top < document.querySelector('.header').getBoundingClientRect().bottom) {
      stage.scrollIntoView({block:'start'});
    }
  }
  picks.forEach((pick, i) => pick.addEventListener('click', () => show(i)));
  stage.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  // Leave the range input's native arrow controls alone.
  stage.querySelector('.ga-picks').addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault();
    const i = picks.indexOf(e.target);
    show(e.key === 'Home' ? 0 : e.key === 'End' ? scenes.length-1 : i + (e.key === 'ArrowRight' ? 1 : -1));
    picks[current].focus({preventScroll:true});
  });
  function fromLink() {
    const index = scenes.findIndex(scene => scene.id === location.hash.slice(1));
    if (index < 0) return;
    show(index, false);
    if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({block:'start', behavior:'instant'});
  }
  show(0, false);
  fromLink();
  window.addEventListener('hashchange', fromLink);
  stage.classList.add('is-ready');
  stage.querySelector('.ga-paging').hidden = false;
  stage.querySelector('.ga-picks').hidden = false;

  // Swiping in the full-screen viewer reuses the site's lightbox navigation.
  const viewer = document.querySelector('#lightbox .lightbox__stage');
  let start;
  viewer.addEventListener('touchstart', e => {
    start = e.touches.length === 1 && !e.target.closest('button') ? e.touches[0] : null;
  }, {passive:true});
  viewer.addEventListener('touchcancel', () => {start=null;});
  viewer.addEventListener('touchend', e => {
    if (!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5*Math.abs(dy)) {
      viewer.querySelector(dx<0 ? '.lightbox__nav--next' : '.lightbox__nav--prev').click();
    }
  }, {passive:true});
})();
