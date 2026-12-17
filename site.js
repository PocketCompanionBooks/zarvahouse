// The full navigation remains visible when scripting is disabled.
const header = document.querySelector('.masthead');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const links = [...nav.querySelectorAll('a')];
const narrow = window.matchMedia('(max-width: 48rem)');

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = narrow.matches && !open;
}

function fitNavigation() {
  menu.hidden = !narrow.matches;
  showMenu(false);
}

fitNavigation();
narrow.addEventListener('change', fitNavigation);
menu.addEventListener('click', () => showMenu(nav.hidden));
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) showMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
    showMenu(false);
    menu.focus();
  }
});

// Mark the section nearest the top, including short sections at the page end.
const sections = links.map(link => document.querySelector(link.hash));
let previous = 0;
function highlightSection() {
  const limit = header.offsetHeight + 0.23 * (innerHeight - header.offsetHeight);
  let selected = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= limit) selected = index;
  });
  if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
    selected = location.hash === '#publications' && sections[2].getBoundingClientRect().top >= header.offsetHeight - 2
      ? 2 : sections.length - 1;
  }
  if (previous === selected) return;
  links[previous].removeAttribute('aria-current');
  links[selected].setAttribute('aria-current', 'location');
  previous = selected;
}
window.addEventListener('scroll', highlightSection, {passive: true});
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
window.addEventListener('load', highlightSection);
document.getElementById('copyright-year').textContent = Math.max(2026, new Date().getFullYear());
