function mostrarAlert() {
  alert(
    "Un tonto que se sabe tonto, es más sabio que un tonto que se cree sabio"
  );
}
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
  mostrarAlert(); 
  mostrarEnPantalla();
  desactivarBoton();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
