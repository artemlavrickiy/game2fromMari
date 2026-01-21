const maze = document.querySelector('.maze');
const walls = document.querySelectorAll('.wall');
const start = document.querySelector('.start');
const end = document.querySelector('.end');
const msg = document.getElementById('msg');

let playing = false;

// Запуск игры при наведении на старт
start.addEventListener('mouseenter', () => {
  playing = true;
  msg.textContent = 'Игра пошла!';
});

// Проверка столкновений
maze.addEventListener('mousemove', (e) => {
  if (!playing) return;

  const rectMaze = maze.getBoundingClientRect();
  const x = e.clientX - rectMaze.left;
  const y = e.clientY - rectMaze.top;

  for (let w of walls) {
    const rect = w.getBoundingClientRect();
    const relLeft = rect.left - rectMaze.left;
    const relTop = rect.top - rectMaze.top;
    if (x >= relLeft && x <= relLeft + rect.width &&
        y >= relTop && y <= relTop + rect.height) {
      fail();
      break;
    }
  }
});

// Финиш
end.addEventListener('mouseenter', () => {
  if (!playing) return;
  msg.textContent = 'Ура! Лабиринт пройден!';
  playing = false;
  setTimeout(() => {
    window.location.href = '../scene-07-freeze/index.html';
  }, 1500);
});

function fail() {
  msg.textContent = 'Ой! Стена! 😅';
  addFail();
  playing = false;
  setTimeout(() => {
    msg.textContent = '';
    playing = true;
  }, 1000);
}

function addFail() {
  let fails = Number(localStorage.getItem('fails')) || 0;
  localStorage.setItem('fails', fails + 1);
}
