const buttons = document.querySelectorAll('button');
const comment = document.getElementById('comment');

let clicked = false;

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (clicked) return;
    clicked = true;

    const answer = btn.dataset.answer;
    let fails = Number(localStorage.getItem('fails')) || 0;

    if (answer === 'no') {
      comment.textContent = 'Интересный выбор 🙂';
      localStorage.setItem('fails', fails + 1);
    } else {
      comment.textContent = 'Я так и знал.';
    }

    setTimeout(() => {
      window.location.href = '../scene-03-escape-button/index.html';
    }, 1800);
  });
});
