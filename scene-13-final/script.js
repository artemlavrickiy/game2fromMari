// Функция для создания падающих сердец
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '💖';
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.animationDuration = (2 + Math.random() * 2) + 's';
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 3000);
}

// Каждые 0.5 секунды создаём по 3 сердца
setInterval(() => {
  for (let i = 0; i < 3; i++) createHeart();
}, 500);
