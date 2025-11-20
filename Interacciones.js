const button1 = document.querySelector(".accordion1")
const button2 = document.querySelector(".accordion2")
const button3 = document.querySelector(".accordion3")
const caja2 = document.querySelector(".caja2")
const caja3 = document.querySelector(".caja3")
const caja4 = document.querySelector(".caja4")
button1.addEventListener("click", () => {
    caja2.classList.toggle("mostrar");
});
button2.addEventListener("click", () =>{
    caja3.classList.toggle("mostrar")
});
button3.addEventListener("click", () =>{
    caja4.classList.toggle("mostrar")
});
