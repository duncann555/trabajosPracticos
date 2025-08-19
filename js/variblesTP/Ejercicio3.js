
function mostrarEnPantalla() {
  codigoContainer.classList.remove("d-none")	
}

function desactivarBoton() {
  empezarBtn.disabled = true;
  empezarBtn.textContent = "Ejecutado";
  empezarBtn.classList.remove("btn-primary");
  empezarBtn.classList.add("btn-secondary");
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
}


const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
