/*Realiza un script que cuente el número de vocales que tiene un texto*/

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
  let contadorVocales = 0;
  const texto = prompt("Introduce un texto:");
  if (texto === null || texto.trim() === "") {
    alert("No se ha introducido ningún texto.");
  } else {
    const vocales = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];

    for (let i = 0; i < texto.length; i++) {
      if (vocales.includes(texto[i])) {
        contadorVocales++;
      }
    }

    console.log(`El número de vocales en el texto es: ${contadorVocales}`);
  }
  const output = document.getElementById("salida");
  output.textContent = `El número de vocales en el texto es: ${contadorVocales}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
