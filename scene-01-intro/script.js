const text = document.getElementById('text');
const btn = document.getElementById('startBtn');

const phrases = [
  'Это не просто сайт.',
  'Это небольшая игра.',
  'Иногда она будет честной.',
  'Иногда — нет.',
  'Готова?'
];

let index = 0;

setInterval(() => {
  index++;
  if (index < phrases.length) {
    text.textContent = phrases[index];
  }
}, 1800);

btn.addEventListener('click', () => {
  localStorage.setItem('fails', 0);
  window.location.href = '../scene-02-fake-choice/index.html';
});
