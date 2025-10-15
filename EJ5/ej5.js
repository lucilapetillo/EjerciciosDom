const abrirBtn = document.getElementById("abrirModal");
const cerrarBtn = document.getElementById("cerrarModal");
const modal = document.getElementById("modal");


abrirBtn.addEventListener("click", () => {
  modal.classList.add("modal-activo");
});


cerrarBtn.addEventListener("click", () => {
  modal.classList.remove("modal-activo");
});


modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("modal-activo");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.remove("modal-activo");
  }
});
