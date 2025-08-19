/* Añadir al ejercicio anterior que nos diga por cuál de los cuatro es divisible (hay que decir todos por los que es divisible) */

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
    resultado += "<br>es divisible por 2<br>";
  }
  if (numero % 3 === 0) {
    resultado += "es divisible por 3<br>";
  }
  if (numero % 5 === 0) {
    resultado += "es divisible por 5<br>";
  }
  if (numero % 7 === 0) {
    resultado += "es divisible por 7<br>";
  }

  if (resultado === "") {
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
