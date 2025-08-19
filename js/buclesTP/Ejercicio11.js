/*11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. **/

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
    const nombres = [];
    const edades = [];
    for (let i = 0; i < 3; i++) {
        const nombre = prompt(`Ingrese el nombre ${i + 1};`);
        const edad = parseInt(prompt(`Ingrese la edad de ${nombre};`));
        if (isNaN(edad) || edad < 0) {
            alert("Por favor, ingrese una edad valida.");
            i--;
            continue;
        }
        nombres.push(nombre);
        edades.push(edad);
    }
    const mayorEdad = Math.max(edades[0], edades[1], edades[2]);
    console.log(`El mayor es ${nombres[edades.indexOf(mayorEdad)]} con ${mayorEdad} años.`);

    const output = document.getElementById("salida");
    let personasMayores = [];
    for (let i = 0; i < 3; i++) {
        if (edades[i] === mayorEdad) {
            personasMayores.push(nombres[i]);
        }
    }
    if (personasMayores.length > 1) {
        output.textContent = `Los mayores son: ${personasMayores.join(", ")} con ${mayorEdad} años.`;
    } else {
        output.textContent = `El mayor es ${personasMayores[0]} con ${mayorEdad} años.`;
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
