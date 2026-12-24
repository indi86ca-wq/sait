// Проверка формы обратной связи
const form = document.getElementById('form');
const status = document.getElementById('status');

const rules = {
  name: v => v ? '' : 'Напишите, как вас зовут.',
  email: v => /^[^\s@]+@[^\s@]+$/.test(v) ? '' : 'Проверьте адрес: в нём должен быть знак @, например ivan@mail.ru.',
  message: v => v ? '' : 'Напишите пару слов о том, что вам нужно.'
};

function check(id) {
  const field = document.getElementById(id);
  const text = rules[id](field.value.trim());
  document.getElementById(id + '-error').textContent = text;
  field.setAttribute('aria-invalid', text ? 'true' : 'false');
  field.setAttribute('aria-describedby', id + '-error');
  return !text;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const bad = Object.keys(rules).filter(id => !check(id));
  if (bad.length) {
    status.textContent = '';
    document.getElementById(bad[0]).focus();
    return;
  }
  // У статического сайта нет сервера, поэтому письмо открывается в почтовой программе
  const data = new FormData(form);
  const subject = encodeURIComponent('Заявка с сайта от ' + data.get('name').trim());
  const body = encodeURIComponent(data.get('message').trim() + '\n\nEmail для ответа: ' + data.get('email').trim());
  window.location.href = `mailto:scp106.colla@mail.ru?subject=${subject}&body=${body}`;
  status.textContent = 'Открываю вашу почту с готовым письмом. Нажмите в ней «Отправить».';
});

Object.keys(rules).forEach(id => document.getElementById(id).addEventListener('input', () => {
  if (document.getElementById(id).getAttribute('aria-invalid') === 'true') check(id);
}));
