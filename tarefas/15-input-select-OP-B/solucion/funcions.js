
// Función para validar o formulario antes de envialo
const validarFormulario = (event) => {
    // Obtemos o elemento select co id "provincias"
    const provincias = document.getElementById("provincias");

    // Verificamos se se seleccionou unha provincia
    if (provincias.value === "") {
        // Mostramos unha mensaxe de erro e evitamos o envío
        alert("Por favor, seleccione unha provincia antes de enviar o formulario.");
        event.preventDefault();
    }
};

// Engadimos o event listener ao formulario ao cargar o DOM
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario");
    formulario.addEventListener("submit", validarFormulario);
});
