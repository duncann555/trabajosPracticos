function pedirNumero() {
    const numero1 = parseInt(prompt("Ingrese numero 1: "));
    const numero2 = parseInt(prompt("Ingrese numero 2: "));
    const resultado = numero1 + numero2;
    
}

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
    const numero1 = parseInt(prompt("Ingrese numero 1: "));
    const numero2 = parseInt(prompt("Ingrese numero 2: "));
    const resultado = numero1 + numero2;
    const salida = document.getElementById("salida");
    salida.textContent = `El resultado es: ${resultado}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
