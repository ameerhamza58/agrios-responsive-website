'use strict';

document.documentElement.classList.add('js');

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const searchButton = document.querySelector('.search-icon');
const searchForm = document.querySelector('#site-search');
const searchInput = document.querySelector('#search-input');
const searchStatus = document.querySelector('.search-status');

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
}

function setSearch(open, focus = true) {
  searchForm.hidden = !open;
  searchButton.setAttribute('aria-expanded', String(open));
  if (open && focus) searchInput.focus();
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
  if (open) setSearch(false);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

searchButton.addEventListener('click', () => {
  const open = searchForm.hidden;
  setSearch(open);
  if (open) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!searchForm.hidden) {
    setSearch(false);
    searchButton.focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const desktop = window.matchMedia('(min-width: 851px)');
desktop.addEventListener('change', () => setMenu(false));

const sections = [
  ['about', 'about farm agriculture organic harvest growth'],
  ['services', 'services products vegetables dairy food agriculture'],
  ['benefits', 'benefits projects organic produce distributors equipment wheat'],
  ['produce', 'produce shop fruit vegetables healthy apple orange corn blueberries cabbage strawberry'],
  ['testimonials', 'testimonials reviews farmers consultant'],
  ['contact', 'contact email phone questions message'],
  ['news', 'news blog articles']
];

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const term = searchInput.value.trim().toLowerCase();
  const match = term && sections.find(([, keywords]) => keywords.includes(term));
  if (!match) {
    searchStatus.textContent = 'No matching section. Try “produce”, “services”, or “contact”.';
    return;
  }
  searchStatus.textContent = '';
  setSearch(false);
  const section = document.getElementById(match[0]);
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
  section.scrollIntoView({ block: 'start' });
});

function setupDemoForm(formSelector, statusSelector, message) {
  const form = document.querySelector(formSelector);
  const status = document.querySelector(statusSelector);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if ([...form.querySelectorAll('[required]')].some(field => !field.value.trim())) {
      status.textContent = 'Please complete the required fields.';
      return;
    }
    status.textContent = message;
    form.reset();
  });
}

setupDemoForm('.contact-form', '.form-status', 'Demo only — your message was not sent.');
setupDemoForm('.footer-form', '.footer-status', 'Demo only — no newsletter subscription was created.');

document.querySelectorAll('.article-preview').forEach((button) => {
  button.addEventListener('click', () => {
    const status = button.parentElement.querySelector('.article-status');
    status.textContent = 'This is a design preview; the full article was not supplied.';
  });
});
