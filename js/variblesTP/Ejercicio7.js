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
    const numero3 = parseInt(prompt("Ingrese numero 3: "));
    let resultado = 0
    if (numero1 > numero2 && numero1 > numero3) {
        resultado = numero1;
    } else if (numero2 > numero1 && numero2 > numero3) {
        resultado = numero2;
    } else {
        resultado = numero3;
    }

    const salida = document.getElementById("salida");
    salida.innerHTML = `Num 1: ${numero1}<br> Num 2: ${numero2}<br> Num 3: ${numero3}<br> El MAYOR es: ${resultado}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
