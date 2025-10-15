

const form = document.getElementById("form-tarea");
const input = document.getElementById("input-tarea");
const lista = document.getElementById("lista-tareas");


form.addEventListener("submit", function(event) {
  event.preventDefault(); 

  const texto = input.value.trim(); 

  if (texto === "") return; 

  const li = document.createElement("li");
  li.textContent = texto;
  const boton = document.createElement("button");
  boton.textContent = "Eliminar";
  boton.addEventListener("click", function() {
    lista.removeChild(li);
  });

  li.appendChild(boton);
  lista.appendChild(li);

  input.value = "";
});
