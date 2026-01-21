const title = document.getElementById('title');
const msg = document.getElementById('msg');
const btn = document.getElementById('continueBtn');

msg.textContent = 'Кажется, игра зависла 😱';

// Через 2 секунды показываем шутливое сообщение
setTimeout(() => {
  msg.textContent = 'Ха-ха, я просто троллю тебя 😏';
}, 2000);

// Через 4 секунды показываем кнопку продолжения
setTimeout(() => {
  btn.style.display = 'inline-block';
}, 4000);

// При нажатии — переход на следующую сцену
btn.addEventListener('click', () => {
  window.location.href = '../scene-08-fake-end/index.html';
});
