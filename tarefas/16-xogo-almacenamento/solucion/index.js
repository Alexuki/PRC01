const CLAVE_STORE = "operacions"; // Definir a clave para o localStorage

// Función para obter un número aleatorio entre un rango
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Función para validar o resultado
function validarResultado() {
    let resultadoUsuario = parseInt(document.getElementById("resultado").value);
    let acerto = resultadoUsuario === resultado;
    let operacion = [suma1, suma2, resultado, acerto];
    lista.push(operacion);
    localStorage.setItem(CLAVE_STORE, JSON.stringify(lista));
    if (acerto) {
        alert("resultado correcto");
        recargar();
    } else {
        alert("resultado incorrecto");
    }
}

// Función para recargar a páxina
function recargar() {
    location.reload();
}

// Inicializar a lista
let lista = JSON.parse(localStorage.getItem(CLAVE_STORE)) || [];

// Principal
let suma1 = (document.getElementById("suma1").value = getRandomInt(0, 20));
let suma2 = (document.getElementById("suma2").value = getRandomInt(0, 20));
let resultado = suma1 + suma2;
let botonValidar = document.getElementById("validar");
botonValidar.addEventListener("click", validarResultado, false);

let botonRecargar = document.getElementById("recargar");
botonRecargar.addEventListener("click", recargar, false);

// Recuperamos os datos gardados no localStorage
document.getElementById("intentos").innerHTML = lista.length;


// Función para mostrar a ventá modal cos resultados
const mostrarResultados = () => {
    const acertos=11;
    const acertosElemento = document.getElementById("acertos");
    acertosElemento.textContent = `Acertos: ${acertos}`;
    const modal = new bootstrap.Modal(document.getElementById("resultadoModal"));
    modal.show();
  };