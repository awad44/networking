const input = document.querySelector('#search');
const count = document.querySelector('#count');
const slides = [...document.querySelectorAll('article')];

function filterSlides() {
  const query = input.value.trim().toLowerCase();
  let visible = 0;
  for (const slide of slides) {
    slide.hidden = !slide.textContent.toLowerCase().includes(query);
    if (!slide.hidden) visible++;
  }
  count.textContent = visible === 1 ? '1 slide shown' : visible + ' slides shown';
}

input.addEventListener('input', filterSlides);
filterSlides();
