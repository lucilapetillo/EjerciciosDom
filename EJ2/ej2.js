const contadorEl = document.getElementById("contador");
const btnMenos = document.getElementById("btn-menos");
const btnMas = document.getElementById("btn-mas");
const btnReset = document.getElementById("btn-reset");

let contador = 0;

function actualizarContador() {
  contadorEl.textContent = contador;
  btnMenos.disabled = contador === 0;
}

btnMenos.addEventListener("click", () => {
  if (contador > 0) {
    contador--;
    actualizarContador();
  }
});

btnMas.addEventListener("click", () => {
  contador++;
  actualizarContador();
});

btnReset.addEventListener("click", () => {
  contador = 0;
  actualizarContador();
});

actualizarContador();
