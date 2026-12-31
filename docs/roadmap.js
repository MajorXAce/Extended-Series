// Keep the complete roadmap readable without JavaScript.
const filters = document.querySelector('.filters');
filters.hidden = false;

filters.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  for (const phase of document.querySelectorAll('.phase')) {
    for (const card of phase.querySelectorAll('details')) {
      card.hidden = selected.value !== 'All' && card.dataset.audience !== selected.value;
    }
    phase.hidden = !phase.querySelector('details:not([hidden])');
  }
});
