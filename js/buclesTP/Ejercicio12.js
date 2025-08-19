/*Realiza un script que genere un número aleatorio entre 1 y 99*/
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
    const numeroAleatorio = Math.floor(Math.random() * 99) + 1;
    const output = document.getElementById("salida");
    console.log(`El número aleatorio generado es: ${numeroAleatorio}`);
    output.textContent = `El número aleatorio generado es: ${numeroAleatorio}`;

}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
