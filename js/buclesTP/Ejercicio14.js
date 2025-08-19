/*Realiza un script que pida una cadena de texto y lo muestre poniendo el signo – entre cada carácter sin usar el método replace. 
Por ejemplo, si tecleo “hola qué tal”, deberá salir “h-o-l-a- -q-u-e- -t-a-l”.*/
function mostrarEnPantalla() 
{
  codigoContainer.classList.remove("d-none");
}

function desactivarBoton() {
  empezarBtn.disabled = true;
  empezarBtn.textContent = "Ejecutado";
  empezarBtn.classList.remove("btn-primary");
  empezarBtn.classList.add("btn-secondary");
}

function mostrarSalida() {
    const texto = prompt("Por favor, ingresa un texto: ");
    let resultado = "";
    
    if (texto !== null && texto.trim() !== "") {
        for (let i = 0; i < texto.length; i++) {
            resultado += texto[i];
            if (i < texto.length - 1) {
                resultado += "-";
            }
        }
    }else {
        resultado = "No se ingresó ningún texto.";
    }
    console.log(`El resultado es: ${resultado}`);
    
    const output = document.getElementById("salida");
    output.textContent = resultado;


}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
