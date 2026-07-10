const screens = document.querySelectorAll('.screen');
const show = (id) => {
  screens.forEach((screen) => {
    const active = screen.id === id;
    screen.hidden = !active;
    screen.classList.toggle('active', active);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

document.querySelectorAll('[data-go]').forEach((button) => {
  button.addEventListener('click', () => show(button.dataset.go));
});

document.querySelector('#open-envelope').addEventListener('click', (event) => {
  const envelope = event.currentTarget;
  envelope.classList.add('open');
  window.setTimeout(() => show('invitation'), 850);
});
