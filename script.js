const menuButtons = document.querySelectorAll('.menu-toggle');
const navs = document.querySelectorAll('.main-nav');

menuButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    navs[index].classList.toggle('open');
  });
});

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
