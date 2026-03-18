
const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Scroll Animation
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', reveal);

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const close = document.querySelector('.close');

document.addEventListener('click', function(e) {
    if(e.target.classList.contains('lightbox-trigger')){
        lightbox.style.display = "block";
        lightboxImg.src = e.target.src;
    }
});

close.onclick = function() {
    lightbox.style.display = "none";
}

lightbox.onclick = function(e) {
    if(e.target !== lightboxImg){
        lightbox.style.display = "none";
    }
}
