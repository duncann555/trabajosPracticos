function mostrarSaludo() {
    const usuario = prompt("Por favor, ingresa tu nombre: ");
    
    const elementoSaludo = document.getElementById("saludo");
    
    elementoSaludo.textContent = `Hola, ${usuario}. Como estas? Corrigiendo practicos? `;
    
    // 4. Mostrar el contenedor (si estaba oculto)
    document.getElementById("codigoContainer").classList.remove("d-none");
}

function mostrarEnPantalla() {
  codigoContainer.classList.remove("d-none");
}

function desactivarBoton() {
  empezarBtn.disabled = true;
  empezarBtn.textContent = "Ejecutado";
  empezarBtn.classList.remove("btn-primary");
  empezarBtn.classList.add("btn-secondary");
}


function ejecutarEjercicio() {
  mostrarSaludo();
  mostrarEnPantalla();
  desactivarBoton();
}

const empezarBtn = document.getElementById("empezarBtn");
const codigoContainer = document.getElementById("codigoContainer");

empezarBtn.addEventListener("click", ejecutarEjercicio);
