/*Realiza un script que pida un texto y lo muestre en mayúsculas*/
function mostrarEnPantalla() {
  codigoContainer.classList.remove("d-none");
}

function desactivarBoton() {
  empezarBtn.disabled = true;
  empezarBtn.textContent = "Ejecutado";
  empezarBtn.classList.remove("btn-primary");
  empezarBtn.classList.add("btn-secondary");
}

function mostrarSalida() {
  const texto = prompt("Por favor, ingresa un texto: ");
  const output = document.getElementById("salida");

  if (texto !== null) {
    const textoMayusculas = texto.toUpperCase();
    console.log(`El texto en mayúsculas es: ${textoMayusculas}`);
    output.textContent = `El texto en mayúsculas es: ${textoMayusculas}`;
  } else {
    console.log("No se ingresó ningún texto.");
    output.textContent = "No se ingresó ningún texto."; // Mensaje en el DOM
  }
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
