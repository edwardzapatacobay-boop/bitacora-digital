// ===== MENU =====
function toggleMenu(){
    document.getElementById("menu").classList.toggle("active");
}

// ===== SLIDER (BANNERS) =====
let index = 0;
const slides = document.querySelectorAll(".slide");
const total = slides.length;

function mostrarSlide(i){
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

// Flechas
function mover(n){
    index += n;

    if(index >= total){
        index = 0;
    }

    if(index < 0){
        index = total - 1;
    }

    mostrarSlide(index);
}

// Automático
setInterval(()=>{
    index++;
    if(index >= total){
        index = 0;
    }
    mostrarSlide(index);
}, 4000);

// Inicial
mostrarSlide(index);
