const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tabla").querySelector("tbody");
const encabezados = document.querySelectorAll("th");

let datos = [];
let ordenActual = { columna: null, asc: true };

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const edad = parseInt(document.getElementById("edad").value);

  if (nombre && edad) {
    datos.push({ nombre, edad });
    mostrarTabla();
    formulario.reset();
  }
});


function mostrarTabla() {
  tabla.innerHTML = "";
  datos.forEach(dato => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${dato.nombre}</td>
      <td>${dato.edad}</td>
    `;
    tabla.appendChild(fila);
  });
}


encabezados.forEach(th => {
  th.addEventListener("click", () => {
    const columna = th.dataset.columna;

    if (ordenActual.columna === columna) {
      ordenActual.asc = !ordenActual.asc;
    } else {
      ordenActual.columna = columna;
      ordenActual.asc = true;
    }

    datos.sort((a, b) => {
      if (a[columna] < b[columna]) return ordenActual.asc ? -1 : 1;
      if (a[columna] > b[columna]) return ordenActual.asc ? 1 : -1;
      return 0;
    });

    mostrarTabla();
  });
});
