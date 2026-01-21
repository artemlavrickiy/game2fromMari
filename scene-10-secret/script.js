const continueBtn = document.getElementById('continueBtn');
const secrets = document.querySelectorAll('.secret');

// Случайно выбираем один секретный элемент
const secretIndex = Math.floor(Math.random() * secrets.length);

secrets.forEach((secret, index) => {
  secret.addEventListener('click', () => {
    if (continueBtn.style.display === 'inline-block') return; // уже найден секрет

    if (index === secretIndex) {
      // Игрок нашёл правильный элемент
      secret.style.transform = 'scale(2)';
      secret.style.transition = 'transform 0.5s';
      secret.textContent = '💖'; // мини-сюрприз

      setTimeout(() => {
        alert('Ты нашла секрет! 🎉');
        continueBtn.style.display = 'inline-block';
      }, 500);

    } else {
      // Неправильный элемент → лёгкий троллинг
      secret.style.transform = 'scale(1.2)';
      secret.style.transition = 'transform 0.3s';
      setTimeout(() => {
        secret.style.transform = 'scale(1)';
      }, 300);
    }
  });
});

// Переход к следующей сцене
continueBtn.addEventListener('click', () => {
  window.location.href = '../scene-11-cipher/index.html';
});
