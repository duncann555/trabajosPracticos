/*Realiza un script que pida una cadena de texto y la devuelva al revés. Es decir, si tecleo “hola que tal” deberá mostrar “lat euq aloh”.*/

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
  const cadena = prompt("Introduce una cadena: ");
  let invertida = "";

  if (cadena && cadena.trim() !== "") {
    for (let i = cadena.length - 1; i >= 0; i--) {
      invertida += cadena[i];
    }
    alert(`Texto invertido: ${invertida}`);
  } else {
    alert("Texto no válido");
  }
  console.log(`Texto invertido: ${invertida}`);
  
    const output = document.getElementById("salida");
    output.textContent = `Texto invertido: ${invertida}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
