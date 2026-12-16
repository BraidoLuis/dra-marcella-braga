const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
const summary = document.querySelector('#resumo');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});

document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && event.target !== toggle) setMenu(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));

document.querySelector('.course-banner').addEventListener('click', () => summary.showModal());
summary.querySelector('.close').addEventListener('click', () => summary.close());
summary.querySelector('a').addEventListener('click', () => {
  summary.close();
  document.querySelector('#curso').focus({ preventScroll: true });
});

summary.addEventListener('click', event => {
  if (event.target === summary) summary.close();
});
