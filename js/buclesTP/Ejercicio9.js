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
  let num = "";
  for (let i = 1; i <= 500; i++) {
    if (i % 4 === 0) {
      num += `${i} (Multiplo de 4)\n`;
    } else if (i % 9 === 0) {
      num += `${i} (Multiplo de 9)\n`;
    } else {
      num += `${i}\n`;
    }

    if (i % 5 === 0) {
      num += "—————————————————————\n";
    }
  }
  console.log(num);
  const salida = document.getElementById("salida");
  salida.textContent = num;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
