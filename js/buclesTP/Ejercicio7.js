/*Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el usuario (no mayor de 50) de la siguiente forma : (suponiendo que indica 30).
303030303030303030303030303030303030303030303030303030303030
2929292929292929292929292929292929292929292929292929292929
28282828282828282828282828282828282828282828282828282828
…..
333
22
1*/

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
  const numero = parseInt(prompt("Ingrese un numero no mayor a 50: "));
  let salida = ""; // Declarar salida aquí para que sea accesible en todo el ámbito de la función.

  if (isNaN(numero) || numero < 1 || numero > 50) {
    alert("Por favor, ingrese un número válido entre 1 y 50.");
    return;
  } else {
    for (let i = numero; i >= 1; i--) {
      for (let j = 0; j < i; j++) {
        salida += i;
      }
      salida += "\n";
    }
  }
  console.log(salida);

  const salida2 = document.getElementById("salida");
  salida2.textContent = salida;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
