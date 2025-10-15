const formulario = document.getElementById("formulario");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const errorNombre = document.getElementById("error-nombre");
const errorEmail = document.getElementById("error-email");
const mensaje = document.getElementById("mensaje");

function validarNombre() {
  const nombre = nombreInput.value.trim();
  if (nombre.length < 3) {
    errorNombre.textContent = "El nombre debe tener al menos 3 caracteres.";
    nombreInput.classList.add("error-input");
    nombreInput.classList.remove("correcto");
    return false;
  } else {
    errorNombre.textContent = "";
    nombreInput.classList.remove("error-input");
    nombreInput.classList.add("correcto");
    return true;
  }
}

function validarEmail() {
  const email = emailInput.value.trim();
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!patron.test(email)) {
    errorEmail.textContent = "Ingrese un email válido.";
    emailInput.classList.add("error-input");
    emailInput.classList.remove("correcto");
    return false;
  } else {
    errorEmail.textContent = "";
    emailInput.classList.remove("error-input");
    emailInput.classList.add("correcto");
    return true;
  }
}

nombreInput.addEventListener("input", validarNombre);
emailInput.addEventListener("input", validarEmail);

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombreValido = validarNombre();
  const emailValido = validarEmail();

  if (!nombreValido || !emailValido) {
    mensaje.textContent = "Error";
    mensaje.style.color = "#d32f2f";
  } else {
    mensaje.textContent = "Formulario enviado con éxito.";
    mensaje.style.color = "#388e3c";
    formulario.reset();
    nombreInput.classList.remove("correcto");
    emailInput.classList.remove("correcto");
  }
});
