const msg = document.getElementById('msg');
const btn = document.getElementById('continueBtn');

msg.textContent = 'Ты дошла до конца! Или почти… 😏';

// Через 2 секунды показываем подсказку, что это шутка
setTimeout(() => {
  msg.textContent = 'Ха-ха! Это был фейковый финал! Продолжай!';
}, 2000);

// Через 4 секунды показываем кнопку продолжения
setTimeout(() => {
  btn.style.display = 'inline-block';
}, 4000);

// При нажатии — переход на следующую сцену
btn.addEventListener('click', () => {
  window.location.href = '../scene-09-patience/index.html';
});
