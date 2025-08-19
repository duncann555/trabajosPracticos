/*Crea script para generar pirámide siguiente con los números del 1 al número que indique el usuario (no mayor de 50)
1
12
123
1234
12345
123456*/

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
  let numero = parseInt(prompt("Ingrese un numero no mayor a 50: "));
  let salida = "";
  if (numero > 50 || isNaN(numero) || numero < 1) {
    do {
      alert(
        "El numero ingresado es invalido. Por favor, ingrese un numero nuevamente."
      );
      numero = parseInt(prompt("Ingrese un numero no mayor a 50: "));
    } while (numero > 50 || isNaN(numero) || numero < 1);
  } else {
    for (let i = 1; i <= numero; i++) {
      for (let j = 1; j <= i; j++) {
        salida = salida + j;
      }
      salida += "\n";
    }
  }
  console.log(salida);
  
  const salidaPre = document.getElementById("salida");
  salidaPre.textContent = salida;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
