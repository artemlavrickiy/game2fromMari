const buttons = document.querySelectorAll('.btn');
const msg = document.getElementById('msg');

let sequence = [];
let player = [];

// Генерируем честную последовательность
function generateSequence() {
  sequence = [];
  for (let i = 0; i < 4; i++) {
    let num = Math.floor(Math.random() * 4);
    sequence.push(num);
  }
}

// Проигрываем последовательность
function playSequence() {
  let i = 0;
  const interval = setInterval(() => {
    buttons.forEach(b => b.classList.remove('active'));
    buttons[sequence[i]].classList.add('active');
    i++;
    if (i >= sequence.length) {
      clearInterval(interval);
      setTimeout(() => {
        buttons.forEach(b => b.classList.remove('active'));
        enableClick();
      }, 400);
    }
  }, 700);
}

// Разрешаем клики игроку
function enableClick() {
  player = [];
  buttons.forEach(b => b.addEventListener('click', handleClick));
}

// Обработчик клика
function handleClick(e) {
  const num = Number(e.target.dataset.num);
  player.push(num);

  if (player[player.length - 1] !== sequence[player.length - 1]) {
    msg.textContent = 'Ошибочка 🙂';
    addFail();
    setTimeout(startRound, 1000);
    return;
  }

  if (player.length === sequence.length) {
    msg.textContent = 'Отлично, ты запомнила!';
    setTimeout(() => {
      window.location.href = '../scene-06-maze/index.html';
    }, 1500);
  }
}

// Добавление ошибки в localStorage
function addFail() {
  let fails = Number(localStorage.getItem('fails')) || 0;
  localStorage.setItem('fails', fails + 1);
}

// Начало раунда
function startRound() {
  msg.textContent = '';
  generateSequence();
  playSequence();
}

startRound();
