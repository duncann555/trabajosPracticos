
/*Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje que ya puede conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.*/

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
    const edad = parseInt(prompt("Edad: "));
    let resultado = ""
    if (isNaN(edad)) {
        resultado = "La edad ingresada no es un número válido.";
    } else if (edad >= 18) {
        resultado = "Ya puede conducir.";
    } else {
        resultado = "No puede conducir.";
    }

    const salida = document.getElementById("salida");
    salida.innerHTML = `La persona tiene ${edad} años.<br> Resultado: ${resultado}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
