/*Realizar una página con un script que calcule el valor de la letra de un número de DNI (Documento nacional de identidad).
El algoritmo para calcular la letra del dni es el siguiente :
El número debe ser entre 0 y 99999999
Debemos calcular el resto de la división entera entre el número y el número 23.
Según el resultado, de 0 a 22, le corresponderá una letra de las siguientes: (T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E)
Si lo introducido no es un número deberá indicarse con un alert y volver a preguntar.
Deberá de repetirse el proceso hasta que el usuario pulse «cancelar».
Ejemplo:
Input: 40773821
Output: ‘L’*/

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
    const letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'];
    let numero
    
    let letra
    
    do{
        numero = prompt("Ingrese un número de DNI (o cancele para finalizar):");
        if (numero !== null && numero.trim() !== "") {
            if (isNaN(numero) || numero < 0 || numero > 99999999) {
                alert("Por favor, introduce un número válido entre 0 y 99999999.");
            } else {
                letra = letras[numero % 23];
                break;
            }
        }
    }while (numero !== null && numero.trim() !== "");

    const salida = document.getElementById("salida");

    if (numero === null || numero.trim() === "") {
        salida.textContent = "Operación cancelada.";
    } else {
        salida.textContent = `La letra del DNI ${numero} es: ${letra}`;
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
