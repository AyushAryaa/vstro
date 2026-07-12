const slides = document.querySelector('.slides');
    const images = document.querySelectorAll('.slides img, .slides video');
    const dotsContainer = document.querySelector('.dots');
    let index = 0;
    let startX = 0;
    let endX = 0;

    // Create dots dynamically
    images.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => showSlide(i));
      dotsContainer.appendChild(dot);
    });
    const dots = document.querySelectorAll('.dot');

    function showSlide(i) {
      if (i < 0) index = images.length - 1;
      else if (i >= images.length) index = 0;
      else index = i;
      slides.style.transform = `translateX(${-index * 100}%)`;
      dots.forEach(dot => dot.classList.remove('active'));
      dots[index].classList.add('active');
    }

    // Touch events for swipe
    slides.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    });
    slides.addEventListener('touchend', e => {
      endX = e.changedTouches[0].clientX;
      if (startX > endX + 50) showSlide(index + 1); // swipe left
      else if (startX < endX - 50) showSlide(index - 1); // swipe right
    });