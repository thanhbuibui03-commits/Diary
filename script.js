const sheets = document.querySelectorAll('.sheet');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

let current = 0;
// Giới hạn số sheet được lật (ví dụ: chỉ lật được 2 sheet đầu tiên)
const maxFlippableSheets = 2;

function updateButtons() {
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === maxFlippableSheets;
}

nextBtn.addEventListener('click', () => {
  if (current < maxFlippableSheets) {
    sheets[current].classList.add('flipped');
    current++;
    updateButtons();
  }
});

prevBtn.addEventListener('click', () => {
  if (current > 0) {
    current--;
    sheets[current].classList.remove('flipped');
    updateButtons();
  }
});

updateButtons();
