// Función para consultar a información da opción seleccionada
const consultar = () => {
    // Obtemos o elemento select co id "provincias"
    const provincias = document.getElementById("provincias");

    // Obtemos o texto e o valor da opción seleccionada
    const texto = provincias.options[provincias.selectedIndex].text;
    const valor = provincias.options[provincias.selectedIndex].value;

    // Mostramos a información nunha ventá emerxente
    alert(`Datos de la opción seleccionada:\n\nTexto: ${texto}\nValor: ${valor}`);
};

// Engadimos o event listener ao botón ao cargar o DOM
document.addEventListener("DOMContentLoaded", () => {
    const boton = document.querySelector('input[name="boton"]');
    boton.addEventListener("click", consultar);
});
