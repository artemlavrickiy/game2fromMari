const continueBtn = document.getElementById('continueBtn');

// Через 5 секунд показываем "скрытую" кнопку
setTimeout(() => {
  continueBtn.style.display = 'inline-block';
  continueBtn.textContent = 'Ой, вы нашли тайную кнопку! Продолжаем 😉';
}, 5000);

// Через 10 секунд игра "самооживает", если кнопку не нашли
setTimeout(() => {
  if (continueBtn.style.display === 'none') {
    continueBtn.style.display = 'inline-block';
    continueBtn.textContent = 'Ладно, перестаю притворяться, продолжаем 😉';
  }
}, 10000);

// Переход к финалу
continueBtn.addEventListener('click', () => {
  window.location.href = '../scene-13-final/index.html';
});
