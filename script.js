document.documentElement.classList.add('js');

// Email addresses are assembled here so that simple address-harvesting bots
// don't find them in the HTML. Without JavaScript, the page shows "name [at] domain".
for (const link of document.querySelectorAll('a[data-user]')) {
  const address = [link.dataset.user, 'excelligent.co.uk'].join('@');
  const subject = link.dataset.subject;
  link.href = 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
  if (!('label' in link.dataset)) link.textContent = address;
}

const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
