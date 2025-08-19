/*Realiza un script que pida número de filas y columnas y escriba una tabla. 
Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. 
Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.*/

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
    const filas = parseInt(prompt("Introduce el número de filas:"));
    const columnas = parseInt(prompt("Introduce el número de columnas:"));
    let contenidoTabla = "";

    if (isNaN(filas) || isNaN(columnas) || filas <= 0 || columnas <= 0) {
      alert("Por favor, introduce números válidos.");
    } else {
      let numero = filas * columnas;
      contenidoTabla = `<table class="table table-bordered table-striped text-center align-middle">`;

      for (let i = 0; i < filas; i++) {
        contenidoTabla += "<tr>";
        for (let j = 0; j < columnas; j++) {
          contenidoTabla += `<td>${numero}</td>`;
          numero--;
        }
        contenidoTabla += "</tr>";
      }

      contenidoTabla += "</table>";
    }
    const output = document.getElementById("salida");
    output.innerHTML = contenidoTabla;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
