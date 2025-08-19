/* Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o 7 (sólo hay que comprobar si lo es por uno de los cuatro) */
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
    const numero = parseInt(prompt("Ingrese un número: "));
    let resultado = "";
    if (numero % 2 === 0) {
        resultado = "es divisible por 2";
    } else if (numero % 3 === 0) {
        resultado = "es divisible por 3";
    } else if (numero % 5 === 0) {
        resultado = "es divisible por 5";
    } else if (numero % 7 === 0) {
        resultado = "es divisible por 7";
    } else {
        resultado = "no es divisible por 2, 3, 5 ni 7";
    }

    const salida = document.getElementById("salida");
    salida.innerHTML = `El numero ${numero} ${resultado}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
