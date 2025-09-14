/* Toggle Btn */
const btn = document.getElementById('menu-btn');
const nav = document.getElementById('menu');

btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    nav.classList.toggle('flex');
    nav.classList.toggle('hidden');
});

const slider = document.getElementById('slider');
const next = document.getElementById('next');
const prev = document.getElementById('prev');

const cards = slider.children.length;
const visibleCards = 3;
const cardWidth = 280;

let currentIndex = 0;

function updateSlider() { 
    slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

next.addEventListener('click', () => {
    currentIndex += visibleCards;
     if (currentIndex >= cards) { 
         currentIndex = 0;
    }
    updateSlider();
});

prev.addEventListener('click', () => { 
    currentIndex -= visibleCards;
    if (currentIndex < 0) { 
        currentIndex = Math.floor((cards - 1) / visibleCards) * visibleCards;
    }
    updateSlider();
});
