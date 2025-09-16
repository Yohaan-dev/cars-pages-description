const btn = document.getElementById('menu-btn');
const nav = document.getElementById('menu');

btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    nav.classList.toggle('flex');
    nav.classList.toggle('hidden');
}); 
 

//Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
    loop: true,
    spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
    },
  
    //Responsive breakpoints
    breakpoints: {
        0: {
          slidesPerView: 1
      },
        768: {
          slidesPerView: 2
      },
        1024: {
          slidesPerView: 3
      },
  }
});