
const preguntas = [
  {
    titulo: "¿Qué es un acordeón?",
    contenido: "Es un componente que muestra y oculta secciones de contenido al hacer clic en los títulos."
  },
  {
    titulo: "¿Para qué se usa?",
    contenido: "Se usa comúnmente en secciones de preguntas frecuentes o menús desplegables."
  },
  {
    titulo: "¿Cómo se crea?",
    contenido: "Se puede crear con HTML, CSS y un poco de JavaScript para manejar los clics."
  }
];


const contenedor = document.getElementById("acordeon");


preguntas.forEach(pregunta => {
  const item = document.createElement("div");
  item.classList.add("acordeon-item");
  const titulo = document.createElement("button");
  titulo.classList.add("acordeon-titulo");
  titulo.textContent = pregunta.titulo;

  const contenido = document.createElement("div");
  contenido.classList.add("acordeon-contenido");
  contenido.textContent = pregunta.contenido;

  item.appendChild(titulo);
  item.appendChild(contenido);
  contenedor.appendChild(item);

  titulo.addEventListener("click", () => {
    item.classList.toggle("activo");
  });
});
