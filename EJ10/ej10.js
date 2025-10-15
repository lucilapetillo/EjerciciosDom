const inputTarea = document.getElementById("input-tarea");
const btnAgregar = document.getElementById("btn-agregar");
const columnas = document.querySelectorAll(".contenedor-tareas");

let tablero = {
  pendiente: [],
  progreso: [],
  hecho: []
};

window.onload = () => {
  const guardado = localStorage.getItem("kanban");
  if (guardado) {
    tablero = JSON.parse(guardado);
    renderizar();
  }
};


btnAgregar.addEventListener("click", () => {
  const texto = inputTarea.value.trim();
  if (!texto) return;

  tablero.pendiente.push(texto);
  inputTarea.value = "";
  guardarYRenderizar();
});


function guardarYRenderizar() {
  localStorage.setItem("kanban", JSON.stringify(tablero));
  renderizar();
}


function renderizar() {
  for (const estado in tablero) {
    const contenedor = document.getElementById(estado);
    contenedor.innerHTML = "";

    tablero[estado].forEach((tareaTexto, index) => {
      const div = document.createElement("div");
      div.className = "tarea";
      div.draggable = true;
      div.textContent = tareaTexto;
      div.dataset.estado = estado;
      div.dataset.index = index;
      contenedor.appendChild(div);
    });
  }
}


document.addEventListener("dragstart", (e) => {
  if (e.target.classList.contains("tarea")) {
    e.dataTransfer.setData("estado", e.target.dataset.estado);
    e.dataTransfer.setData("index", e.target.dataset.index);
  }
});

columnas.forEach(columna => {
  columna.addEventListener("dragover", (e) => e.preventDefault());

  columna.addEventListener("drop", (e) => {
    const origen = e.dataTransfer.getData("estado");
    const index = e.dataTransfer.getData("index");
    const destino = columna.id;

    if (origen === destino) return;

    const [tarea] = tablero[origen].splice(index, 1);
    tablero[destino].push(tarea);
    guardarYRenderizar();
  });
});
