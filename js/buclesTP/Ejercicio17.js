/*Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.
Ejemplo:
Input: Hola mundo
Output: la vocal ‘o’ está en la posición 1*/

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
    const texto = prompt("Introduce una cadena de texto:");
    let posicion = -1;
    if (texto) {
        const vocales = ['a', 'e', 'i', 'o', 'u','A', 'E', 'I', 'O', 'U'];
        
        for (let i = 0; i < texto.length; i++) {
            if (vocales.includes(texto[i])) {
                posicion = i;
                break;
            }
        }
    }
    console.log(`Texto introducido: "${texto}", la primera vocal está en la posición: ${posicion}`);
    const output = document.getElementById("salida");
    if (posicion !== -1) {
        output.textContent = `La primera vocal está en la posición: ${posicion}`;
    } else {
        output.textContent = "No se encontraron vocales en el texto.";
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
