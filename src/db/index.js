import dados from './Dados.js';

document.addEventListener("DOMContentLoaded", () => {
document.getElementById("img").src = dados.image;
  document.getElementById("name").innerText = dados.name;
  document.getElementById("location").innerText = dados.location;
});

document.getElementById("img").addEventListener("click", () => {
  const descriptionText = dados.description; // só o texto
  const descriptionEl = document.getElementById("description"); // o elemento
  descriptionEl.innerText = descriptionText;

  // reinicia animação
  descriptionEl.style.animation = "none";
  descriptionEl.offsetHeight; // força reflow
  descriptionEl.style.animation = "openScroll 0.6s forwards";
});

const quote = document.getElementById("quote");
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");

quote.addEventListener("click", () => {
  modal.style.display = "flex";
  // reinicia a animação do pergaminho
  const content = modal.querySelector(".modal-content");
  content.style.animation = "none";
  content.offsetHeight; // força reflow
  content.style.animation = "openScroll 0.6s forwards";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
