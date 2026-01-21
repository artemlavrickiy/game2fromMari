const lettersDiv = document.getElementById('letters');
const answerInput = document.getElementById('answer');
const submitBtn = document.getElementById('submitBtn');
const hint = document.getElementById('hint');

// Загаданное слово и его анаграмма
const word = 'LOVE';
const scrambled = shuffleArray(word.split('')).join('');
lettersDiv.textContent = scrambled;

let attempts = 0;

// Функция случайной перестановки массива
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Обработчик проверки
submitBtn.addEventListener('click', () => {
  const userAnswer = answerInput.value.toUpperCase().trim();
  attempts++;

  if (userAnswer === word) {
    hint.textContent = 'Отлично! Видно, память у тебя хорошая — ты заметила, что слово «LOVE» уже встречалось ранее 😉';
    setTimeout(() => {
      window.location.href = '../scene-12-trap/index.html';
    }, 2000);
  } else {
    if (attempts < 3) {
      hint.textContent = 'Нет, тут не удивишься, а вот я удивляюсь! Попробуй ещё 😉';
    } else {
      hint.textContent = `Подсказка: первая буква — ${word[0]}`;
    }
  }
});
