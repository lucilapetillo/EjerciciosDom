const texto = document.getElementById("texto-principal");
const boton = document.getElementById("btn-cambiar");

let cambiado = false;

boton.addEventListener("click", () => {
  if (!cambiado) {
    texto.textContent = "Chau";
    document.body.style.backgroundColor = "#e0f7fa"; 
    boton.classList.add("cambiado");
    cambiado = true;
  } else {
    texto.textContent = "Hola";
    document.body.style.backgroundColor = "#d8f3dc"; 
    boton.classList.remove("cambiado");
    cambiado = false;
  }
});
