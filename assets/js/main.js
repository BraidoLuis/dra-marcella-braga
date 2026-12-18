const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
const menuLabel = toggle.querySelector('.toggle-label');
const mobile = matchMedia('(max-width: 800px)');
const summary = document.querySelector('#resumo');

const header = document.querySelector('.site-header');
const sectionLinks = [...menu.querySelectorAll('a[href^="#"]:not(.menu-booking)')];
const sections = [...document.querySelectorAll('main > section[id]')].map(section => ({
  element: section,
  link: sectionLinks.find(link => link.hash === (section.id === 'curso' ? '#cursos' : '#' + section.id)),
}));

let sectionFrame;

function updateCurrentSection() {
  sectionFrame = undefined;
  const activationLine = header.getBoundingClientRect().bottom + 32;
  let currentLink;

  for (const {element, link} of sections) {
    if (element.getBoundingClientRect().top > activationLine) break;
    currentLink = link;
  }

  for (const link of sectionLinks) {
    if (link === currentLink) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function scheduleSectionUpdate() {
  if (sectionFrame === undefined) sectionFrame = requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
window.addEventListener('resize', scheduleSectionUpdate);
window.addEventListener('load', scheduleSectionUpdate);
window.addEventListener('pageshow', scheduleSectionUpdate);
updateCurrentSection();

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menuLabel.textContent = open ? 'Fechar' : 'Menu';
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

menu.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!mobile.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const destination = document.getElementById(link.hash.slice(1));
  if (destination) {
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
  setMenu(false);
});

document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && !menu.contains(event.target)) setMenu(false);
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

mobile.addEventListener('change', () => setMenu(false));

document.querySelector('.course-banner').addEventListener('click', () => summary.showModal());
summary.querySelector('.close').addEventListener('click', () => summary.close());
summary.querySelector('a').addEventListener('click', () => {
  summary.close();
  document.querySelector('#curso').focus({ preventScroll: true });
});

summary.addEventListener('click', event => {
  if (event.target === summary) summary.close();
});
