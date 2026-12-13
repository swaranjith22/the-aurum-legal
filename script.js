const disclaimer = document.querySelector('#disclaimer');
const agreeButton = document.querySelector('#agree-button');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

agreeButton.addEventListener('click', () => {
  disclaimer.hidden = true;
  document.body.style.overflow = '';
});
document.body.style.overflow = 'hidden';

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.textContent = open ? 'Close' : 'Menu';
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.textContent = 'Menu';
}));
