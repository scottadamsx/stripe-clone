// stripe-clone interactions: mobile menu + hero form feedback. No data leaves the page.
const burger = document.getElementById('burger');
const menu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

const form = document.getElementById('heroForm');
const note = document.getElementById('heroNote');
form.addEventListener('submit', e => {
  e.preventDefault();
  const email = form.querySelector('input').value.trim();
  note.textContent = email
    ? 'Lorem ipsum dolor sit amet. This clone does not collect email.'
    : 'Lorem ipsum: enter an email to continue.';
});
