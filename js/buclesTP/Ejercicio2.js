
/*Escribir un programa que solicite una nota (número) de 0 a 10. Luego mostrar la califi cación en un alert según los siguientes rangos de nota:
0-2: Muy defi ciente
3-4: Insufi ciente
5-6: Sufi ciente
7: Bien
8-9: Notable
10: Sobresaliente*/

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
    const nota = parseInt(prompt("Ingrese Nota (0-10): "));
    let resultado = ""
    
    switch (true) {
        case ( nota >= 0 && nota <= 2 ):
            resultado = "Muy deficiente";
            break;
        case ( nota >= 3 && nota <= 4 ):
            resultado = "Insuficiente";
            break;
        case ( nota >= 5 && nota <= 6 ):
            resultado = "Suficiente";
            break;
        case ( nota === 7 ):
            resultado = "Bien";
            break;
        case ( nota >= 8 && nota <= 9 ):
            resultado = "Notable";
            break;
        case ( nota === 10 ):
            resultado = "Sobresaliente";
            break;
        default:
            resultado = "La nota ingresada no es válida.";
            break;
    }

    alert(`Su ${nota} pertenece al intervalo de calificacion: ${resultado}`);

    const salida = document.getElementById("salida");
    salida.innerHTML = `Su ${nota} pertenece al intervalo de calificacion: ${resultado}`;
}

function ejecutarEjercicio() {
  mostrarEnPantalla();
  desactivarBoton();
  mostrarSalida();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
