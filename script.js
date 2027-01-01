const buttons = document.querySelectorAll('[data-filter]');
const items = document.querySelectorAll('.menu li');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    items.forEach(item => {
      item.hidden = filter !== 'all' && item.dataset.type !== filter;
    });
  });
});

const form = document.getElementById('contactForm');
const statusText = document.getElementById('status');

form.addEventListener('submit', event => {
  event.preventDefault();
  const { name, email, message } = form.elements;
  const checks = [
    [name, name.value.trim().length >= 2, 'Enter your name (at least 2 letters).'],
    [email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), 'Enter a valid email address.'],
    [message, message.value.trim().length >= 10, 'Write a message of at least 10 characters.']
  ];
  checks.forEach(([field, ok]) => field.classList.toggle('invalid', !ok));
  const failed = checks.find(([, ok]) => !ok);
  statusText.className = failed ? 'error' : 'success';
  if (failed) {
    statusText.textContent = failed[2];
    failed[0].focus();
  } else {
    statusText.textContent = 'Thank you, ' + name.value.trim() + '. Your details passed validation (demo form, nothing is sent).';
    form.reset();
  }
});
