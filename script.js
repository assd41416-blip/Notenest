const slider = document.querySelector('[data-slider]');
if (slider) {
  const slides = [...slider.querySelectorAll('.slide')];
  let active = 0;
  const render = () => slides.forEach((slide, i) => slide.classList.toggle('active', i === active));
  slider.querySelector('[data-next]')?.addEventListener('click', () => {
    active = (active + 1) % slides.length;
    render();
  });
  slider.querySelector('[data-prev]')?.addEventListener('click', () => {
    active = (active - 1 + slides.length) % slides.length;
    render();
  });
}

document.querySelectorAll('[data-accordion]').forEach((group) => {
  group.querySelectorAll('.faq-q').forEach((question) => {
    question.addEventListener('click', () => {
      const expanded = question.getAttribute('aria-expanded') === 'true';
      question.setAttribute('aria-expanded', String(!expanded));
    });
  });
});
