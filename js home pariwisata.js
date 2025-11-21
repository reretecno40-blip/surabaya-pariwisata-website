// Slider otomatis berganti gambar
let index = 0;
const slides = document.querySelectorAll('.slides');

function showSlide() {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
  });
  slides[index].classList.add('active');
  index = (index + 1) % slides.length;
}

// Ganti gambar setiap 4 detik
setInterval(showSlide, 4000);
// JavaScript Document