const buscador = document.getElementById("buscador");
const lista = document.getElementById("lista-nombres");
const items = lista.getElementsByTagName("li");

buscador.addEventListener("input", function() {
  const texto = buscador.value.toLowerCase();

  for (let i = 0; i < items.length; i++) {
    const nombre = items[i].textContent.toLowerCase();
    if (nombre.includes(texto)) {
      items[i].style.display = ""; 
    } else {
      items[i].style.display = "none"; 
    }
  }
});
