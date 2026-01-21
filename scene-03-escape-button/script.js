const btn = document.getElementById('btn');
const hint = document.getElementById('hint');

let escapes = 0;
const maxEscapes = 5;
const startPos = { left: '50%', top: '50%' };

btn.addEventListener('mouseenter', () => {
  if (escapes >= maxEscapes) return;

  escapes++;

  // Случайная позиция
  const x = Math.random() * 80 + 10;
  const y = Math.random() * 80 + 10;

  btn.style.left = `${x}%`;
  btn.style.top = `${y}%`;

  if (escapes === maxEscapes) {
    setTimeout(returnButton, 700);
  }
});

function returnButton() {
  btn.style.left = startPos.left;
  btn.style.top = startPos.top;

  hint.textContent = 'Ладно… жми.';
}

btn.addEventListener('click', () => {
  if (escapes < maxEscapes) {
    let fails = Number(localStorage.getItem('fails')) || 0;
    localStorage.setItem('fails', fails + 1);
    return;
  }

  window.location.href = '../scene-04-reaction/index.html';
});
