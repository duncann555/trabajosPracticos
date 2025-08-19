/*Realiza un script que pida cadenas de texto hasta que se pulse “cancelar”. Al salir con “cancelar” deben mostrarse todas las cadenas concatenadas con un guión -.
Nota: usar confi rm() https://www.w3schools.com/jsref/met_win_confi rm.asp*/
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
    let cadena = "";
    const arregloCadena = [];
    
    do{
        cadena = prompt("Ingrese una cadena de texto (o cancele para finalizar):");
        if(cadena !== null && cadena.trim() !== "") {
            arregloCadena.push(cadena);
        }
    }while(cadena !== null && cadena.trim() !== "");

    const salida = document.getElementById("salida");

    if(arregloCadena.length === 0) {
        salida.textContent = "No se ingresaron cadenas.";
    }
    else if(arregloCadena.length > 0) {
        salida.textContent = `Cadenas ingresadas: ${arregloCadena.join(" - ")}`;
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
