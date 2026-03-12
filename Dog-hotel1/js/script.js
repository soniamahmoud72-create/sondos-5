/* ===== قائمة الموبايل ===== */

function toggleMenu(){

const nav = document.querySelector(".nav-links");

nav.classList.toggle("show");

}


/* ===== رسالة إرسال الحجز ===== */

const bookingForm = document.querySelector(".booking-form");

if(bookingForm){

bookingForm.addEventListener("submit", function(e){

e.preventDefault();

alert("تم إرسال طلب الحجز بنجاح 🐶 سنتواصل معك قريباً");

bookingForm.reset();

});

}
```javascript
/* ===== قائمة الموبايل ===== */

function toggleMenu() {

const menu = document.querySelector(".nav-links");

menu.classList.toggle("show");

}


/* ===== تكبير الصور ===== */

const images = document.querySelectorAll(".gallery-grid img");
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");

images.forEach(img => {

img.addEventListener("click", function(){

modal.style.display = "block";
modalImg.src = this.src;

});

});


function closeImage(){

modal.style.display = "none";

}
```
function showMessage(){
alert("تم الضغط على زر الحجز مرحبا بك في فندق الكلاب");
}
/* ===== قائمة الموبايل ===== */
function toggleMenu() {
    const menu = document.querySelector(".nav-links");
    menu.classList.toggle("show");
}

/* ===== FAQ تفاعلية ===== */
const adviceCards = document.querySelectorAll(".advice-card");

adviceCards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});