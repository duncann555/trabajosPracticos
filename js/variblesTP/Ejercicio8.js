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
    const numero1 = parseInt(prompt("Ingrese numero: "));
    let resultado = 0
    if (numero1 % 2 === 0) {
        resultado = "es divisible en 2";
    }else{
        resultado = "no es divisible en 2";
    }

    const salida = document.getElementById("salida");
    salida.innerHTML = `El ${numero1} ${resultado}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
