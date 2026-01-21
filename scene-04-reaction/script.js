const btn = document.getElementById('btn');
const msg = document.getElementById('msg');
const title = document.getElementById('title');

let round = 1;
let canClick = false;
let timer;

startRound();

function startRound() {
  canClick = false;
  btn.classList.remove('ready');
  btn.textContent = 'ЖДИ';
  msg.textContent = '';

  const delay = Math.random() * 2000 + 1500;

  timer = setTimeout(() => {
    canClick = true;
    btn.classList.add('ready');
    btn.textContent = 'ЖМИ!';
  }, delay);
}

btn.addEventListener('click', () => {
  if (!canClick) {
    msg.textContent = 'Слишком рано 🙂';
    addFail();
    reset();
    return;
  }

  if (round === 1) {
    // почти невозможный первый раунд
    canClick = false;
    btn.classList.remove('ready');
    msg.textContent = 'Хм… почти 😈';
    round = 2;
    setTimeout(startRound, 1200);
  } else {
    // честная победа
    msg.textContent = 'Отличная реакция!';
    setTimeout(() => {
      window.location.href = '../scene-05-memory/index.html';
    }, 1500);
  }
});

function reset() {
  clearTimeout(timer);
  setTimeout(startRound, 1200);
}

function addFail() {
  let fails = Number(localStorage.getItem('fails')) || 0;
  localStorage.setItem('fails', fails + 1);
}
