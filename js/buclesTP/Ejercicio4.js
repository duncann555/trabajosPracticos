/*Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá indicarse con un «alert» y seguir pidiendo números. 
Al salir con “cancelar” deberá indicarse la suma total de los números introducidos.*/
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
  let suma = 0;
  let numero;
  const salida = document.getElementById("salida");
  do {
    numero = prompt("Introduce un numero (o pulsa 'cancelar' para salir):");
    if (numero !== null && numero.trim() !== "") {
      if (isNaN(numero)) {
        alert("Por favor, introduce un número válido.");
      }else {
        suma += parseInt(numero);
      }
    }
  }while (numero !== null);

  if (suma > 0) {
    console.log(`La suma total de los números introducidos es: ${suma}`);
    salida.textContent = `La suma total de los números introducidos es: ${suma}`;
    
  }else {
    console.log("No se introdujeron números válidos.");
    salida.textContent = "No se introdujeron números válidos.";

  }
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
