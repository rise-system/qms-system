// assets/js/modal.js
const overlay = document.getElementById("modal-overlay");

function openModal() {
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
}

function closeModal() {
  overlay.classList.add("hidden");
  overlay.classList.remove("flex");
}
