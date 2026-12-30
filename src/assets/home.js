const studioToggle = document.querySelector('.studio-calling__toggle');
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
