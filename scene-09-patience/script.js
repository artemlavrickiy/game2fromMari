const msg = document.getElementById('msg');
const btn = document.getElementById('continueBtn');
const heart = document.getElementById('heart');

// 3 секунды — первая шутка
setTimeout(() => {
  msg.textContent = 'Сейчас что-то произойдёт… 😏';

  // Показываем сердце на 2 секунды
  heart.style.display = 'block';
  setTimeout(() => {
    heart.style.display = 'none';
    msg.textContent = 'А ты заметила? 💖';
  }, 2000);

}, 3000);

// Через 7 секунд показываем кнопку продолжения
setTimeout(() => {
  btn.style.display = 'inline-block';
}, 7000);

// Переход к следующей сцене
btn.addEventListener('click', () => {
  window.location.href = '../scene-10-secret/index.html';
});
